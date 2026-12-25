import { defineStock } from './defineStock';

export const TENB = defineStock({
  ticker: 'TENB',
  name: 'Tenable',
  sector: 'Software · Exposure Management',
  themeColor: '#00a5b5',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 56.62,
  fairPriceRange: '$46.25 avg',  // MarketBeat consensus, Dec 1 2026; Canaccord has since set $58
  analystConsensus: { rating: 'Hold', targetLow: 23, targetMedian: 35.5, targetHigh: 50, numAnalysts: 23, asOf: 'Oct 20, 2026' },  // before the latest report. After it: average $46.25 (MarketBeat, Dec 1), rating not found
  shares0: 114,  // Q4 guide, diluted; basic 109.0M in Q3 after $454M of buybacks
  rev25: 999.4,  // FY2025; revGrowth[0] = FY26, guided $1,084-1,087M
  fcfMargin25: 0.24,  // est.; FY26 guide $272-278M is 25%
  taxRate: 0.21,  // est., US statutory
  cash: 495,  // cash $317M + short-term investments $178M, Sep 30 2026
  debt: 779,  // convertible notes; the term loan was repaid
  beta: 1.0,  // est., not found
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 2.18,  // FY26 guide midpoint, non-GAAP (FY25 $1.59; October consensus was $1.99). FY27E $2.20 dates from Oct 20, before the raise
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI revenue figure in the release

  // Q3 2026 (reported Oct 28, 2026): revenue $276.4M (+9.5%), non-GAAP EPS $0.63 vs $0.42,
  // GAAP $0.10. Nine-month FCF $186M, SBC $141M, buybacks $454M.
  // GUIDE: Q4 revenue $277-280M, EPS $0.56-0.58; FY26 revenue $1,084-1,087M, op income
  // $270-273M, EPS $2.16-2.19, FCF $272-278M.

  epsCagr: [4, 11, 16],  // base: high-single-digit revenue, a little margin, a shrinking share count
  exitPE: [12, 18, 23],  // 18x for a high-single-digit grower with SBC near 70% of FCF; today ~26x
  prob: [25, 50, 25],
  revGrowth: [
    [0.085, 0.05, 0.04, 0.04, 0.03],
    [0.086, 0.08, 0.08, 0.07, 0.07],
    [0.087, 0.11, 0.11, 0.1, 0.1],
  ],
  fcfMargin: [
    [0.25, 0.23, 0.22, 0.22, 0.22],
    [0.253, 0.26, 0.27, 0.28, 0.28],
    [0.255, 0.28, 0.29, 0.3, 0.31],
  ],
  exitMultiple: [9, 13, 17],
  ebitdaProxy: [0.24, 0.3, 0.34],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Vulnerability scanning becomes a feature inside larger security platforms and growth slips toward mid single digits. The rally reverses as the multiple returns to its old range. 5-yr target: {target} ({cagr} annualized).',
    'Tenable One keeps growth in the high single digits, margins edge up and buybacks reduce the share count. EPS compounds near 11%, offset by a lower multiple. 5-yr target: {target} ({cagr} annualized).',
    'AI-driven attacks make finding and fixing exposures a board-level need. Growth moves to double digits with better margins and the stock keeps a premium. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 188,
    gaapNi: 30,
    buyback: 454,
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized and net income est.; buyback is nine months. SBC is several times GAAP net income. Tragic.',
  },
  debtSafety: {
    netDebt: 284,
    ebitda: 305,
    fy: 'FY26E',
    note: 'Net debt of about $0.28B is roughly 0.9x adjusted EBITDA (est.: op income guide plus D&A, before SBC). GAAP EBITDA is much lower. GREEN.',
  },
});
