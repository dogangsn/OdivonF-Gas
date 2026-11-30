import { Pipe, PipeTransform } from '@angular/core';
import { calendarDate, daysFromToday } from '../date';

const DATE = new Intl.DateTimeFormat('tr-TR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});
const TIME = new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit' });
const RELATIVE: Record<number, string> = { [-1]: 'Dün', 0: 'Bugün', 1: 'Yarın' };

/**
 * One date format across the app: `30.11.2026`, and `Bugün` / `Yarın` / `Dün` near today.
 * `withTime` adds the local time for timestamps (`Bugün 14:05`).
 */
@Pipe({ name: 'appDate' })
export class AppDatePipe implements PipeTransform {
  transform(
    value: string | null | undefined,
    options: { withTime?: boolean; relative?: boolean; empty?: string } = {},
  ): string {
    if (!value) return options.empty ?? '—';
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return options.empty ?? '—';
    const day = calendarDate(value);
    const [y, m, d] = day.split('-').map(Number);
    const relative = options.relative === false ? undefined : RELATIVE[daysFromToday(day)];
    const label = relative ?? DATE.format(new Date(y, m - 1, d));
    return options.withTime ? `${label} ${TIME.format(parsed)}` : label;
  }
}
