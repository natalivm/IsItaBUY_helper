import { describe, expect, it } from 'vitest';
import { momentumOf, stretchedBy, RSI_BULL, RSI_BEAR } from '../momentum';

describe('momentumOf', () => {
  it('backs a long at or above 60 and a short at or below 40', () => {
    expect(momentumOf(RSI_BULL, 'up')).toBe('with');
    expect(momentumOf(RSI_BEAR, 'down')).toBe('with');
  });
  it('argues against the other direction', () => {
    expect(momentumOf(65, 'down')).toBe('against');
    expect(momentumOf(35, 'up')).toBe('against');
  });
  it('is neutral in between, without a reading, or for an either-direction setup', () => {
    expect(momentumOf(50, 'up')).toBe('neutral');
    expect(momentumOf(undefined, 'up')).toBe('neutral');
    expect(momentumOf(70, 'both')).toBe('neutral');
  });
});

describe('stretchedBy', () => {
  it('marks a long past 72 and a short past 28', () => {
    expect(stretchedBy(76.9, 'up')).toBe('overbought');
    expect(stretchedBy(25.9, 'down')).toBe('oversold');
  });
  it('never marks momentum running against the setup', () => {
    expect(stretchedBy(80, 'down')).toBeNull();
    expect(stretchedBy(20, 'up')).toBeNull();
    expect(stretchedBy(undefined, 'up')).toBeNull();
  });
});
