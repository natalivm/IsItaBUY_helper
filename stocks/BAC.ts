import { defineStock } from './defineStock';

export const BAC = defineStock({
  ticker: 'BAC',
  name: 'Bank of America Corporation',
  sector: 'Diversified Banking',
  themeColor: '#012169',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 46.49,
  fairPriceRange: '$56 - $71',
  shares0: 6900,
  rev25: 113100,
  fcfMargin25: 0.25,
  taxRate: 0.19,
  cash: 30000,
  debt: 300000,
  beta: 1.19,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 4.51,  // FY26E consensus (Oct 19 2026, after Q3); FY27E $5.19
  rsRating: 64,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 56, targetMedian: 62.5, targetHigh: 71, numAnalysts: 25, asOf: 'Oct 19, 2026' },  // S&P Global consensus via stockanalysis.com

  // FY26E revenue $122.8B (+9%), EPS $4.51 (+18%); FY27E $5.19 (+15%). Return on equity 10.7%, price
  // 1.6x tangible book; share count down 5% in a year; dividend $1.28. Old low-yield securities keep
  // rolling into higher rates, which supports lending income. Based on consensus from after the Q3
  // report; I did not read the call. BEAR: Morgan Stanley lists it among names it doubts, and its
  // income is among the most sensitive to rate cuts.

  prob: [25, 50, 25],
  revGrowth: [
    [0.075, 0.01, 0.01, 0.02, 0.02],
    [0.0855, 0.061, 0.05, 0.04, 0.04],
    [0.09, 0.07, 0.06, 0.06, 0.05],
  ],
  fcfMargin: [
    [0.22, 0.21, 0.2, 0.2, 0.2],
    [0.25, 0.26, 0.27, 0.27, 0.28],
    [0.26, 0.28, 0.29, 0.29, 0.3],
  ],
  exitMultiple: [5.2, 6.8, 8.1],
  epsCagr: [3, 9, 12],
  exitPE: [8, 10.5, 12.5],
  bullMaOptVal: false,
  desc: [
    'Rate cuts hit lending income and consumers fall behind. EPS grows ~3% and the P/E falls to 8x. 5yr target {target} ({cagr} annualized).',
    'Old securities roll off, costs hold and buybacks continue. EPS compounds ~9% at 10.5x. 5yr target {target} ({cagr} annualized).',
    'Deals and markets stay busy and returns improve. EPS compounds ~12% at 12.5x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 270000,
    ebitda: 45000,
    capexToOcf: 0.05,
    fy: 'FY26E est.',
    note: 'The net debt / EBITDA framework does not apply to banks, whose deposits and wholesale funding are the business itself. The figures are placeholders for context only; capital ratios are the real test.',
  },
});
