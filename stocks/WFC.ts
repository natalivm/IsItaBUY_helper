import { defineStock } from './defineStock';

export const WFC = defineStock({
  ticker: 'WFC',
  name: 'Wells Fargo & Company',
  sector: 'Diversified Banking',
  themeColor: '#b91c1c',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 78.06,
  fairPriceRange: '$88 - $108',
  shares0: 3000,
  rev25: 83700,
  fcfMargin25: 0.25,
  taxRate: 0.18,
  cash: 30000,
  debt: 190000,
  beta: 0.92,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 7.19,  // FY26E consensus (Oct 16 2026, after Q3); FY27E $8.01
  rsRating: 76,  // estimated by rs_rating.py, 2026-12-31
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 88, targetMedian: 95, targetHigh: 108, numAnalysts: 27, asOf: 'Oct 16, 2026' },  // S&P Global consensus via stockanalysis.com

  // FY26E revenue $88.2B (+5%), EPS $7.19 (+14%); FY27E $8.01 (+11%). Return on equity 12.9%; share
  // count down 5.8% in a year; dividend $2.00. The Fed's asset cap was lifted in 2025, so the bank
  // can grow deposits and trading again. I could not open the Q3 call summary, so this review rests
  // on consensus from after the report. BEAR: rate cuts would squeeze lending income.

  prob: [25, 50, 25],
  revGrowth: [
    [0.045, 0.01, 0.01, 0.02, 0.02],
    [0.053, 0.054, 0.05, 0.04, 0.04],
    [0.06, 0.065, 0.06, 0.06, 0.05],
  ],
  fcfMargin: [
    [0.22, 0.2, 0.2, 0.2, 0.2],
    [0.25, 0.26, 0.26, 0.27, 0.27],
    [0.26, 0.27, 0.28, 0.29, 0.29],
  ],
  exitMultiple: [5.5, 7.2, 8.5],
  epsCagr: [3, 9, 11],
  exitPE: [8.5, 11, 13],
  bullMaOptVal: false,
  desc: [
    'Rates fall and credit losses rise. EPS grows ~3% and the P/E falls to 8.5x. 5yr target {target} ({cagr} annualized).',
    'Growth resumes without the asset cap and buybacks continue. EPS compounds ~9% at 11x. 5yr target {target} ({cagr} annualized).',
    'Investment banking share rises and returns move well above the cost of capital. EPS compounds ~11% at 13x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 160000,
    ebitda: 35000,
    capexToOcf: 0.05,
    fy: 'FY26E est.',
    note: 'The net debt / EBITDA framework does not apply to banks, whose deposits and wholesale funding are the business itself. The figures are placeholders for context only; capital ratios are the real test.',
  },
});
