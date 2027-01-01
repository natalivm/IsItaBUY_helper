import { defineStock } from './defineStock';

export const MHVIY = defineStock({
  ticker: 'MHVIY',
  name: 'Mitsubishi Heavy Industries (US ADR)',
  sector: 'Aerospace & Defense',
  themeColor: '#cc0000',
  updatedOn: '01/01',
  lastReportTag: 'Q2 FY26',
  dataReviewedOn: '2026-12-27',
  currentPrice: 10.77,
  fairPriceRange: '$9.5 - $20.3',
  shares0: 6720,
  rev25: 31500,
  fcfMargin25: 0.06,
  taxRate: 0.28,
  cash: 10600,
  debt: 5400,
  beta: 0.75,
  costDebt: 0.02,
  modelType: 'EPS_PE',
  baseEps: 0.415,  // FY3/27 company forecast ¥130.91 (raised Nov 6 2026 from ¥113.09) ÷ 2 (two ADRs per share, worked out from prices) at ~¥157.7 per USD
  rsRating: 66,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 9.5, targetMedian: 18.1, targetHigh: 20.3, numAnalysts: 16, asOf: 'Oct 2, 2026' },  // S&P Global consensus via stockanalysis.com

  // US-traded ADR (over the counter, thinly traded). Makes gas
  // turbines, missiles, ships and nuclear plant. FY3/27 forecast raised on Nov 6, 2026: revenue ¥6.0T
  // (from ¥5.4T), business profit ¥600B (from ¥540B), EPS ¥130.91. Net cash. Targets are the Tokyo
  // consensus converted at the same rate. BEAR: a high multiple for a heavy manufacturer, and turbine
  // capacity takes years to add. Yen moves change the dollar price.

  prob: [25, 50, 25],
  revGrowth: [
    [0.1, 0.04, 0.04, 0.04, 0.04],
    [0.123, 0.084, 0.08, 0.07, 0.07],
    [0.13, 0.1, 0.1, 0.09, 0.08],
  ],
  fcfMargin: [
    [0.05, 0.05, 0.05, 0.05, 0.05],
    [0.06, 0.06, 0.065, 0.07, 0.07],
    [0.065, 0.07, 0.075, 0.08, 0.08],
  ],
  exitMultiple: [10.4, 15.6, 18.2],
  epsCagr: [7, 14, 18],
  exitPE: [16, 24, 28],
  bullMaOptVal: false,
  desc: [
    'Turbine orders peak and Japan\'s defense plans slow. EPS grows ~7% and the P/E falls to 16x. 5yr target {target} ({cagr} annualized).',
    'Gas turbines are sold out for years and defense spending rises. EPS compounds ~14% as the P/E eases to 24x. 5yr target {target} ({cagr} annualized).',
    'Nuclear restarts and exports add to turbines and missiles. EPS compounds ~18% at 28x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: -5200,
    ebitda: 4400,
    fy: 'TTM, USD est.',
    note: 'Net cash, helped by customer deposits on large orders.',
  },
});
