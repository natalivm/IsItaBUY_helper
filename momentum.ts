// Daily RSI-14 regimes. The same numbers live in pattern_watchlist.py (RSI_BULL / RSI_BEAR
// and the stretch bands) and weekly_feature.py; change them together.
//
// Cardwell's convention: an uptrend tends to hold RSI 40-80 and a downtrend 20-60, so
// clearing 60 is bullish and losing 40 bearish. RSI confirms a direction, it never sets
// one -- above 60 backs a long setup and argues against a short, and below 40 the reverse.
export const RSI_BULL = 60;
export const RSI_BEAR = 40;

// Past these, the momentum backing a setup is extended enough to be its own risk. It is a
// RISK, not a forecast -- price can stay overbought far longer than it looks sustainable --
// so it never demotes a setup or changes its score. It is marked.
export const RSI_STRETCH_HI = 72;
export const RSI_STRETCH_LO = 28;

export type Momentum = 'with' | 'against' | 'neutral';

export const momentumOf = (rsi: number | undefined, dir: string | undefined): Momentum => {
  if (rsi == null || (dir !== 'up' && dir !== 'down')) return 'neutral';
  if (rsi >= RSI_BULL) return dir === 'up' ? 'with' : 'against';
  if (rsi <= RSI_BEAR) return dir === 'down' ? 'with' : 'against';
  return 'neutral';
};

export const stretchedBy = (rsi: number | undefined, dir: string | undefined) =>
  rsi == null ? null
    : dir === 'up' && rsi >= RSI_STRETCH_HI ? 'overbought'
      : dir === 'down' && rsi <= RSI_STRETCH_LO ? 'oversold'
        : null;
