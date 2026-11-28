// The time zone has to be set before any Date is created: the bug this guards against only
// shows in a zone more than 12 hours ahead of UTC.
process.env.TZ = 'Pacific/Auckland';

import { describe, expect, it } from 'vitest';
import { usd, usdMillions, pct, pct0, pctFmt, cap, weekDays } from '../format';

describe('usd', () => {
  it('uses thousands separators and two decimals', () => {
    expect(usd(1392.38)).toBe('$1,392.38');
    expect(usd(5)).toBe('$5.00');
    expect(usd(0.5)).toBe('$0.50');
  });
});

describe('usdMillions', () => {
  it('switches to billions at 1000', () => {
    expect(usdMillions(1250)).toBe('$1.25B');
    expect(usdMillions(340)).toBe('$340M');
    expect(usdMillions(-340)).toBe('-$340M');
    expect(usdMillions(-2500)).toBe('-$2.50B');
  });
});

describe('percentages', () => {
  it('signs a change and keeps one decimal', () => {
    expect(pct(254.12, 289)).toBe('+13.7%');
    expect(pct(254.12, 235.96)).toBe('-7.1%');
    expect(pct0(100, 110)).toBeCloseTo(10);
  });
  it('formats a fraction', () => {
    expect(pctFmt(0.123)).toBe('12.3%');
  });
  it('capitalises', () => {
    expect(cap('weekly')).toBe('Weekly');
  });
});

describe('weekDays', () => {
  it('returns Monday to Friday of the given week whatever the local time zone', () => {
    // In Auckland, local noon on Nov 30 is Nov 29 in UTC: the old code put every report
    // a day early.
    expect(weekDays('2026-11-30')).toEqual(['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04']);
  });
  it('crosses a month end', () => {
    expect(weekDays('2026-12-28')).toEqual(['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01']);
  });
});
