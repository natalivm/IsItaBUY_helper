// The definitions behind the ledger's filters and the landing page's counts. vite.config.ts
// counts with these same functions, so these tests cover both.
import { describe, expect, it } from 'vitest';
import { isNearEntry, isUndone, isFresh, distanceToLine } from '../setupFacets';
import { status } from '../components/setupStatus';

// A short that broke down at 100 with its line (invalidation) at 105.
const short = { direction: 'down', stage: 'confirmed', confirm: 100, invalidation: 105, stageDate: '2026-11-20' };

describe('near entry', () => {
  it('is a confirmed break back within 3% of its line, on the right side', () => {
    expect(isNearEntry(short, 103)).toBe(true);        // 1.9% under the line
    expect(isNearEntry(short, 101.5)).toBe(false);     // 3.4% away: still a watch
  });
  it('is not near entry once price is past the line', () => {
    expect(distanceToLine(short, 106)).toBeLessThan(0);
    expect(isNearEntry(short, 106)).toBe(false);
  });
  it('needs a confirmed break', () => {
    expect(isNearEntry({ ...short, stage: 'signal' }, 103)).toBe(false);
  });
});

describe('undone', () => {
  const long = { direction: 'up', stage: 'confirmed' as const, confirm: 100, invalidation: 60 };
  it('is more than 10% given back past the confirm, away from the line', () => {
    expect(isUndone(long, 85)).toBe(true);
    expect(isUndone(long, 95)).toBe(false);            // 5%: a pullback, not undone
  });
  it('is not undone when the give-back is the pullback to the line', () => {
    // A short whose line sits 12% above its confirm: price at the line has given back 11%
    // and is the entry, not a failure.
    const wide = { direction: 'down', stage: 'confirmed', confirm: 100, invalidation: 112 };
    expect(isNearEntry(wide, 111)).toBe(true);
    expect(isUndone(wide, 111)).toBe(false);
  });
  it('never relabels an at-risk setup, which is worse than undone', () => {
    expect(status({ ...long, stage: 'atRisk' as const }, 85).group).toBe('atrisk');
  });
  it('shows on the row as its own status', () => {
    expect(status(long, 85).group).toBe('undone');
    expect(status(long, 85).short).toBe('Undone');
    expect(status(long, 105).group).toBe('confirmed');
  });
});

describe('fresh', () => {
  it('is confirmed within 10 days', () => {
    expect(isFresh(short, '2026-11-27')).toBe(true);
    expect(isFresh(short, '2026-12-05')).toBe(false);
    expect(isFresh({ ...short, stage: 'signal' }, '2026-11-27')).toBe(false);
  });
});

describe('vocabulary', () => {
  it('uses one word per stage', () => {
    expect(status({ direction: 'up', stage: 'forming' }).short).toBe('Forming');
    expect(status({ direction: 'up', stage: 'signal' }).short).toBe('Signal');
    expect(status({ direction: 'down', stage: 'signal' }).mid).toBe('Down signal');
    expect(status({ direction: 'up', stage: 'update' }).short).toBe('Needs update');
  });
});
