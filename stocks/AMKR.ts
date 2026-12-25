import { defineStock } from './defineStock';

export const AMKR = defineStock({
  ticker: 'AMKR',
  name: 'Amkor Technology',
  sector: 'Semiconductors · Packaging & Test',
  themeColor: '#2563eb',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 30.58,
  fairPriceRange: '$41 - $92',  // stockanalysis.com, Nov 1 2026: median $66.50 (stock was $39.50 then)
  shares0: 247.81,  // stockanalysis, Dec 17 2026
  rev25: 6710,  // FY2025; revGrowth[0] = FY2026
  fcfMargin25: 0.04,  // est.; FY2025 FCF not looked up
  taxRate: 0.17,  // est.
  cash: 2380,  // stockanalysis, Dec 2026
  debt: 2710,  // incl. leases; the release says $2.5B
  beta: 2.41,
  costDebt: 0.055,  // est.
  modelType: 'EPS_PE',  // 2026 capex of ~$2.5B depresses FCF
  baseEps: 2.5,  // FY26E consensus; FY27E $2.78 (+11%, base path the same)
  rsRating: 24,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // Computing is 26% of sales, but total revenue was flat YoY in Q3

  // Q3 2026 (reported Oct 26, 2026): revenue $1.99B, flat YoY. Gross margin 18.3%
  // vs 14.3%, net income $191M, EPS $0.76 vs $0.51, EBITDA $435M. Advanced
  // products $1.63B, mainstream $359M. Communications 37%, Computing 26%.
  // Q4 GUIDE: revenue $1.9-2.0B, EPS $0.65-0.75. 2026 capex ~$2.5B.
  // TTM (stockanalysis): OCF $1.51B, capex $1.67B, FCF -$156M.

  analystConsensus: { rating: 'Buy', targetLow: 41, targetMedian: 66.5, targetHigh: 92, numAnalysts: 11 },  // stockanalysis.com, Nov 1 2026
  epsCagr: [-4, 8, 14],  // Base: consensus in FY27, then new-plant depreciation limits growth
  exitPE: [10, 14, 18],  // ordinary range for a low-margin cyclical
  prob: [30, 50, 20],
  // Base: FY26 $7.53B and FY27 $8.59B consensus
  revGrowth: [
    [0.12, 0.04, -0.08, 0.02, 0.03],
    [0.12, 0.14, 0.08, 0.06, 0.05],
    [0.13, 0.18, 0.12, 0.1, 0.08],
  ],
  // est.
  fcfMargin: [
    [-0.08, -0.08, 0, 0.02, 0.03],
    [-0.08, -0.05, 0.02, 0.05, 0.06],
    [-0.07, -0.03, 0.05, 0.08, 0.09],
  ],
  exitMultiple: [4, 6, 8],
  ebitdaProxy: [0.16, 0.2, 0.23],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'The chip cycle turns while new plants are still filling. Phone demand slips, depreciation climbs, and margins fall back toward the last trough. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Advanced packaging grows steadily and new capacity fills over several years, but its depreciation absorbs part of the gain. Earnings grow at a high single-digit pace. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'AI and computing customers fill the new plants quickly and pay for US capacity. Mix keeps lifting gross margin and the market treats packaging as strategic. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 15,  // est. placeholder: not in the release, not found
    gaapNi: 619.5,  // TTM Sep 2026
    buyback: 32.3,  // nine months 2026
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC figure not found; assumed tiny against ~$620M of GAAP profit, so about 5% estimated. The share count is almost flat. Verify against the 10-K.',
  },
  debtSafety: {
    netDebt: 330,
    ebitda: 1410,  // TTM
    interestCoverage: 9.69,
    altmanZ: 3.19,
    fy: 'TTM Q3 2026',
    note: 'About 0.2x net debt to EBITDA, GREEN. The heavy plant build should push it higher from here.',
  },
});
