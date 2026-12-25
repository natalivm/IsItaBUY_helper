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
  fairPriceRange: '$33.76 avg',  // 21 analysts, MarketBeat, Dec 20 2026; the $24-212 range of Oct predates the Q3 report
  analystConsensus: { rating: 'Hold', targetAvg: 33.76, numAnalysts: 21, asOf: 'Dec 20, 2026' },  // MarketBeat, after the latest report. Before it: $24-212, median $41.5
  shares0: 132.31,        // stockanalysis (Nov 21 2026)
  rev25: 1470,            // FY2025 revenue $1.47B; revGrowth[0] = FY26 (consensus $1.18B, -20%)
  fcfMargin25: 0.112,     // TTM: $135.4M FCF / $1.21B revenue. FY25 alone not found
  taxRate: 0.21,          // est. statutory
  cash: 931.85,           // stockanalysis (Nov 21 2026)
  debt: 614.56,
  beta: 1.45,
  costDebt: 0.03,         // est.
  modelType: 'EPS_PE',
  baseEps: 1.5,           // est. FY26E: nine-month non-GAAP $1.33 + ~$0.17 at the Q4 guide midpoint. The $1.98 consensus (Oct 27) predates that guide, and MarketBeat's $0.34 (Dec 20) is not on this basis
  rsRating: 25,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 27, 2026): revenue $293.3M (-29%), non-GAAP gross margin
  // 45.0%, EPS $0.41 non-GAAP / $0.17 GAAP, FCF -$11.4M. Q4 GUIDE: revenue $225-255M
  // incl. ~$51M safe harbor, non-GAAP gross margin 40-43%, opex $76-80M, sell-through
  // down 10%. Nine-month non-GAAP net income $177.8M, FCF $97.5M, no buybacks.
  // FY27 consensus is paywalled. The forward P/E of 19.1 at ~$19.65 (Nov 21) implies
  // only ~$1.03 for the next twelve months (est.), about a third below FY26E.
  // Street after the print (Dec 20): Hold (21), average target $33.76.

  epsCagr: [-9, 3, 12],   // Base: ~$1.03 in FY27 as implied, then a recovery to ~$1.74 by year five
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
    'US residential solar resets to a smaller market and cheaper rivals take share. Earnings drop sharply and never properly recover, and the multiple stays low. 5yr target {target} ({cagr} annualized).',
    'Earnings fall by about a third next year, then rebuild slowly as the market finds a floor and batteries add content per home. Year-five profit ends only modestly above this year. 5yr target {target} ({cagr} annualized).',
    'High power prices bring homeowners back sooner, and new products widen the market beyond rooftops. Margins recover and earnings clearly pass this year\'s level. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.01, 0.02, 0.025],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.10, 0.18, 0.24],
  bullMaOptVal: false,

  burry: {
    sbc: 181,               // est.: nine-month SBC of $135.6M annualized
    gaapNi: 91,             // TTM (stockanalysis, Nov 21 2026)
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Stock pay is about twice GAAP net income, and there were no buybacks this year to offset it. Adjusted EPS leaves all of this out.',
  },

  debtSafety: {
    netDebt: -317.29,
    ebitda: 84,
    interestCoverage: 3.72,
    altmanZ: 2.85,
    fy: 'TTM Q3 2026',
    note: 'Net cash of about $317M (GREEN). The cushion matters because trailing EBITDA has fallen to a thin level.',
  },
});
