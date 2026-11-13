export type WeekStatus = "ok" | "nearly full" | "over";

/** CAP-05: how full a person's week is against their agreed hours. */
export function weekStatus(
  bookedHours: number,
  agreedHours: number,
): WeekStatus {
  if (bookedHours > agreedHours) return "over";
  if (bookedHours > agreedHours * 0.8) return "nearly full";
  return "ok";
}
