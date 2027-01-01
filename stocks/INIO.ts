import { defineStock } from './defineStock';

export const INIO = defineStock({
  ticker: 'INIO',
  name: 'Innio N.V.',
  sector: 'Distributed Power · Gas Engines',
  themeColor: '#16a34a',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 14.65,
  fairPriceRange: '$21 - $42',
  shares0: 750,
  rev25: 2640,
  fcfMargin25: 0.15,
  taxRate: 0.25,
  cash: 1196,
  debt: 2596,
  beta: 1.4,
  costDebt: 0.065,
  modelType: 'EPS_PE',
  baseEps: 0.85,  // FY27E consensus (Nov 13 2026). FY26E is $0.41, held down by IPO costs and early ramp. Beta is my estimate; the stock listed in June 2026
  rsRating: 38,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 21, targetMedian: 31.5, targetHigh: 42, numAnalysts: 10, asOf: 'Nov 13, 2026' },  // S&P Global consensus via stockanalysis.com

  // Maker of Jenbacher and Waukesha gas engines; IPO at $27 in June 2026. Q3 2026 (Oct 27, 2026):
  // revenue $1.17B (+57%), adj. EBITDA $245.4M (21% margin), adj. EPS $0.15. Equipment orders
  // $2.2B, backlog $8.0B (+142%). FY26 guide raised: revenue $3.9-4.0B, adj. EBITDA $780-800M.
  // BEAR: material weaknesses in internal controls, a controlling shareholder with stock to
  // sell, and the shares have about halved since the listing.

  prob: [30, 45, 25],
  revGrowth: [
    [0.47, 0.2, 0.08, 0.06, 0.05],
    [0.5, 0.33, 0.18, 0.12, 0.1],
    [0.52, 0.38, 0.25, 0.18, 0.14],
  ],
  fcfMargin: [
    [0.12, 0.08, 0.09, 0.1, 0.1],
    [0.13, 0.1, 0.12, 0.13, 0.14],
    [0.14, 0.12, 0.14, 0.15, 0.16],
  ],
  exitMultiple: [7.8, 11.1, 14.3],
  epsCagr: [6, 14, 19],
  exitPE: [12, 17, 22],
  bullMaOptVal: false,
  desc: [
    'Data center orders are pushed out and new capacity from rivals hits prices. EPS grows ~6% from the FY27E base and the P/E falls to 12x. 5yr target {target} ({cagr} annualized).',
    'The backlog converts and service revenue follows the installed engines. EPS compounds ~14% at 17x. 5yr target {target} ({cagr} annualized).',
    'On-site power becomes standard for data centers. EPS compounds ~19% at 22x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 1400,
    ebitda: 790,
    fy: 'Q3 2026',
    note: 'Net debt from the Q3 balance sheet over the FY26 adj. EBITDA guide, about 1.8x. Interest cost rose to $46.9M in Q3.',
  },
});
