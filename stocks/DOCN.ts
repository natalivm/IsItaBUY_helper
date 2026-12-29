import { defineStock } from './defineStock';

export const DOCN = defineStock({
  ticker: 'DOCN',
  name: 'DigitalOcean Holdings, Inc.',
  sector: 'AI Cloud Infrastructure',
  themeColor: '#0069ff',
  updatedOn: '12/29',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 81.65,
  fairPriceRange: '$100 - $220',
  shares0: 118,
  rev25: 901,
  fcfMargin25: 0.2,
  taxRate: 0.18,
  cash: 845,
  debt: 2050,
  beta: 1.7,
  costDebt: 0.06,
  modelType: 'EPS_PE',
  baseEps: 1.97,  // FY27E consensus (Nov 5 2026); FY26 guide is $1.60-1.62. FY27 is used because capacity costs arrive this year ahead of the revenue
  rsRating: 46,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 100, targetMedian: 160, targetHigh: 220, numAnalysts: 17, asOf: 'Nov 5, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 3, 2026): revenue $321.2M (+40%), adj. EBITDA margin 45%, non-GAAP EPS $0.45.
  // FY26: revenue $1.208-1.211B, EPS $1.60-1.62. 2027 growth outlook lifted to 60%+ from 50%+.
  // BEAR: Q4 EPS guided to $0.30-0.32, lease and equipment debt went from $131M to $924M this
  // year, a $1B share-sale program was announced, and non-AI growth is only ~10-11%.
  // Debt and share count are the last totals found (early Nov) and are rising.

  prob: [30, 45, 25],
  revGrowth: [
    [0.34, 0.45, 0.15, 0.1, 0.08],
    [0.343, 0.616, 0.3, 0.2, 0.15],
    [0.345, 0.66, 0.4, 0.28, 0.2],
  ],
  fcfMargin: [
    [0.1, -0.3, 0.0, 0.06, 0.08],
    [0.21, -0.35, -0.02, 0.1, 0.14],
    [0.22, -0.4, 0.0, 0.14, 0.18],
  ],
  exitMultiple: [11.1, 17.6, 21.4],
  epsCagr: [7, 22, 29],
  exitPE: [17, 27, 33],
  bullMaOptVal: false,
  desc: [
    'GPU rental prices fall as supply arrives while lease costs stay fixed. EPS grows ~7% and the P/E falls to 17x. 5yr target {target} ({cagr} annualized).',
    'The 60%+ growth year arrives and AI workloads bring in the rest of the platform. EPS compounds ~22% at 27x. 5yr target {target} ({cagr} annualized).',
    'It becomes a leading AI cloud for smaller companies. EPS compounds ~29% at 33x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 1205,
    ebitda: 335,
    capexToOcf: 0.69,
    interestCoverage: 2.74,
    altmanZ: 2.94,
    fy: 'TTM Q3 2026',
    note: 'About 3.6x GAAP EBITDA. Equipment leases have grown roughly sevenfold this year to fund GPU capacity.',
  },
});
