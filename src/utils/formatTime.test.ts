import { describe, expect, it } from 'vitest';
import formatKolkataTime from './formatTime';

describe('formatKolkataTime', () => {
  it('formats UTC midnight as 05:30:00 IST', () => {
    const date = new Date('2026-01-15T00:00:00.000Z');
    expect(formatKolkataTime(date)).toBe('05:30:00 IST');
  });

  it('rolls over to the next day in IST', () => {
    const date = new Date('2026-01-15T19:00:05.000Z');
    expect(formatKolkataTime(date)).toBe('00:30:05 IST');
  });
});
