import { defineStock } from './defineStock';

export const ETON = defineStock({
  ticker: 'ETON',
  name: 'Eton Pharmaceuticals',
  sector: 'Biopharma · Rare Disease',
  themeColor: '#1d4ed8',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 69.28,
  fairPriceRange: '$68 - $78',  // 4 analysts, stockanalysis, Oct 17 2026 (before Q3)
  analystConsensus: { rating: 'Strong Buy', targetLow: 68, targetMedian: 70, targetHigh: 78, numAnalysts: 4 },  // stockanalysis.com, same date
  shares0: 28.8,  // outstanding, Q3 release; diluted 33.3M, which is what EPS uses
  rev25: 79.95,  // FY2025A; revGrowth[0] = FY26 (guide above $175M)
  fcfMargin25: 0.13,  // $10.2M FCF
  taxRate: 0.23,
  cash: 55.6,  // Sep 30 2026
  debt: 23.1,  // Sep 30 2026
  beta: 0.9,
  costDebt: 0.09,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.55,  // est. FY26 non-GAAP diluted: 9M $1.08 + ~$0.47 Q4. Consensus was $1.40 before Q3 and the guidance raise
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026)
  // Revenue $57.9M (+158%, helped by HEMANGEOL, acquired in 2026), adjusted
  // EBITDA $28.5M (49%), non-GAAP EPS $0.50, GAAP $1.06 with a one-time $12.9M
  // tax benefit. GUIDE RAISED: 2026 revenue above $175M (from $145M), adjusted
  // EBITDA margin above 40% (from 35%). No 2027 guidance; FY27 consensus not
  // found. LIBERVANT PDUFA Mar 29 2027, KHINDIVI label May 28 2027.
  // Base takes FY27 revenue ~$236M. Earnings become fully taxed from here, so
  // EPS grows more slowly than operating profit.

  epsCagr: [10, 24, 33],  // Base: ~$4.54 in FY31, ~$415M revenue at a high-forties EBITDA margin, fully taxed
  exitPE: [13, 20, 24],  // small rare-disease roll-up growing ~10% by year five
  prob: [25, 50, 25],
  revGrowth: [
    [1.19, 0.15, 0.08, 0.05, 0.04],
    [1.21, 0.33, 0.24, 0.19, 0.13],
    [1.23, 0.45, 0.3, 0.24, 0.18],
  ],
  fcfMargin: [
    [0.26, 0.24, 0.24, 0.24, 0.24],
    [0.28, 0.3, 0.32, 0.34, 0.35],
    [0.29, 0.34, 0.37, 0.39, 0.4],
  ],
  exitMultiple: [7, 12, 15],
  ebitdaProxy: [0.35, 0.47, 0.51],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0, 0.005],
  bullMaOptVal: false,

  desc: [
    'The easy gains from repricing acquired drugs are over, payers push back and generics reach the older products. New launches stay small, and the next deals cost more and earn less. 5-yr target: {target} ({cagr} annualized).',
    'HEMANGEOL, INCRELEX, ALKINDI and KHINDIVI keep adding patients, and one or two launches a year extend the growth. Margins stay high on a small sales force, though a full tax rate slows earnings growth. 5-yr target: {target} ({cagr} annualized).',
    'LIBERVANT and the metabolic pipeline launch on time and management repeats the HEMANGEOL playbook with further deals. The commercial team scales with little added cost. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 9.5,  // est.: 9M $6.3M + Q4 ~$3.2M
    gaapNi: 60,  // est. FY26: 9M $48.4M + ~$12M; includes a one-time $12.9M tax benefit
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is about 20% of net income before the tax benefit. The repo heuristic scales that sixfold for a stock up roughly fifteenfold in three years, which hits the cap; the raw burden is far milder.',
  },
  debtSafety: {
    netDebt: -32.5,
    ebitda: 62,  // est. FY26 GAAP; adjusted is above $70M
    fy: 'FY26E',
    note: 'Net cash after repaying debt this year, even with product rights bought. The risk is a larger deal, not the current balance sheet.',
  },
});
