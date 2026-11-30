import { AppDatePipe } from './ui/app-date.pipe';
import { daysFromToday, isPast, localIsoDate, todayIso } from './date';

describe('dates', () => {
  it('uses the local calendar day, not UTC', () => {
    expect(localIsoDate(new Date(2026, 0, 5, 1, 30))).toBe('2026-01-05');
    expect(todayIso()).toBe(localIsoDate(new Date()));
  });
  it('labels days near today and formats the rest as dd.MM.yyyy', () => {
    const pipe = new AppDatePipe();
    const today = new Date();
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    expect(pipe.transform(todayIso())).toBe('Bugün');
    expect(pipe.transform(localIsoDate(tomorrow))).toBe('Yarın');
    expect(pipe.transform('2026-03-09')).toMatch(/^(09\.03\.2026|Bugün|Yarın|Dün)$/);
    expect(pipe.transform('2026-03-09', { relative: false })).toBe('09.03.2026');
    expect(pipe.transform(null, { empty: 'Yok' })).toBe('Yok');
    expect(daysFromToday(localIsoDate(tomorrow))).toBe(1);
    expect(isPast('2000-01-01')).toBe(true);
    expect(isPast(todayIso())).toBe(false);
  });
});
