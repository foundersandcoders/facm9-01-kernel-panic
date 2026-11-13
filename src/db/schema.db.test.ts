import { createClient } from "@supabase/supabase-js";
import { afterEach, describe, expect, test } from "vitest";
import { SEED } from "./seed-ids";

// Runs against local Supabase (CI). Uses the service role, so it tests constraints, not RLS,
// except where it says otherwise.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false },
});
const anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
  auth: { persistSession: false },
});

const entry = (over: Record<string, unknown> = {}) => ({
  person_id: SEED.people.noor,
  row_id: SEED.rows.riversideUxLead,
  entry_date: "2026-12-14",
  start_minutes: 9 * 60 + 30,
  length_minutes: 90,
  category: "Research",
  description: "Notes from the wireframes review",
  ...over,
});

const insert = (over: Record<string, unknown> = {}) =>
  admin.from("time_entries").insert(entry(over)).select().single();

afterEach(async () => {
  await admin.from("time_entries").delete().not("id", "is", null);
  await admin.from("change_history").delete().not("id", "is", null);
});

describe("seed", () => {
  test("the fictional projects are there", async () => {
    const { data, error } = await admin
      .from("projects")
      .select("name, status")
      .order("name");
    expect(error).toBeNull();
    expect(data).toEqual([
      { name: "Canal Arts", status: "on_hold" },
      { name: "Riverside Trust website", status: "active" },
    ]);
  });
});

describe("access", () => {
  test("nothing is readable without signing in", async () => {
    for (const table of [
      "people",
      "projects",
      "phases",
      "project_rows",
      "time_entries",
    ]) {
      const { data } = await anon.from(table).select("*");
      expect(data ?? [], table).toEqual([]);
    }
  });

  test("nothing is writable without signing in", async () => {
    const { error } = await anon.from("time_entries").insert(entry());
    expect(error).not.toBeNull();
  });
});

describe("time entry constraints", () => {
  test("J7-01 a valid entry is saved and counts in the week's tracked hours (TIM-10)", async () => {
    const { error } = await insert();
    expect(error).toBeNull();
    const { data } = await admin
      .from("tracked_hours_by_week")
      .select("week_commencing, hours")
      .eq("row_id", SEED.rows.riversideUxLead);
    expect(data).toHaveLength(1);
    expect(data![0].week_commencing).toBe("2026-12-14");
    expect(Number(data![0].hours)).toBe(1.5);
  });

  test("J7-02 overlapping entries are refused; touching ones are accepted (TIM-05)", async () => {
    expect((await insert()).error).toBeNull(); // 09:30 to 11:00
    const clash = await insert({
      start_minutes: 10 * 60 + 45,
      length_minutes: 30,
    });
    expect(clash.error?.code).toBe("23P01");
    expect(
      (await insert({ start_minutes: 11 * 60, length_minutes: 30 })).error,
    ).toBeNull();
    expect(
      (await insert({ start_minutes: 9 * 60, length_minutes: 30 })).error,
    ).toBeNull();
  });

  test("J7-10 the overlap rule holds across My work and the extension (TIM-14)", async () => {
    expect((await insert({ source: "extension" })).error).toBeNull();
    expect((await insert({ source: "my_work" })).error?.code).toBe("23P01");
  });

  test("another person, or another day, does not clash (TIM-05)", async () => {
    expect((await insert()).error).toBeNull();
    expect((await insert({ entry_date: "2026-12-11" })).error).toBeNull();
    const omar = await insert({
      person_id: SEED.people.omar,
      row_id: SEED.rows.riversideDeveloperOmar,
    });
    expect(omar.error).toBeNull();
  });

  test.each([20, 975, 0])(
    "J7-03 a length of %s minutes is refused (TIM-03)",
    async (m) => {
      expect(
        (await insert({ start_minutes: 0, length_minutes: m })).error?.code,
      ).toBe("23514");
    },
  );

  test("J7-03 running past midnight is refused; ending at midnight is not (TIM-04)", async () => {
    const past = await insert({ start_minutes: 22 * 60, length_minutes: 180 });
    expect(past.error?.code).toBe("23514");
    expect(
      (await insert({ start_minutes: 22 * 60, length_minutes: 120 })).error,
    ).toBeNull();
  });

  test("a description or a GitHub issue is required (TIM-02)", async () => {
    expect((await insert({ description: " " })).error?.code).toBe("23514");
    const issue = await insert({
      description: null,
      github_repository: "example-org/riverside-website",
      github_issue_number: 142,
    });
    expect(issue.error).toBeNull();
  });

  test("J7-09 internal work is a target of its own (TIM-01)", async () => {
    const internal = await insert({
      person_id: SEED.people.omar,
      row_id: null,
      internal_booking_id: SEED.internalBookings.omarHosting,
      length_minutes: 60,
    });
    expect(internal.error).toBeNull();
    const { data } = await admin.from("tracked_hours_by_week").select("*");
    expect(data).toEqual([]);

    const both = await insert({
      internal_booking_id: SEED.internalBookings.omarHosting,
    });
    expect(both.error?.code).toBe("23514");
    expect((await insert({ row_id: null })).error?.code).toBe("23514");
  });

  test("J7-06 changes and deletions move tracked hours and are in the history (TIM-10, TIM-11)", async () => {
    const tracked = async () => {
      const { data } = await admin
        .from("tracked_hours_by_week")
        .select("hours")
        .eq("row_id", SEED.rows.riversideUxLead);
      return data?.length ? Number(data[0].hours) : 0;
    };
    const { data: saved } = await insert();
    expect(await tracked()).toBe(1.5);

    await admin
      .from("time_entries")
      .update({ length_minutes: 120 })
      .eq("id", saved!.id);
    expect(await tracked()).toBe(2);

    await admin.from("time_entries").delete().eq("id", saved!.id);
    expect(await tracked()).toBe(0);

    const { data: history } = await admin
      .from("change_history")
      .select("action, project_id, person_id, before, after")
      .eq("entity_id", saved!.id)
      .order("id");
    expect(history!.map((h) => h.action)).toEqual([
      "insert",
      "update",
      "delete",
    ]);
    expect(history![1].before.length_minutes).toBe(90);
    expect(history![1].after.length_minutes).toBe(120);
    expect(history![0].project_id).toBe(SEED.projects.riverside);
    expect(history![2].person_id).toBe(SEED.people.noor);
  });

  test("J7-11, J7-12 on-hold projects and dates outside the project are accepted (HLD-11, TIM-15)", async () => {
    const sam = await insert({
      person_id: SEED.people.sam,
      row_id: SEED.rows.canalArtsPm,
      entry_date: "2026-11-27",
      length_minutes: 60,
      category: "Project management",
    });
    expect(sam.error).toBeNull();
    expect(sam.data!.phase_id).toBeNull();
  });
});
