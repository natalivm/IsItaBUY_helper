import { defineStock } from './defineStock';

export const FROG = defineStock({
  ticker: 'FROG',
  name: 'JFrog Ltd.',
  sector: 'Software · DevOps & Security',
  themeColor: '#40be46',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 117.46,
  fairPriceRange: '$115.85 avg',  // 21 analysts, MarketBeat, Dec 9 2026
  analystConsensus: { rating: 'Buy', targetAvg: 115.85, numAnalysts: 21, asOf: 'Dec 9, 2026' },  // MarketBeat, 19 Buy / 2 Hold, after the latest report.
  shares0: 131,           // company guide for Q4 2026 diluted shares; 123.3M outstanding (Oct 2026)
  rev25: 532,             // est.: FY2025 total not found; consistent with TTM Jun 2026 $600.0M. revGrowth[0] = FY26 guide ($680-682M)
  fcfMargin25: 0.25,      // est., not found
  taxRate: 0.21,          // est.
  cash: 880.9,            // Sep 30 2026: cash + short-term investments
  debt: 0,                // no debt line in the Q3 2026 release
  beta: 1.24,
  costDebt: 0.05,
  modelType: 'DCF_ADVANCED',
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026), first data review
  // Revenue $179.2M (+31%), cloud $101.5M (+60%, 57% of total). Non-GAAP op
  // margin 22.7%, EPS $0.32 non-GAAP / $0.05 GAAP. FCF $66.5M; 9M FCF $157.5M
  // (vs $92.4M), 9M SBC $121.0M, 9M GAAP net loss $5.9M.
  // GUIDE: Q4 revenue $183-185M, EPS $0.28-0.30; FY26 revenue $680-682M,
  // non-GAAP op income $142.5-144.5M, EPS $1.14-1.16.
  // FY27 consensus not found: growth from FY27 on is our own estimate.

  revGrowth: [
    [0.28, 0.16, 0.13, 0.11, 0.09],
    [0.28, 0.22, 0.19, 0.17, 0.15],   // FY26 = guide, then a steady fade from the current ~30%
    [0.28, 0.27, 0.25, 0.22, 0.20],
  ],
  fcfMargin: [
    [0.29, 0.26, 0.26, 0.26, 0.26],
    [0.30, 0.30, 0.31, 0.32, 0.33],   // 9M 2026 FCF margin was ~32%
    [0.31, 0.32, 0.34, 0.36, 0.37],
  ],
  exitMultiple: [15, 22, 28],
  ebitdaProxy: [0.26, 0.33, 0.38],    // non-GAAP basis; FY26 op margin guide ~21%
  prob: [25, 50, 25],

  desc: [
    'Cloud usage growth cools as customers optimize spending, and bundled registries and security tools from larger platforms cap pricing. Margins stall and the multiple resets toward ordinary software. 5-yr target: {target}, or {cagr} annualized.',
    'Cloud stays the main driver while total growth fades steadily from its current pace. Security attach and larger contracts widen cash margins, but the exit multiple is well below what the market pays now. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Machine-written code multiplies the number of software packages to store, scan and govern, so usage growth lasts. JFrog becomes the default system of record with best-in-class margins and a premium multiple. 5-yr target: {target}, or {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bullMaOptVal: false,

  burry: {
    sbc: 161,               // est.: 9M 2026 $121.0M annualized
    gaapNi: -44.1,          // TTM Jun 2026; 9M 2026 was -$5.9M
    buyback: 2,             // 9M 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM / 9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the ratio breaks down and is set to its cap. SBC runs near a quarter of revenue and buybacks are negligible. Q3 alone was GAAP profitable.',
  },

  debtSafety: {
    netDebt: -880.9,        // Sep 30 2026
    ebitda: -40.6,          // TTM Jun 2026 GAAP EBITDA (SBC-driven loss); FCF is positive
    fy: 'TTM Q2 2026',
    note: 'Net cash of about $0.9B with no debt line in the Q3 release. GREEN. GAAP EBITDA is negative only because of heavy SBC; free cash flow is strongly positive.',
  },
});
