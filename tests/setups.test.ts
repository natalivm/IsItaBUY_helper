import { describe, expect, it } from 'vitest';
import { status } from '../components/setupStatus';
import { undoneBy } from '../components/watchlist/panels';

describe('status', () => {
  it('groups a retest with the confirmed breaks', () => {
    expect(status({ direction: 'down', stage: 'retest' }).group).toBe('confirmed');
  });
  it('keeps at-risk apart, and never calls it failed', () => {
    const st = status({ direction: 'up', stage: 'atRisk' });
    expect(st.group).toBe('atrisk');
    expect(st.cls).not.toBe('st-fail');
  });
  it('treats a missing setup as no data', () => {
    expect(status(null).group).toBe('none');
  });
});

describe('undoneBy', () => {
  it('measures how far price has walked back past the confirm', () => {
    expect(undoneBy({ direction: 'up', stage: 'confirmed', confirm: 100 }, 90)).toBeCloseTo(10);
    expect(undoneBy({ direction: 'down', stage: 'confirmed', confirm: 100 }, 125)).toBeCloseTo(25);
  });
  it('is null while the break is working, and for pending setups', () => {
    expect(undoneBy({ direction: 'up', stage: 'confirmed', confirm: 100 }, 110)).toBeNull();
    expect(undoneBy({ direction: 'up', stage: 'signal', confirm: 100 }, 90)).toBeNull();
  });
});
