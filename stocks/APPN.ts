import { defineStock } from './defineStock';

export const APPN = defineStock({
  ticker: 'APPN',
  name: 'Appian Corporation',
  sector: 'Software · Process Automation',
  themeColor: '#2322f0',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 56.74,
  fairPriceRange: '$50.60 avg',  // 6 analysts, MarketBeat, Dec 22 2026
  analystConsensus: { rating: 'Hold', targetAvg: 50.6, numAnalysts: 6, asOf: 'Dec 22, 2026' },  // MarketBeat, 2 Buy / 3 Hold / 1 Sell, after the latest report.
  shares0: 73.4,          // company guide for Q4 2026 weighted shares; 71.6M outstanding (Oct 2026)
  rev25: 727,             // FY25, derived: TTM Jun 2026 $795.3M - H1 2026 $405.5M + H1 2025 $337.1M; revGrowth[0] = FY26
  fcfMargin25: 0.08,      // est.; 9M 2025 OCF less capex was ~11% of revenue
  taxRate: 0.21,          // est.
  cash: 88.9,             // Sep 30 2026: cash + short-term investments
  debt: 199.5,            // Sep 30 2026
  beta: 0.92,
  costDebt: 0.07,         // est. from $11.3M of interest in nine months
  modelType: 'DCF_ADVANCED',
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026), first data review
  // Revenue $234.6M (+25%), cloud subscriptions $136.4M (+20%), cloud net ARR
  // expansion 120%. Adj. EBITDA $43.4M (vs $32.2M), EPS $0.51 non-GAAP / $0.17
  // GAAP. But Q3 operating cash flow was -$15.4M, and 9M OCF fell to $45.5M
  // from $61.7M; $83M of buybacks took cash from $187M to $89M.
  // GUIDE: Q4 revenue $233-237M (+15-17%), adj. EBITDA $30-33M; FY26 revenue
  // $873-877M, cloud $536-538M (+23%), adj. EBITDA $116-119M, EPS $1.20-1.24.
  // FY27 consensus not found: growth from FY27 on is our own estimate.

  revGrowth: [
    [0.205, 0.09, 0.07, 0.06, 0.05],
    [0.205, 0.14, 0.13, 0.12, 0.11],  // FY26 = guide; Q4 guide already slows to mid-teens
    [0.205, 0.18, 0.17, 0.16, 0.15],
  ],
  fcfMargin: [
    [0.06, 0.07, 0.08, 0.09, 0.10],
    [0.06, 0.10, 0.13, 0.16, 0.18],   // 9M 2026 OCF less capex was ~6% of revenue
    [0.06, 0.13, 0.17, 0.21, 0.24],
  ],
  exitMultiple: [12, 17, 22],
  ebitdaProxy: [0.15, 0.22, 0.27],    // FY26 adj. EBITDA guide ~13%
  prob: [25, 50, 25],

  desc: [
    'Growth slows once unusually strong on-premises license sales normalize, and general AI agents erode the case for a separate automation platform. Cash conversion stays weak and the multiple shrinks. 5-yr target: {target}, or {cagr} annualized.',
    'Cloud subscriptions keep growing in the teens on government and regulated-industry demand, and sales efficiency lifts margins. Cash flow gradually catches up with adjusted earnings. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Appian becomes the trusted layer for running AI inside audited business processes, keeping net expansion high. Growth lasts and margins approach those of mature software peers. 5-yr target: {target}, or {cagr} annualized.',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,

  burry: {
    sbc: 46.7,              // est.: 9M 2026 $35.0M annualized
    gaapNi: -1,             // 9M 2026 actual, not a full year
    buyback: 83,            // 9M 2026
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Slight GAAP loss over nine months, so the ratio breaks down and is set to its cap. SBC itself is light for software, near 5% of revenue, and buybacks exceed it.',
  },

  debtSafety: {
    netDebt: 110.6,         // Sep 30 2026
    ebitda: 117.5,          // FY26 adjusted EBITDA guide midpoint (excludes SBC)
    fy: 'FY26E',
    note: 'Net debt is about 0.9x guided adjusted EBITDA, GREEN. That basis excludes SBC, and cash fell by about half in 2026 on buybacks and weaker cash flow.',
  },
});
