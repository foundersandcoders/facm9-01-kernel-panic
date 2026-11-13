import { formatLength } from "./dates";

/** TIM-12: the total for a day, in words. */
export function dayTotalLabel(
  entries: readonly { lengthMinutes: number }[],
): string {
  return formatLength(entries.reduce((sum, e) => sum + e.lengthMinutes, 0));
}
