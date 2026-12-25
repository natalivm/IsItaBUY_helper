import { defineStock } from './defineStock';

export const PGNY = defineStock({
  ticker: 'PGNY',
  name: 'Progyny',
  sector: 'Healthcare Services · Fertility & Women\'s Health',
  themeColor: '#9333ea',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 38.34,
  fairPriceRange: '$30 - $40',  // 12 analysts, stockanalysis, Nov 7 2026 (after Q3)
  analystConsensus: { rating: 'Strong Buy', targetLow: 30, targetMedian: 35.5, targetHigh: 40, numAnalysts: 12 },  // stockanalysis.com, same date
  shares0: 74.7,  // outstanding, Q3 release; diluted ~81M
  rev25: 1289,  // FY2025A ~$1.29B; revGrowth[0] = FY26 (guide $1.365-1.385B)
  fcfMargin25: 0.15,  // $191.8M FCF
  taxRate: 0.3,  // est.; reported rate has run ~34%
  cash: 195.6,  // Sep 30 2026, incl. marketable securities
  debt: 27,  // leases (Jun 30 2026); $200M revolver undrawn
  beta: 1.02,
  costDebt: 0.06,
  modelType: 'EPS_PE',
  baseEps: 2.11,  // FY26 adjusted EPS guide midpoint ($2.09-2.13); FY27E consensus $2.38 (+13%). GAAP guide is $1.30-1.35
  rsRating: 95,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Revenue $341.3M (+8.9%), net income $26.3M, EPS $0.32 (adjusted $0.52 vs
  // $0.45), adjusted EBITDA $58.4M (17.1%). TTM OCF $207.2M. GUIDE FY26: revenue
  // $1.365-1.385B, adjusted EBITDA $235-240M, adjusted EPS $2.09-2.13. Selling
  // season: record 1.3M new lives, 85+ clients, near-100% retention; ~8.3M lives
  // for 2027, formal guide in February. FY27E revenue $1.53B (+11.5%).
  // Bought back ~11M shares in 2026, ~$51M left on the program.

  epsCagr: [2, 10, 15],  // Base: +13% in FY27 on the new clients, then high single digits plus buybacks
  exitPE: [10, 16, 20],  // forward P/E has been 11-17x lately; adjusted EPS leaves out heavy stock compensation
  prob: [25, 50, 25],
  revGrowth: [
    [0.06, 0.08, 0.02, 0.02, 0.02],
    [0.067, 0.115, 0.08, 0.07, 0.07],
    [0.07, 0.13, 0.11, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.12, 0.11, 0.1, 0.1, 0.1],
    [0.12, 0.13, 0.13, 0.13, 0.13],
    [0.13, 0.14, 0.14, 0.15, 0.15],
  ],
  exitMultiple: [6, 9, 12],
  ebitdaProxy: [0.15, 0.18, 0.2],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.01, 0.03, 0.04],
  bullMaOptVal: false,

  desc: [
    'Employers trim fertility benefits in a weak job market, a large client leaves as one did before, and insurers bundle rival offers. Members use the benefit less and margins slip. 5-yr target: {target} ({cagr} annualized).',
    'The record selling season lifts covered lives in 2027 and growth then settles in the high single digits. Menopause and pregnancy services add a little revenue per member, and buybacks keep shrinking the share count. 5-yr target: {target} ({cagr} annualized).',
    'Fertility coverage becomes a standard large-employer benefit and Progyny keeps nearly every client. Newer services gain traction and strong cash flow retires a large part of the share count. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 82,  // est.: 9M $61.3M + Q4 ~$21M
    gaapNi: 109,  // FY26 guide midpoint
    buyback: 82.7,  // Q3 2026 only; ~11M shares bought year to date, full-year dollars not found
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 55,
    overstatementSource: 'estimated',
    note: 'SBC is about 75% of GAAP net income, with no scaling because the stock is flat over three years, less 20 points for heavy buybacks. Adjusted EPS of about $2.11 compares with about $1.33 on GAAP.',
  },
  debtSafety: {
    netDebt: -168.6,
    ebitda: 125.6,  // TTM Jun 30 2026, GAAP
    fy: 'TTM Q2 2026',
    note: 'No borrowings and an undrawn revolver. Cash flow has funded large buybacks without new debt.',
  },
});
