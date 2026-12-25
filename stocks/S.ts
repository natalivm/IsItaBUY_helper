import { defineStock } from './defineStock';

export const S = defineStock({
  ticker: 'S',
  name: 'SentinelOne',
  sector: 'Software · Cybersecurity',
  themeColor: '#6b0aea',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 34.57,
  fairPriceRange: '$28.81 avg',  // MarketBeat consensus, Dec 14 2026; Canaccord has since set $37
  analystConsensus: { rating: 'Buy', targetLow: 17.5, targetMedian: 25.5, targetHigh: 31, numAnalysts: 34, asOf: 'Oct 23, 2026' },  // before the latest report. After it: average $28.81 (MarketBeat, Dec 14), rating not found
  shares0: 395,  // 376.5M non-GAAP diluted (Q3 FY27) + ~5% dilution allowance; basic 345.8M
  rev25: 1000,  // FY26 (Jan 2026, $1.00B rounded); revGrowth[0] = FY27, guided $1.209B
  fcfMargin25: 0.06,  // est.; TTM FCF $69M
  taxRate: 0.17,  // company non-GAAP rate
  cash: 1955,  // cash $1,266M + short and long-term investments $689M, Oct 31 2026
  debt: 1408,  // 0% convertible notes due 2031
  beta: 1.2,  // est.; the published 5Y beta of 0.55 is implausibly low for this stock
  costDebt: 0.05,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // AI features sell the product; no AI revenue figure in the release

  // Q3 FY27 (reported Dec 3, 2026): revenue $314.7M (+22%), ARR $1,276M (+21%), non-GAAP
  // EPS $0.11 vs $0.07, GAAP loss $40.8M. Nine-month FCF $45M, SBC $238M, buybacks $150M.
  // GUIDE: Q4 revenue $326M, op income $46M (14%); FY27 revenue $1.209B, op income $132M,
  // EPS $0.34. FY28 consensus: not found (paywalled).

  prob: [25, 50, 25],
  revGrowth: [
    [0.205, 0.13, 0.11, 0.09, 0.08],
    [0.209, 0.19, 0.17, 0.15, 0.13],
    [0.21, 0.23, 0.22, 0.2, 0.18],
  ],
  fcfMargin: [
    [0.05, 0.07, 0.09, 0.11, 0.12],
    [0.06, 0.1, 0.14, 0.18, 0.21],
    [0.06, 0.13, 0.19, 0.24, 0.28],
  ],
  exitMultiple: [12, 19, 25],
  ebitdaProxy: [0.15, 0.25, 0.32],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Larger platforms bundle endpoint protection and squeeze smaller vendors on price. Growth fades to single digits and margins stall well below peers. 5-yr target: {target} ({cagr} annualized).',
    'Growth eases from about twenty percent to the low teens while operating leverage finally shows. Margins reach a normal level for a second-tier security vendor. 5-yr target: {target} ({cagr} annualized).',
    'Data and AI security products grow alongside endpoint and new ARR keeps setting records. Growth holds near twenty percent and margins approach the leaders. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 318,
    gaapNi: -321,
    buyback: 150,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Oct 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized (est.); buyback is nine months. GAAP loss, and free cash flow is a small fraction of SBC. Tragic placeholder.',
  },
  debtSafety: {
    netDebt: -547,
    ebitda: -206,
    fy: 'TTM Oct 2026',
    note: 'Net cash of about $0.55B after the $1.4B convertible. GAAP EBITDA is negative because of SBC. Step 1 GREEN.',
  },
});
