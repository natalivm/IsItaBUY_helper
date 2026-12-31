import { defineStock } from './defineStock';

export const LYV = defineStock({
  ticker: 'LYV',
  name: 'Live Nation Entertainment, Inc.',
  sector: 'Concerts & Ticketing',
  themeColor: '#e30613',
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 193.19,
  fairPriceRange: '$145 - $222',
  shares0: 233,
  rev25: 25200,
  fcfMargin25: 0.055,
  taxRate: 0.18,
  cash: 2307,
  debt: 9750,
  beta: 1.17,
  costDebt: 0.05,
  modelType: 'DCF_ADVANCED',
  rsRating: 92,  // estimated by rs_rating.py, 2026-12-29
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 145, targetMedian: 210, targetHigh: 222, numAnalysts: 25, asOf: 'Oct 20, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 5, 2026): revenue $10.1B (+19%), adj. operating income (AOI) $1.18B (+14%), 61M
  // fans (+19%), EPS $1.69. FY26: ~180M fans, ticketing profit growth trimmed to high single digits,
  // capex ~$1.1B. 2027 ticket sales up double digits so far. BEAR: a $450M government litigation charge
  // this year, and Ticketmaster remains under legal pressure. DCF is used because reported EPS
  // (FY27E $1.90) is distorted by minority interests. ebitdaProxy is AOI; cash is free cash only.

  prob: [30, 45, 25],
  revGrowth: [
    [0.1, 0.05, 0.04, 0.04, 0.04],
    [0.13, 0.092, 0.085, 0.08, 0.07],
    [0.14, 0.11, 0.1, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.045, 0.045, 0.045, 0.045, 0.045],
    [0.055, 0.06, 0.065, 0.07, 0.073],
    [0.06, 0.065, 0.07, 0.075, 0.08],
  ],
  exitMultiple: [11, 15, 17],
  ebitdaProxy: [0.09, 0.104, 0.11],
  bullMaOptVal: false,
  desc: [
    'Regulators force changes at Ticketmaster and fans cut back. Margins stall. 5yr target {target} ({cagr} annualized).',
    'Concert attendance keeps rising worldwide and new venues lift margins slowly. 5yr target {target} ({cagr} annualized).',
    'Owned venues and sponsorship lift margins and the legal cloud clears. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 7443,
    ebitda: 2550,
    capexToOcf: 0.42,
    interestCoverage: 2.45,
    altmanZ: 1.68,
    fy: 'Q3 2026',
    note: 'Debt less free cash (excluding clients\' ticket money) over my FY26 AOI estimate, about 2.9x. On GAAP EBITDA it is much higher because of legal charges.',
  },
});
