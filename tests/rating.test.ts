// The rating thresholds documented in CLAUDE.md ("Rating thresholds"): a 5-year-forward
// target annualised to a CAGR. >16% STRONG BUY, >10% BUY, <3% OVERVALUED unless a quality
// boost makes it HOLD; the boost (RS >= 80 or an AI tailwind) also softens STRONG BUY to
// 13% and BUY to 8%, and RS under 30 disables it.
import { describe, expect, it } from 'vitest';
import { getInstitutionalRating } from '../services/projectionService';
import { classifyStock } from '../utils';
import type { TickerDefinition } from '../types';

const spot = 100;
const at = (cagr: number) => spot * Math.pow(1 + cagr, 5);   // target giving that CAGR
const rate = (cagr: number, signals?: Parameters<typeof getInstitutionalRating>[3], override?: string) =>
  getInstitutionalRating(at(cagr), spot, override, signals).label;

describe('getInstitutionalRating', () => {
  it('applies the plain hurdles', () => {
    expect(rate(0.17)).toBe('STRONG BUY');
    expect(rate(0.14)).toBe('BUY');
    expect(rate(0.11)).toBe('BUY');
    expect(rate(0.09)).toBe('HOLD');
    expect(rate(0.02)).toBe('OVERVALUED');
  });
  it('softens the hurdles for quality', () => {
    expect(rate(0.14, { rsRating: 85 })).toBe('STRONG BUY');
    expect(rate(0.09, { aiImpact: 'TAILWIND' })).toBe('BUY');
    expect(rate(0.02, { rsRating: 90 })).toBe('HOLD');
  });
  it('gives no boost under RS 30, even with an AI tailwind', () => {
    expect(rate(0.02, { rsRating: 25, aiImpact: 'TAILWIND' })).toBe('OVERVALUED');
    expect(rate(0.14, { rsRating: 25, aiImpact: 'TAILWIND' })).toBe('BUY');
  });
  it('lets an override win', () => {
    expect(rate(0.30, undefined, 'HOLD')).toBe('HOLD');
  });
  it('rates a zero target overvalued', () => {
    expect(getInstitutionalRating(0, spot).label).toBe('OVERVALUED');
  });
});

describe('classifyStock', () => {
  const def = (over: Partial<TickerDefinition>) =>
    ({ currentPrice: 100, shares0: 200, rsTrend: 'flat', ...over }) as TickerDefinition;   // $20B cap
  it('puts a large-cap BUY with momentum in PRIME GROWTH and a small one in TURBO', () => {
    expect(classifyStock(def({}), 'BUY', 75, 0.5)).toBe('PRIME_GROWTH');
    expect(classifyStock(def({ shares0: 50 }), 'BUY', 75, 0.5)).toBe('TURBO_GROWTH');
  });
  it('accepts mid RS when it is rising', () => {
    expect(classifyStock(def({ rsTrend: 'rising' }), 'STRONG BUY', 45, 0.5)).toBe('PRIME_GROWTH');
    expect(classifyStock(def({}), 'STRONG BUY', 45, 0.5)).toBe('WATCH_LIST');
  });
  it('avoids negative upside and overvalued names', () => {
    expect(classifyStock(def({}), 'BUY', 90, -0.1)).toBe('AVOID');
    expect(classifyStock(def({}), 'OVERVALUED', 90, 0.1)).toBe('AVOID');
  });
});
