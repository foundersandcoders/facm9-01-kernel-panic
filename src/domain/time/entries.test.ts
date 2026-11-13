import { describe, expect, test } from "vitest";
import { formatLength, formatTime, weekCommencing } from "./dates";
import {
  phaseForDate,
  suggestedStart,
  totalMinutes,
  trackedHoursByWeek,
  validateEntry,
  type EntryInput,
  type ExistingEntry,
  type ValidationContext,
} from "./entries";
import { parseGithubIssue } from "./github-issue";

const TODAY = "2026-12-14"; // Mon 14 Dec 2026

const base: EntryInput = {
  target: { kind: "row", rowId: "riverside-ux-lead" },
  date: TODAY,
  startMinutes: 9 * 60 + 30,
  lengthMinutes: 90,
  category: "Research",
  description: "Notes from the wireframes review",
  githubIssue: "",
};

const ctx = (over: Partial<ValidationContext> = {}): ValidationContext => ({
  today: TODAY,
  existing: [],
  defaultRepository: "example-org/riverside",
  ...over,
});

const rules = (input: Partial<EntryInput>, c = ctx()) => {
  const result = validateEntry({ ...base, ...input }, c);
  return result.ok ? [] : result.errors.map((e) => e.rule);
};

const logged = (start: string, end: string, date = TODAY): ExistingEntry => {
  const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  return {
    id: `${date}-${start}`,
    date,
    startMinutes: mins(start),
    lengthMinutes: mins(end) - mins(start),
    label: "Riverside Trust website, Research",
  };
};

describe("J7-01 logging time", () => {
  test("a complete entry is accepted (TIM-02)", () => {
    const result = validateEntry(base, ctx());
    expect(result).toMatchObject({
      ok: true,
      entry: { lengthMinutes: 90, category: "Research", githubIssue: null },
    });
  });

  test("every part is required (TIM-01, TIM-02)", () => {
    expect(rules({ target: null })).toEqual(["TIM-01"]);
    expect(rules({ date: "" })).toEqual(["TIM-02"]);
    expect(rules({ date: "2026-02-30" })).toEqual(["TIM-02"]);
    expect(rules({ startMinutes: null })).toEqual(["TIM-02"]);
    expect(rules({ lengthMinutes: null })).toEqual(["TIM-02"]);
    expect(rules({ category: "" })).toEqual(["TIM-02"]);
    expect(rules({ category: "Napping" })).toEqual(["TIM-02"]);
    expect(rules({ description: "  " })).toEqual(["TIM-02"]);
  });

  test("the week's tracked hours follow the entries (TIM-10)", () => {
    const entries = [{ date: TODAY, lengthMinutes: 90 }];
    expect(trackedHoursByWeek(entries).get("2026-12-14")).toBe(1.5);
    expect(totalMinutes(entries)).toBe(90);
    expect(formatLength(90)).toBe("1 hour 30 minutes");
  });
});

describe("J7-02 entries cannot overlap (TIM-05)", () => {
  const existing = [logged("09:30", "11:00")];

  test("an overlapping start is refused, naming the entry", () => {
    const result = validateEntry(
      { ...base, startMinutes: 10 * 60 + 45, lengthMinutes: 30 },
      ctx({ existing }),
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].rule).toBe("TIM-05");
      expect(result.errors[0].message).toContain("09:30 to 11:00");
      expect(result.errors[0].message).toContain("Riverside Trust website");
    }
  });

  test("starting where the other ends is accepted", () => {
    expect(
      rules({ startMinutes: 11 * 60, lengthMinutes: 30 }, ctx({ existing })),
    ).toEqual([]);
  });

  test("ending where the other starts is accepted", () => {
    expect(
      rules({ startMinutes: 9 * 60, lengthMinutes: 30 }, ctx({ existing })),
    ).toEqual([]);
  });

  test("an entry that surrounds another is refused", () => {
    expect(
      rules({ startMinutes: 9 * 60, lengthMinutes: 180 }, ctx({ existing })),
    ).toEqual(["TIM-05"]);
  });

  test("other days do not clash", () => {
    const other = [logged("09:30", "11:00", "2026-12-11")];
    expect(rules({}, ctx({ existing: other }))).toEqual([]);
  });

  test("an entry being changed is not compared with itself", () => {
    expect(
      rules({ id: existing[0].id, lengthMinutes: 120 }, ctx({ existing })),
    ).toEqual([]);
  });
});

