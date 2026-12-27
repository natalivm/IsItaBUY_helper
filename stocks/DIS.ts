import { defineStock } from './defineStock';

export const DIS = defineStock({
  ticker: 'DIS',
  name: 'The Walt Disney Company',
  sector: 'Media & Theme Parks',
  themeColor: '#1e3a8a',
  updatedOn: '12/27',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-27',
  currentPrice: 136.27,
  fairPriceRange: '$86 - $195',
  shares0: 1710,
  rev25: 102340,
  fcfMargin25: 0.1,
  taxRate: 0.24,
  cash: 6680,
  debt: 47890,
  beta: 1.35,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 7.62,  // FY27E (Sep 2027) consensus (Dec 16 2026); the fiscal year is already under way. FY26 actual $7.02; FY28E $8.58
  rsRating: 96,  // estimated by rs_rating.py, 2026-12-24
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 86, targetMedian: 138, targetHigh: 195, numAnalysts: 33, asOf: 'Dec 16, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q4 FY26 (November 2026): revenue $25.95B, adj. EPS $1.77 (estimate $1.67), segment profit $4.97B,
  // FCF $4.84B. FY27: double-digit EPS growth reaffirmed, ~$11B FCF, ~$9B capex, ~$9B buybacks,
  // dividend up to $2.00. Consensus FY27 growth is only 8.6%, so analysts do not fully believe the guide.
  // BEAR: fewer foreign visitors at US parks and weak advertising.

  prob: [25, 50, 25],
  revGrowth: [
    [0.03, 0.02, 0.02, 0.02, 0.02],
    [0.047, 0.044, 0.045, 0.04, 0.04],
    [0.05, 0.055, 0.055, 0.055, 0.05],
  ],
  fcfMargin: [
    [0.09, 0.08, 0.08, 0.08, 0.08],
    [0.1, 0.105, 0.11, 0.115, 0.12],
    [0.105, 0.115, 0.12, 0.13, 0.13],
  ],
  exitMultiple: [8.5, 11.1, 13.0],
  epsCagr: [4, 9, 11],
  exitPE: [13, 17, 20],
  bullMaOptVal: false,
  desc: [
    'Park visits fall and films disappoint. EPS grows ~4% and the P/E falls to 13x. 5yr target {target} ({cagr} annualized).',
    'Streaming margins rise and new cruise ships and parks add growth. EPS compounds ~9% at 17x. 5yr target {target} ({cagr} annualized).',
    'Streaming reaches Netflix-like margins. EPS compounds ~11% at 20x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 41210,
    ebitda: 22560,
    fy: 'FY26',
    note: 'About 1.8x EBITDA. Comfortable, and falling.',
  },
});
