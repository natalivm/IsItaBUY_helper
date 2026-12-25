import { defineStock } from './defineStock';

export const VCEL = defineStock({
  ticker: 'VCEL',
  name: 'Vericel',
  sector: 'Biotech · Cell Therapy & Sports Medicine',
  themeColor: '#16a34a',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 63.19,
  fairPriceRange: '$55 - $72',  // 8 analysts, stockanalysis, Oct 2 2026 (before Q3)
  analystConsensus: { rating: 'Strong Buy', targetLow: 55, targetMedian: 59, targetHigh: 72, numAnalysts: 8 },  // stockanalysis.com, same date
  shares0: 54,  // Q3 diluted 53.0M + small est. allowance
  rev25: 276.26,  // FY2025A; revGrowth[0] = FY26 (guide $344-346M)
  fcfMargin25: 0.18,  // proxy: TTM FCF $57.9M on $324.2M
  taxRate: 0.23,
  cash: 235.6,  // Sep 30 2026, incl. ST and LT investments
  debt: 91.15,  // operating and finance leases only; no borrowings
  beta: 1.06,
  costDebt: 0.06,
  modelType: 'DCF_ADVANCED',
  rsRating: 95,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026)
  // Revenue $85.4M (+26%): MACI $67.4M (+21%), Burn Care $18.0M (+52%, incl.
  // $3.0M BARDA). Gross margin 73%. Net income $14.2M, EPS $0.27, adjusted
  // EBITDA $25.2M (30%). Nine-month FCF $45.1M. GUIDE RAISED: revenue
  // $344-346M (from $330-340M), adjusted EBITDA margin 28%. FY27 consensus not
  // found. GAAP EPS (~$0.55) understates a business whose cash flow is about
  // twice net income, so this is a DCF. Year-1 FCF counts Q4 2026 only,
  // because nine-month cash flow is already in the cash balance.

  prob: [25, 50, 25],
  revGrowth: [
    [0.247, 0.12, 0.09, 0.07, 0.06],
    [0.25, 0.18, 0.16, 0.15, 0.13],  // MACI Arthro keeps adding surgeons; burn care steadies
    [0.252, 0.23, 0.21, 0.19, 0.17],  // ankle indication and U.K. launch add on top
  ],
  fcfMargin: [
    [0.04, 0.17, 0.18, 0.19, 0.2],
    [0.05, 0.21, 0.23, 0.25, 0.27],
    [0.05, 0.23, 0.27, 0.3, 0.32],
  ],
  exitMultiple: [12, 18, 21],
  ebitdaProxy: [0.27, 0.36, 0.41],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,

  desc: [
    'MACI Arthro lifts surgeon numbers but not volume per surgeon, and burn revenue proves lumpy. Cheaper cartilage options and payer reviews slow growth to single digits. 5-yr target: {target} ({cagr} annualized).',
    'MACI stays the standard for larger knee cartilage defects and the arthroscopic version widens its use. Growth fades from the mid-twenties to the low teens while plant leverage carries margins higher. 5-yr target: {target} ({cagr} annualized).',
    'Arthroscopic use opens smaller defects, the ankle indication succeeds and the U.K. launch adds a second market. High fixed costs mean added volume falls through to profit. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 36,  // est.: 9M $28.2M + Q4 ~$7.8M
    gaapNi: 30,  // est. FY26: 9M $10.1M + ~$20M seasonally strong Q4
    buyback: 8.8,  // Q3 2026 only
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is larger than GAAP net income, so the ratio is at the cap. It is about 10% of revenue and explains most of the gap between adjusted EBITDA and reported profit.',
  },
  debtSafety: {
    netDebt: -144.5,  // leases less cash and investments
    ebitda: 40.6,  // TTM Sep 30 2026, GAAP
    fy: 'TTM Q3 2026',
    note: 'No borrowings, only leases on the new plant and offices. The company has started buying back shares.',
  },
});
