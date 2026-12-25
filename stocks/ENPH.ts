import { defineStock } from './defineStock';

export const ENPH = defineStock({
  ticker: 'ENPH',
  name: 'Enphase Energy',
  sector: 'Solar · Microinverters & Batteries',
  themeColor: '#f37321',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 21.76,
  fairPriceRange: '$24 - $212',  // stockanalysis.com, 29 analysts, read Oct 27 2026 (before the Q3 report); the high looks like an outlier
  analystConsensus: { rating: 'Buy', targetLow: 24, targetMedian: 41.5, targetHigh: 212, numAnalysts: 29 },  // stockanalysis.com (Oct 27 2026, pre-Q3)
  shares0: 132.31,        // stockanalysis (Nov 21 2026)
  rev25: 1470,            // FY2025 revenue $1.47B; revGrowth[0] = FY26 (consensus $1.18B, -20%)
  fcfMargin25: 0.112,     // TTM: $135.4M FCF / $1.21B revenue. FY25 alone not found
  taxRate: 0.21,          // est. statutory
  cash: 931.85,           // stockanalysis (Nov 21 2026)
  debt: 614.56,
  beta: 1.45,
  costDebt: 0.03,         // est.
  modelType: 'EPS_PE',
  baseEps: 1.98,          // FY26E adjusted EPS (range $1.63-2.42), read Oct 27 before Q3 missed: probably a little high now
  rsRating: 25,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 27, 2026): press headlines say revenue fell 29% YoY and
  // met guidance, and EPS missed estimates. The release could not be opened, so Q4
  // guidance is NOT recorded here. TTM (stockanalysis, Nov 21 2026): revenue $1.21B,
  // GAAP net income $90.8M, EPS $0.68, EBITDA $84M, FCF $135M.
  // FY27 consensus is paywalled. The page's forward P/E of 19.1 at ~$19.65 implies
  // only ~$1.03 for the next twelve months (est.), roughly half of FY26E.

  epsCagr: [-14, -3, 6],  // Base: ~$1.03 in FY27 as implied, then a recovery to ~$1.70 by year five, still below FY26E
  exitPE: [12, 17, 20],   // 17x for a cyclical hardware maker in recovery
  prob: [30, 50, 20],

  revGrowth: [
    [-0.21, -0.18, -0.05, 0.02, 0.03],
    [-0.20, -0.10, 0.08, 0.08, 0.07],
    [-0.18, 0.02, 0.14, 0.13, 0.11],
  ],
  fcfMargin: [
    [0.10, 0.05, 0.05, 0.06, 0.07],
    [0.11, 0.09, 0.11, 0.13, 0.14],
    [0.12, 0.13, 0.16, 0.18, 0.19],
  ],
  exitMultiple: [7, 11, 14],
  desc: [
    'US residential solar resets to a smaller market and cheaper rivals take share. Earnings halve and never properly recover, and the multiple stays low. 5yr target {target} ({cagr} annualized).',
    'Earnings fall by about half next year, then rebuild slowly as the market finds a floor and batteries add content per home. Year-five profit is still below this year\'s estimate. 5yr target {target} ({cagr} annualized).',
    'High power prices bring homeowners back sooner, and new products widen the market beyond rooftops. Margins recover and earnings pass this year\'s level. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.01, 0.02, 0.025],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.10, 0.18, 0.24],
  bullMaOptVal: false,

  // burry block omitted: SBC and buyback figures were not found (cash-flow page not read), so no estimate is shown.

  debtSafety: {
    netDebt: -317.29,
    ebitda: 84,
    interestCoverage: 3.72,
    altmanZ: 2.85,
    fy: 'TTM Q3 2026',
    note: 'Net cash of about $317M (GREEN). The cushion matters because trailing EBITDA has fallen to a thin level.',
  },
});
