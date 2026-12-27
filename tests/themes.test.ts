// The themes page joins hand-typed tickers to stock files, the ledger and a generated
// ranking. A typo in any of them would only show as a silent "Not rated yet".
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { THEMES, THEME_TICKERS, UNRATED } from '../data/themes2027';
import { THEME_SETUPS } from '../data/themeSetups';

describe('2027 themes', () => {
  it('has a stock page for every name that is not marked unrated', () => {
    const missing = THEME_TICKERS.filter(t => !UNRATED[t] && !fs.existsSync(`stocks/${t}.ts`));
    expect(missing).toEqual([]);
  });
  it('never lists a name as both liked and doubted in one theme', () => {
    for (const t of THEMES) expect(t.likes.filter(k => t.doubts.includes(k))).toEqual([]);
  });
  it('ranks only upward setups on these stocks, strongest first', () => {
    const scores = THEME_SETUPS.map(s => s.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(THEME_SETUPS.filter(s => s.direction !== 'up' || !THEME_TICKERS.includes(s.ticker))).toEqual([]);
  });
});
