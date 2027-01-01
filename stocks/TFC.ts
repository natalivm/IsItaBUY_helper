import { defineStock } from './defineStock';

export const TFC = defineStock({
  ticker: 'TFC',
  name: 'Truist Financial Corporation',
  sector: 'Regional Banking',
  themeColor: '#4c1d95',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 41.76,
  fairPriceRange: '$37 - $58',
  shares0: 1200,
  rev25: 20520,
  fcfMargin25: 0.25,
  taxRate: 0.17,
  cash: 10000,
  debt: 55000,
  beta: 0.91,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 4.67,  // FY26E non-GAAP consensus (Dec 24 2026); FY27E $4.89
  rsRating: 68,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Hold', targetLow: 37, targetMedian: 53, targetHigh: 58, numAnalysts: 22, asOf: 'Dec 24, 2026' },  // S&P Global consensus via stockanalysis.com

  // FY26E revenue $20.3B (-1%), EPS $4.67 (+16%, mostly buybacks and costs); FY27E $4.89 (+5%).
  // Return on equity 8.2%, about 1.55x tangible book; share count down 4.3% in a year; dividend
  // $2.08, over 4%. $10B buyback authorization. I could not open the Q3 summary, so this rests on
  // Dec 24 consensus. BEAR: revenue is not growing and four analysts say sell. Morgan Stanley
  // lists it among names it doubts.

  prob: [25, 50, 25],
  revGrowth: [
    [-0.015, 0.01, 0.01, 0.01, 0.02],
    [-0.011, 0.055, 0.03, 0.03, 0.03],
    [-0.01, 0.06, 0.05, 0.05, 0.04],
  ],
  fcfMargin: [
    [0.22, 0.2, 0.2, 0.2, 0.2],
    [0.24, 0.24, 0.25, 0.25, 0.25],
    [0.25, 0.26, 0.27, 0.28, 0.28],
  ],
  exitMultiple: [5.2, 6.5, 7.5],
  epsCagr: [1, 6, 9],
  exitPE: [8, 10, 11.5],
  bullMaOptVal: false,
  desc: [
    'Loan growth stays absent and credit weakens. EPS is flat and the P/E falls to 8x. 5yr target {target} ({cagr} annualized).',
    'Costs and buybacks do the work. EPS compounds ~6% at 10x, plus a dividend above 4%. 5yr target {target} ({cagr} annualized).',
    'Returns reach management\'s goal. EPS compounds ~9% at 11.5x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 45000,
    ebitda: 7500,
    capexToOcf: 0.05,
    fy: 'FY26E est.',
    note: 'The net debt / EBITDA framework does not apply to banks, whose deposits and wholesale funding are the business itself. The figures are placeholders for context only; capital ratios are the real test.',
  },
});