describe("J7-03 length and midnight (TIM-03, TIM-04)", () => {
  test.each([20, 16 * 60 + 15, 0, -15, 7.5])(
    "a length of %s minutes is refused",
    (m) => {
      const result = validateEntry({ ...base, lengthMinutes: m }, ctx());
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.errors[0].rule).toBe("TIM-03");
        expect(result.errors[0].message).toContain("15 minutes to 16 hours");
      }
    },
  );

  test.each([15, 16 * 60])("a length of %s minutes is accepted", (m) => {
    expect(rules({ startMinutes: 0, lengthMinutes: m })).toEqual([]);
  });

  test("22:00 for 3 hours is refused, saying what is allowed", () => {
    const result = validateEntry(
      { ...base, startMinutes: 22 * 60, lengthMinutes: 180 },
      ctx(),
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors[0].rule).toBe("TIM-04");
      expect(result.errors[0].message).toContain("2 hours");
    }
  });

  test("an entry that ends exactly at midnight is accepted", () => {
    expect(rules({ startMinutes: 22 * 60, lengthMinutes: 120 })).toEqual([]);
  });
});

describe("J7-04 GitHub issue instead of a description (TIM-08)", () => {
  test("a number uses the default repository", () => {
    expect(parseGithubIssue("142", "example-org/riverside")).toEqual({
      repository: "example-org/riverside",
      number: 142,
    });
  });

  test("owner/repository#number is accepted", () => {
    expect(parseGithubIssue("example-org/another-repo#7", null)).toEqual({
      repository: "example-org/another-repo",
      number: 7,
    });
  });

  test.each([
    "issue 142",
    "#142",
    "142a",
    "0",
    "-3",
    "example-org#7",
    "a/b/c#7",
    "a/b#0",
  ])("%j is refused", (text) => {
    expect(parseGithubIssue(text, "example-org/riverside")).toBeNull();
  });

  test("an issue stands in for the description", () => {
    const result = validateEntry(
      { ...base, description: "", githubIssue: "142" },
      ctx(),
    );
    expect(result).toMatchObject({ ok: true, entry: { description: null } });
  });

  test("a bad issue is refused even with a description", () => {
    expect(rules({ githubIssue: "issue 142" })).toEqual(["TIM-08"]);
  });

  test("a bare number needs a default repository", () => {
    expect(
      rules({ githubIssue: "142" }, ctx({ defaultRepository: null })),
    ).toEqual(["TIM-08"]);
  });
});

describe("J7-05, J7-12 the phase of an entry (TIM-09, TIM-15)", () => {
  const phases = [
    { id: "d", name: "Discovery", start: "2026-11-16", end: "2026-11-27" },
    { id: "g", name: "Design", start: "2026-11-30", end: "2026-12-18" },
    { id: "b", name: "Build", start: "2027-01-04", end: "2027-02-12" },
  ];

  test("the phase running that week", () => {
    expect(phaseForDate(phases, TODAY)?.name).toBe("Design");
    expect(phaseForDate(phases, "2026-11-27")?.name).toBe("Discovery");
  });

  test("a weekend belongs to the week before it", () => {
    expect(phaseForDate(phases, "2026-12-19")?.name).toBe("Design");
  });

  test("no phase before the start, in a gap, or after the end", () => {
    expect(phaseForDate(phases, "2026-11-13")).toBeNull();
    expect(phaseForDate(phases, "2026-12-23")).toBeNull();
    expect(phaseForDate(phases, "2027-02-15")).toBeNull();
  });
});

describe("J7-07 no future dates (TIM-06)", () => {
  test("tomorrow is refused, today and the past are accepted (TIM-16)", () => {
    expect(rules({ date: "2026-12-15" })).toEqual(["TIM-06"]);
    expect(rules({ date: TODAY })).toEqual([]);
    expect(rules({ date: "2026-11-24" })).toEqual([]);
    expect(rules({ date: "2019-01-01" })).toEqual([]);
  });
});

describe("J7-08 the start time offered (TIM-13)", () => {
  test("the end of the day's last entry", () => {
    expect(formatTime(suggestedStart([logged("09:00", "12:00")]))).toBe(
      "12:00",
    );
    expect(
      formatTime(
        suggestedStart([logged("13:00", "14:15"), logged("09:00", "12:00")]),
      ),
    ).toBe("14:15");
  });

  test("09:00 on an empty day", () => {
    expect(formatTime(suggestedStart([]))).toBe("09:00");
  });
});

describe("weeks and totals (TIM-10, J7-13)", () => {
  test("weeks are named by their Monday", () => {
    expect(weekCommencing("2026-12-14")).toBe("2026-12-14");
    expect(weekCommencing("2026-11-24")).toBe("2026-11-23");
    expect(weekCommencing("2026-12-20")).toBe("2026-12-14");
    expect(weekCommencing("2027-01-01")).toBe("2026-12-28");
  });

  test("changing or deleting an entry changes the week's hours to match", () => {
    const week = (entries: { date: string; lengthMinutes: number }[]) =>
      trackedHoursByWeek(entries).get("2026-11-23") ?? 0;
    expect(week([{ date: "2026-11-24", lengthMinutes: 120 }])).toBe(2);
    expect(week([{ date: "2026-11-24", lengthMinutes: 180 }])).toBe(3);
    expect(week([])).toBe(0);
  });
});
