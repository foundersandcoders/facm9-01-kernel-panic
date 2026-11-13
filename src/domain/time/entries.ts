import {
  addDays,
  formatLength,
  formatTime,
  isIsoDate,
  weekCommencing,
  type IsoDate,
} from "./dates";
import { parseGithubIssue, type GithubIssueRef } from "./github-issue";

/** TIM-07: one list for the whole company. */
export const CATEGORIES = [
  "Design",
  "Development",
  "Project management",
  "Meetings and calls",
  "Research",
  "Testing and QA",
  "Content",
  "Support and bug fixing",
  "Admin",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const STEP_MINUTES = 15;
export const MIN_LENGTH_MINUTES = 15;
export const MAX_LENGTH_MINUTES = 16 * 60;
const DAY_MINUTES = 24 * 60;

/** What an entry is logged against (TIM-01): a row held on a project, or an internal booking. */
export type EntryTarget =
  { kind: "row"; rowId: string } | { kind: "internal"; bookingId: string };

/** The parts of a saved entry that validation and totals need. */
export type ExistingEntry = {
  id: string;
  date: IsoDate;
  startMinutes: number;
  lengthMinutes: number;
  label: string;
};

export type EntryInput = {
  /** Set when changing an entry, so it is not compared with itself. */
  id?: string;
  target: EntryTarget | null;
  date: string;
  startMinutes: number | null;
  lengthMinutes: number | null;
  category: string;
  description: string;
  githubIssue: string;
};

export type EntryField =
  | "target"
  | "date"
  | "start"
  | "length"
  | "category"
  | "description"
  | "githubIssue";

export type EntryError = { field: EntryField; rule: string; message: string };

export type ValidEntry = {
  target: EntryTarget;
  date: IsoDate;
  startMinutes: number;
  lengthMinutes: number;
  category: Category;
  description: string | null;
  githubIssue: GithubIssueRef | null;
};

export type ValidationContext = {
  today: IsoDate;
  /** The same person's other entries (any dates). */
  existing: readonly ExistingEntry[];
  /** The project's default repository, if the target is a project row that has one. */
  defaultRepository: string | null;
};

export type ValidationResult =
  { ok: true; entry: ValidEntry } | { ok: false; errors: EntryError[] };

export function overlaps(
  a: { startMinutes: number; lengthMinutes: number },
  b: { startMinutes: number; lengthMinutes: number },
): boolean {
  return (
    a.startMinutes < b.startMinutes + b.lengthMinutes &&
    b.startMinutes < a.startMinutes + a.lengthMinutes
  );
}

export function validateEntry(
  input: EntryInput,
  ctx: ValidationContext,
): ValidationResult {
  const errors: EntryError[] = [];
  const add = (field: EntryField, rule: string, message: string) =>
    errors.push({ field, rule, message });

  if (!input.target) add("target", "TIM-01", "Choose what this time was for.");

  const dateOk = isIsoDate(input.date);
  if (!dateOk) add("date", "TIM-02", "Enter a date.");
  else if (input.date > ctx.today)
    add("date", "TIM-06", "The date cannot be in the future.");

  const start = input.startMinutes;
  const startOk =
    start !== null &&
    Number.isInteger(start) &&
    start >= 0 &&
    start < DAY_MINUTES;
  if (!startOk)
    add("start", "TIM-02", "Enter a start time, for example 09:30.");

  const length = input.lengthMinutes;
  const lengthOk =
    length !== null &&
    Number.isInteger(length) &&
    length >= MIN_LENGTH_MINUTES &&
    length <= MAX_LENGTH_MINUTES &&
    length % STEP_MINUTES === 0;
  if (!lengthOk) {
    add(
      "length",
      length === null ? "TIM-02" : "TIM-03",
      "Enter a length in steps of 15 minutes, from 15 minutes to 16 hours.",
    );
  }

  if (startOk && lengthOk) {
    if (start + length > DAY_MINUTES) {
      add(
        "length",
        "TIM-04",
        `An entry cannot run past midnight. Starting at ${formatTime(start)}, the longest allowed is ${formatLength(DAY_MINUTES - start)}.`,
      );
    } else if (dateOk) {
      const clash = ctx.existing.find(
        (e) =>
          e.id !== input.id &&
          e.date === input.date &&
          overlaps(e, { startMinutes: start, lengthMinutes: length }),
      );
      if (clash) {
        add(
          "start",
          "TIM-05",
          `This overlaps your entry from ${formatTime(clash.startMinutes)} to ${formatTime(clash.startMinutes + clash.lengthMinutes)} (${clash.label}). Entries cannot overlap.`,
        );
      }
    }
  }

  const categoryOk = (CATEGORIES as readonly string[]).includes(input.category);
  if (!categoryOk) add("category", "TIM-02", "Choose a category.");

  const description = input.description.trim();
  const issueText = input.githubIssue.trim();
  let githubIssue: GithubIssueRef | null = null;
  if (issueText) {
    githubIssue = parseGithubIssue(issueText, ctx.defaultRepository);
    if (!githubIssue) {
      const numberOnly = /^[1-9]\d*$/.test(issueText);
      add(
        "githubIssue",
        "TIM-08",
        numberOnly
          ? "This project has no default repository. Enter the issue as owner/repository#number."
          : "Enter the issue as a number, for example 142, or as owner/repository#number.",
      );
    }
  } else if (!description) {
    add("description", "TIM-02", "Enter a description or a GitHub issue.");
  }

  if (errors.length) return { ok: false, errors };
  return {
    ok: true,
    entry: {
      target: input.target!,
      date: input.date,
      startMinutes: start!,
      lengthMinutes: length!,
      category: input.category as Category,
      description: description || null,
      githubIssue,
    },
  };
}

/** TIM-13: the start offered for a new entry is the end of that day's last entry. */
export function suggestedStart(
  dayEntries: readonly { startMinutes: number; lengthMinutes: number }[],
  fallbackMinutes = 9 * 60,
): number {
  if (!dayEntries.length) return fallbackMinutes;
  const end = Math.max(
    ...dayEntries.map((e) => e.startMinutes + e.lengthMinutes),
  );
  return end >= DAY_MINUTES ? DAY_MINUTES - STEP_MINUTES : end;
}

export type Phase = { id: string; name: string; start: IsoDate; end: IsoDate };

/**
 * TIM-09: the phase running in the week of the entry's date, or null (TIM-15).
 * If two phases touch the same week, the one containing the date wins, then the earlier one.
 */
export function phaseForDate(
  phases: readonly Phase[],
  date: IsoDate,
): Phase | null {
  const containing = phases.find((p) => p.start <= date && date <= p.end);
  if (containing) return containing;
  const monday = weekCommencing(date);
  const friday = addDays(monday, 4);
  const inWeek = phases
    .filter((p) => p.start <= friday && monday <= p.end)
    .sort((a, b) => a.start.localeCompare(b.start));
  return inWeek[0] ?? null;
}

/** TIM-10: tracked hours per week (keyed by w/c Monday) for a set of entries. */
export function trackedHoursByWeek(
  entries: readonly { date: IsoDate; lengthMinutes: number }[],
): Map<IsoDate, number> {
  const totals = new Map<IsoDate, number>();
  for (const e of entries) {
    const week = weekCommencing(e.date);
    totals.set(week, (totals.get(week) ?? 0) + e.lengthMinutes / 60);
  }
  return totals;
}

export function totalMinutes(
  entries: readonly { lengthMinutes: number }[],
): number {
  return entries.reduce((sum, e) => sum + e.lengthMinutes, 0);
}
