import { defineStock } from './defineStock';

export const LVMUY = defineStock({
  ticker: 'LVMUY',
  name: 'LVMH (US ADR)',
  sector: 'Luxury Goods',
  themeColor: '#5b4636',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 77.13,
  fairPriceRange: '$93 - $132.2',
  shares0: 2480,
  rev25: 90500,
  fcfMargin25: 0.15,
  taxRate: 0.27,
  cash: 13950,
  debt: 42440,
  beta: 0.88,
  costDebt: 0.035,
  modelType: 'EPS_PE',
  baseEps: 4.99,  // FY26E €22.27 (Oct 19 2026) ÷ 5 (five ADRs per share) at ~1.12 USD/EUR; FY27E is €24.14
  rsRating: 54,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 93, targetMedian: 109.8, targetHigh: 132.2, numAnalysts: 27, asOf: 'Oct 19, 2026' },  // S&P Global consensus via stockanalysis.com

  // US-traded ADR (over the counter, thinly traded). FY26E
  // revenue €80.5B (-0.4%), EPS €22.27 (+2%); FY27E €24.14 (+8%). Trailing FCF ~$16.4B, dividend yield
  // ~2.8%. Based on the October consensus from after its Q3 sales. Targets are the Paris consensus
  // converted at the same rate. BEAR: luxury demand is flat, China has not recovered, and Morgan
  // Stanley lists it among names it doubts.

  prob: [25, 50, 25],
  revGrowth: [
    [-0.01, 0.01, 0.02, 0.02, 0.02],
    [-0.004, 0.046, 0.05, 0.05, 0.05],
    [0.0, 0.06, 0.07, 0.07, 0.06],
  ],
  fcfMargin: [
    [0.14, 0.13, 0.13, 0.13, 0.13],
    [0.15, 0.155, 0.16, 0.165, 0.17],
    [0.155, 0.17, 0.18, 0.18, 0.19],
  ],
  exitMultiple: [9.8, 12.3, 15.0],
  epsCagr: [2, 7, 10],
  exitPE: [15, 19, 23],
  bullMaOptVal: false,
  desc: [
    'Luxury stays flat and margins slip further. EPS grows ~2% and the P/E falls to 15x. 5yr target {target} ({cagr} annualized).',
    'Growth returns slowly to mid-single digits. EPS compounds ~7% at 19x, plus a dividend. 5yr target {target} ({cagr} annualized).',
    'China recovers and fashion brands regain pricing power. EPS compounds ~10% at 23x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 28490,
    ebitda: 22910,
    fy: 'TTM, USD',
    note: 'About 1.2x EBITDA, including store leases.',
  },
});
