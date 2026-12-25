export const PLAN_DAYS = 88;

/** Western Indonesia Time, UTC+7, no daylight saving. */
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export type Phase = {
  id: string;
  title: string;
  from: number;
  to: number;
  tasks: { id: string; label: string }[];
};

export type PlanStatus =
  | { state: "closed" }
  | { state: "waiting"; daysLeft: number; startsIn: number }
  | { state: "running"; daysLeft: number; day: number };

/** Calendar day number in WIB, counted from the Unix epoch. */
function wibDay(instant: Date): number {
  return Math.floor((instant.getTime() + WIB_OFFSET_MS) / DAY_MS);
}

/** Day 88 is the deadline's own date in WIB. */
export function planStatus(deadline: Date, now: Date): PlanStatus {
  if (now.getTime() > deadline.getTime()) return { state: "closed" };

  const daysLeft = wibDay(deadline) - wibDay(now);
  const day = PLAN_DAYS - daysLeft;

  return day < 1
    ? { state: "waiting", daysLeft, startsIn: 1 - day }
    : { state: "running", daysLeft, day };
}

/** The date of a plan day, as an instant at noon WIB. */
export function dateOfDay(deadline: Date, day: number): Date {
  const epochDay = wibDay(deadline) - (PLAN_DAYS - day);
  return new Date(epochDay * DAY_MS + 12 * 60 * 60 * 1000 - WIB_OFFSET_MS);
}

/** A date typed by the user counts until the end of that day in WIB. */
export function endOfDayWib(isoDate: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const date = new Date(`${isoDate}T23:59:00+07:00`);
  if (Number.isNaN(date.getTime())) return null;
  // Reject dates that roll over, such as 30 February.
  const shifted = new Date(date.getTime() + WIB_OFFSET_MS);
  return shifted.toISOString().startsWith(isoDate) ? date : null;
}

export type PhaseState = "late" | "now" | "later";

export function phaseState(phase: Phase, status: PlanStatus): PhaseState {
  if (status.state !== "running") return "later";
  if (status.day > phase.to) return "late";
  return status.day >= phase.from ? "now" : "later";
}

export function formatDate(date: Date, withYear = true): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: withYear ? "numeric" : undefined,
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export function formatTimeWib(date: Date): string {
  const shifted = new Date(date.getTime() + WIB_OFFSET_MS);
  return `${shifted.toISOString().slice(11, 16).replace(":", ".")} WIB`;
}
