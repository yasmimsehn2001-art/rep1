/** Custom orders need at least this many days of lead time. */
export const MIN_LEAD_DAYS = 15;

/** Earliest date a customer can pick (local midnight, today + MIN_LEAD_DAYS). */
export function getMinDeadline(now: Date = new Date()): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + MIN_LEAD_DAYS);
}

/** Date -> "YYYY-MM-DD" (local date, no timezone shift). */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** "YYYY-MM-DD" -> Date at local midnight, or undefined if invalid. */
export function parseIsoDate(value: string | undefined): Date | undefined {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return undefined;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/** "YYYY-MM-DD" -> "20 de janeiro de 2027". */
export function formatDeadline(value: string): string {
  const date = parseIsoDate(value);
  return date
    ? date.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })
    : value;
}
