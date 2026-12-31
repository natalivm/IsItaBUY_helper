import { defineStock } from './defineStock';

export const NOC = defineStock({
  ticker: 'NOC',
  name: 'Northrop Grumman Corporation',
  sector: 'Aerospace & Defense',
  themeColor: '#00269a',
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 587.76,
  fairPriceRange: '$430 - $815',
  shares0: 142,
  rev25: 41950,
  fcfMargin25: 0.08,
  taxRate: 0.17,
  cash: 4170,
  debt: 17400,
  beta: 0.35,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 29.55,  // FY26 guide midpoint $29.35-29.75 (raised in Q3); FY27E about $30.0 because pension income falls
  rsRating: 87,  // estimated by rs_rating.py, 2026-12-29
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 430, targetMedian: 625, targetHigh: 815, numAnalysts: 26, asOf: 'Oct 26, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026: sales $11.1B (+7%), EPS $7.89 (+3%), orders $16.4B, backlog a record $109.6B (+20%).
  // FY26: sales $43.75-44.25B, EPS $29.35-29.75 (raised), FCF $3.1-3.5B. First 2027 view: sales
  // +5-7%, slightly wider margins, FCF $3.3-3.7B. BEAR: net pension income falls ~$180M in 2027, so
  // EPS is about flat, and terms for later B-21 lots are not settled. Beta set above the measured
  // negative figure.

  prob: [25, 50, 25],
  revGrowth: [
    [0.045, 0.03, 0.02, 0.02, 0.02],
    [0.05, 0.06, 0.05, 0.05, 0.05],
    [0.055, 0.07, 0.07, 0.07, 0.06],
  ],
  fcfMargin: [
    [0.07, 0.07, 0.07, 0.07, 0.07],
    [0.075, 0.075, 0.08, 0.085, 0.09],
    [0.08, 0.08, 0.09, 0.1, 0.1],
  ],
  exitMultiple: [9.1, 11.7, 13.7],
  epsCagr: [1, 5, 9],
  exitPE: [14, 18, 21],
  bullMaOptVal: false,
  desc: [
    'Budgets tighten and a fixed-price program takes another charge. EPS grows ~1% and the P/E falls to 14x. 5yr target {target} ({cagr} annualized).',
    'The backlog converts at mid-single-digit growth, with 2027 flat on pensions. EPS compounds ~5% at 18x. 5yr target {target} ({cagr} annualized).',
    'More B-21s are ordered and Sentinel moves into production. EPS compounds ~9% at 21x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 13230,
    ebitda: 7310,
    fy: 'TTM Q3 2026',
    note: 'About 1.8x EBITDA. Fine for a contractor with this backlog.',
  },
});
