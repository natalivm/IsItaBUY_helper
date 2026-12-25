import { defineStock } from './defineStock';

export const BOX = defineStock({
  ticker: 'BOX',
  name: 'Box, Inc.',
  sector: 'Software · Content Management',
  themeColor: '#0061d5',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 46.01,
  fairPriceRange: '$53.14 avg',  // 8 analysts, MarketBeat, Dec 14 2026
  shares0: 137.2,         // stockanalysis (Nov 8 2026 copy); company guides ~146M diluted for Q4
  rev25: 1177,            // FY2026 (Jan 2026) $1.18B; revGrowth[0] = FY27 (guide ~$1.3B, +10%)
  fcfMargin25: 0.30,      // FY26 FCF $350M; Box's own definition also deducts capitalized software and runs lower
  taxRate: 0.21,
  cash: 478.3,            // Oct 31 2026: cash + short-term investments
  debt: 452.8,            // Oct 31 2026 non-current debt, net. Excludes $495M Series A convertible preferred
  beta: 0.64,
  costDebt: 0.04,         // est.
  modelType: 'EPS_PE',
  baseEps: 1.58,          // FY27 non-GAAP guide (Dec 1 2026). FY28 consensus $1.74 (Oct 2026, pre-report), +10%
  rsRating: 95,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 FY27 (reported Dec 1, 2026), first data review
  // Revenue $333.0M (+11%, +12% cc), billings $338.6M (+14%), RPO $1.7B
  // (+15%). Non-GAAP op margin 30.2% (28.6%), GAAP 11.3%. EPS $0.44 non-GAAP
  // (vs $0.31), $0.16 GAAP. 9M FCF $263.5M (vs $215.4M), buybacks $213.9M.
  // GUIDE: Q4 revenue ~$338M (+11%), EPS ~$0.38; FY27 revenue ~$1.3B, op
  // margin ~28.5%, EPS ~$1.58 non-GAAP / ~$0.42 GAAP.
  analystConsensus: { rating: 'Buy', targetAvg: 53.14, numAnalysts: 8, asOf: 'Dec 14, 2026' },  // MarketBeat, 5 Buy / 2 Hold / 1 Sell, after the latest report. Before it: $26-50, median $40

  epsCagr: [5, 10, 14],   // Base: FY28 at consensus growth (+10%), then held by margin gains and buybacks
  exitPE: [14, 20, 25],   // ~29x now; 20x suits a high-single-digit grower whose non-GAAP EPS excludes heavy SBC
  prob: [25, 50, 25],

  revGrowth: [
    [0.10, 0.06, 0.04, 0.04, 0.03],
    [0.10, 0.09, 0.08, 0.07, 0.07],
    [0.10, 0.12, 0.12, 0.11, 0.10],
  ],
  fcfMargin: [
    [0.27, 0.26, 0.26, 0.26, 0.26],
    [0.27, 0.28, 0.29, 0.30, 0.30],
    [0.28, 0.30, 0.31, 0.32, 0.33],
  ],
  exitMultiple: [9, 13, 16],
  ebitdaProxy: [0.28, 0.32, 0.36],

  desc: [
    'The growth pickup fades as larger suites bundle content management and AI into existing seats. Earnings grow mainly through buybacks and the multiple falls back to that of a slow software vendor. 5-yr target: {target}, or {cagr} annualized.',
    'Revenue holds high-single-digit growth as customers move up to AI-enabled plans, and operating margin edges higher. Earnings compound near current consensus growth while the multiple normalizes from an elevated level. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Box becomes the governed content layer for enterprise AI agents, and double-digit growth lasts. Margin expansion and repurchases lift earnings faster than sales, and the market keeps a growth multiple. 5-yr target: {target}, or {cagr} annualized.',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.01, 0.015, 0.02],
  bullMaOptVal: false,

  burry: {
    sbc: 233.7,             // FY26
    gaapNi: 115.4,          // FY26
    buyback: 375.1,         // FY26
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC was about twice GAAP net income in FY26, so the estimate hits its cap. FY27 guidance is ~$1.58 non-GAAP against ~$0.42 GAAP. Buybacks exceed SBC and have been shrinking the share count.',
  },

  debtSafety: {
    netDebt: -25.5,         // Oct 31 2026
    ebitda: 131.8,          // TTM Jul 2026 GAAP EBITDA (stockanalysis)
    fy: 'Q3 FY27',
    note: 'Roughly net cash before the $495M Series A convertible preferred, which ranks ahead of common and is not counted here.',
  },
});
