import { formatTime, formatDateString, formatDisplayDate, isSameDay, cn } from '../utils';

describe('formatTime', () => {
  it('should return "0m" for 0 minutes', () => {
    expect(formatTime(0)).toBe('0m');
  });

  it('should return "0m" for negative minutes', () => {
    expect(formatTime(-10)).toBe('0m');
  });

  it('should return minutes only for less than 60 minutes', () => {
    expect(formatTime(30)).toBe('30m');
    expect(formatTime(45)).toBe('45m');
  });

  it('should return hours only for exact hours', () => {
    expect(formatTime(60)).toBe('1h');
    expect(formatTime(120)).toBe('2h');
  });

  it('should return hours and minutes for mixed values', () => {
    expect(formatTime(90)).toBe('1h 30m');
    expect(formatTime(150)).toBe('2h 30m');
    expect(formatTime(75)).toBe('1h 15m');
  });
});

describe('formatDateString', () => {
  it('should format date to YYYY-MM-DD', () => {
    const date = new Date('2026-04-15T12:00:00Z');
    expect(formatDateString(date)).toBe('2026-04-15');
  });

  it('should handle single digit months and days', () => {
    const date = new Date('2026-01-05T12:00:00Z');
    expect(formatDateString(date)).toBe('2026-01-05');
  });
});

describe('formatDisplayDate', () => {
  it('should format date to human readable format', () => {
    const date = new Date('2026-04-15T12:00:00Z');
    const result = formatDisplayDate(date);
    expect(result).toContain('Apr');
    expect(result).toContain('15');
    expect(result).toContain('2026');
  });
});

describe('isSameDay', () => {
  it('should return true for same day', () => {
    const date1 = new Date('2026-04-15T10:00:00Z');
    const date2 = new Date('2026-04-15T20:00:00Z');
    expect(isSameDay(date1, date2)).toBe(true);
  });

  it('should return false for different days', () => {
    const date1 = new Date('2026-04-15T10:00:00Z');
    const date2 = new Date('2026-04-16T10:00:00Z');
    expect(isSameDay(date1, date2)).toBe(false);
  });

  it('should return false for different months', () => {
    const date1 = new Date('2026-04-15T10:00:00Z');
    const date2 = new Date('2026-05-15T10:00:00Z');
    expect(isSameDay(date1, date2)).toBe(false);
  });

  it('should return false for different years', () => {
    const date1 = new Date('2026-04-15T10:00:00Z');
    const date2 = new Date('2027-04-15T10:00:00Z');
    expect(isSameDay(date1, date2)).toBe(false);
  });
});

describe('cn', () => {
  it('should merge class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('should handle conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz');
    expect(cn('foo', true && 'bar', 'baz')).toBe('foo bar baz');
  });

  it('should handle arrays', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar');
  });

  it('should handle tailwind conflicts', () => {
    expect(cn('p-4', 'p-2')).toBe('p-2');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });
});
