import { defineStock } from './defineStock';

export const BE = defineStock({
  ticker: 'BE',
  name: 'Bloom Energy',
  sector: 'Clean Energy · Fuel Cells & On-Site Power',
  themeColor: '#22c55e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 212.42,
  fairPriceRange: '$102 - $380',  // stockanalysis.com, 29 analysts, page updated Dec 3 2026
  analystConsensus: { rating: 'Buy', targetLow: 102, targetMedian: 290.5, targetHigh: 380, numAnalysts: 29 },  // stockanalysis.com (Dec 3 2026)
  shares0: 295.66,        // stockanalysis (Dec 21 2026), basic. Diluted count incl. converts not found
  rev25: 2020,            // FY2025 revenue $2.02B; revGrowth[0] = FY26 (consensus $4.53B, +124%)
  fcfMargin25: 0.114,     // TTM: $436.7M FCF / $3.83B revenue. FY25 alone not found
  taxRate: 0.21,          // est. statutory
  cash: 2490,             // stockanalysis (Dec 21 2026)
  debt: 2790,
  beta: 3.61,
  costDebt: 0.05,         // est.
  modelType: 'EPS_PE',
  baseEps: 3.27,          // FY26E adjusted EPS, 25 analysts, range $2.98-3.57 (FY25A $0.76)
  rsRating: 90,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',    // the Q3 release was not read, so AI demand in reported results is unverified here; RS already gives the same boost

  // Q3 2026: the release headline is "record third quarter, raises full-year 2026
  // guidance"; the release itself could not be opened, so the quarter's figures and
  // the new guide are NOT recorded here. TTM (stockanalysis, Dec 21 2026): revenue
  // $3.83B, net income $518M, EPS $1.72, EBITDA $603M, OCF $691M, capex $254M.
  // FY27 consensus is paywalled. The page's forward P/E of 43.65 at ~$212.9 implies
  // ~$4.88 for the next twelve months (est., about +49% on FY26E).

  epsCagr: [12, 28, 38],  // Base: ~+49% in FY27 as implied, then 35/25/20/15% compounds to ~28%
  exitPE: [16, 26, 32],   // 26x for a mid-teens-growth equipment maker; today is ~44x forward
  prob: [30, 45, 25],

  revGrowth: [
    [1.20, 0.25, 0.08, 0.00, 0.04],
    [1.24, 0.40, 0.28, 0.20, 0.14],
    [1.27, 0.55, 0.40, 0.28, 0.20],
  ],
  fcfMargin: [
    [0.10, 0.08, 0.07, 0.08, 0.09],
    [0.11, 0.12, 0.13, 0.14, 0.15],
    [0.12, 0.14, 0.16, 0.18, 0.19],
  ],
  exitMultiple: [10, 17, 22],
  desc: [
    'The order surge proves to be a one-time catch-up while customers wait for turbines and grid connections. Growth stalls after 2027 and the multiple falls to that of an ordinary equipment maker. 5yr target {target} ({cagr} annualized).',
    'Earnings follow the implied 2027 estimate and then slow each year as the revenue base gets large. The business keeps growing well, but the multiple gives back much of the gain. 5yr target {target} ({cagr} annualized).',
    'On-site fuel cells become a standard way to power large loads and capacity expansions stay full. Scale lifts margins and the premium multiple partly holds. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.14, 0.22, 0.27],
  bullMaOptVal: false,

  // burry block omitted: SBC and buyback figures were not found (cash-flow page not read), so no estimate is shown.

  debtSafety: {
    netDebt: 300,
    ebitda: 603,
    interestCoverage: 15.39,
    altmanZ: 7.5,
    fy: 'TTM Q3 2026',
    note: 'Net debt is about half of trailing EBITDA (GREEN), and cash nearly covers all borrowings.',
  },
});
