import { describe, expect, test } from "vitest";
import { dayTotalLabel } from "./totals";

describe("TIM-12 the total for the day", () => {
  test("one 90-minute entry", () => {
    expect(dayTotalLabel([{ lengthMinutes: 90 }])).toBe("1 hour 30 minutes");
  });

  test("several entries are added up", () => {
    expect(dayTotalLabel([{ lengthMinutes: 45 }, { lengthMinutes: 75 }])).toBe(
      "2 hours",
    );
  });

  test("a day with no entries", () => {
    expect(dayTotalLabel([])).toBe("0 minutes");
  });
});
