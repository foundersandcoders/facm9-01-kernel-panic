import { describe, expect, test } from "vitest";
import { weekStatus } from "./status";

describe("CAP-05 week status", () => {
  test("with 35 hours agreed, 36 hours is over", () => {
    expect(weekStatus(36, 35)).toBe("over");
  });

  test("with 35 hours agreed, 30 hours is nearly full", () => {
    expect(weekStatus(30, 35)).toBe("nearly full");
  });

  test("booked exactly at agreed hours is nearly full, not over", () => {
    expect(weekStatus(35, 35)).toBe("nearly full");
  });

  test("a light week is ok", () => {
    expect(weekStatus(10, 35)).toBe("ok");
  });
});
