/**
 * Calendar dates as the user sees them (local time), as `YYYY-MM-DD` for `<input type="date">`.
 * `new Date().toISOString().slice(0, 10)` is UTC and gives yesterday in Türkiye before 03:00.
 */
export function localIsoDate(date: Date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Today's date for date inputs. */
export function todayIso(): string {
  return localIsoDate();
}

/** Calendar date of an ISO value: a `YYYY-MM-DD` string stays as is, a timestamp is read locally. */
export function calendarDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : localIsoDate(new Date(value));
}

/** Whole days from today to the date (negative = past). */
export function daysFromToday(value: string): number {
  const [y, m, d] = calendarDate(value).split('-').map(Number);
  const [ty, tm, td] = todayIso().split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86_400_000);
}

/** True when the date is before today. */
export function isPast(value: string | null | undefined): boolean {
  return Boolean(value) && calendarDate(value!) < todayIso();
}
