import { defineStock } from './defineStock';

export const NDAQ = defineStock({
  ticker: 'NDAQ',
  name: 'Nasdaq, Inc.',
  sector: 'Exchanges · Financial Technology',
  themeColor: '#0092bc',
  updatedOn: '12/27',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 115.11,
  fairPriceRange: '$87 - $135',
  shares0: 555,
  rev25: 5250,
  fcfMargin25: 0.39,
  taxRate: 0.23,
  cash: 382,
  debt: 9300,
  beta: 0.94,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 4.14,  // FY26E consensus (Nov 3 2026); FY27E $4.75
  rsRating: 96,  // estimated by rs_rating.py, 2026-12-24
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 87, targetMedian: 119, targetHigh: 135, numAnalysts: 18, asOf: 'Nov 3, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026: net revenue $1.48B (+12.6%), recurring software revenue (ARR) $3.4B (+14%), adj. EPS
  // $1.04, operating margin 49.4%. Buying LeveL Markets and planning tokenized shares. The stock
  // went from about $96 before the report to above $110 in December. BEAR: listings cooled late in the
  // quarter, and tokenized trading depends on the SEC.

  prob: [25, 50, 25],
  revGrowth: [
    [0.12, 0.05, 0.05, 0.04, 0.04],
    [0.128, 0.091, 0.08, 0.08, 0.07],
    [0.13, 0.105, 0.1, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.36, 0.36, 0.36, 0.36, 0.36],
    [0.39, 0.4, 0.41, 0.42, 0.43],
    [0.4, 0.42, 0.44, 0.45, 0.46],
  ],
  exitMultiple: [11.7, 15.0, 17.6],
  epsCagr: [6, 11, 14],
  exitPE: [18, 23, 27],
  bullMaOptVal: false,
  desc: [
    'Trading volumes and listings cool and software growth slows. EPS grows ~6% and the P/E falls to 18x. 5yr target {target} ({cagr} annualized).',
    'Recurring software and index fees keep growing at double digits. EPS compounds ~11% at 23x. 5yr target {target} ({cagr} annualized).',
    'Tokenized trading and AI products open new markets. EPS compounds ~14% at 27x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 8910,
    ebitda: 3490,
    capexToOcf: 0.11,
    interestCoverage: 8.16,
    altmanZ: 3.09,
    fy: 'TTM Q3 2026',
    note: 'About 2.6x EBITDA, left over from the Adenza purchase. All three follow-up tests pass: low capex, 8x interest cover, Z above 3.',
  },
});
