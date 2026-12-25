import { defineStock } from './defineStock';

export const ALRM = defineStock({
  ticker: 'ALRM',
  name: 'Alarm.com Holdings, Inc.',
  sector: 'Software · Smart Home & Security',
  themeColor: '#ef7622',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 64.47,
  fairPriceRange: '$61.67 avg',  // 4 analysts, MarketBeat, Dec 16 2026
  analystConsensus: { rating: 'Hold', targetAvg: 61.67, numAnalysts: 4, asOf: 'Dec 16, 2026' },  // MarketBeat, 1 Strong Buy / 2 Hold / 1 Sell, after the latest report.
  shares0: 48.98,         // Sep 30 2026; guided diluted count is ~56.3M because it includes the 2029 convertible
  rev25: 1010,            // est.: TTM Jun 2026 $1.06B (rounded) less H1 2026 plus H1 2025. revGrowth[0] = FY26 (guide $1,101-1,111M)
  fcfMargin25: 0.13,      // est.; 9M 2025 was 13.6%
  taxRate: 0.21,
  cash: 534.7,            // Sep 30 2026
  debt: 491.8,            // 2.25% convertible notes due Jun 2029 ($500M principal)
  beta: 0.76,
  costDebt: 0.0225,
  modelType: 'EPS_PE',
  baseEps: 3.03,          // FY26 adjusted diluted EPS guide $3.02-3.04. FY27 consensus not found
  rsRating: 92,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026), first data review
  // Revenue $279.4M (+9%), SaaS and license $191.2M (+9%), hardware $88.3M.
  // Adj. EBITDA $66.2M (vs $55.5M), adjusted EPS $0.90 (vs $0.71), GAAP $0.66
  // (vs $0.65). 9M FCF $156.3M (vs $102.0M), buybacks $58.5M. Repaid the
  // $500M 2026 converts in January. CellGate acquired (price not disclosed).
  // GUIDE (raised): FY26 revenue $1,101-1,111M, SaaS $756.1-756.3M, adj.
  // EBITDA $227-229M, adjusted EPS $3.02-3.04. No 2027 outlook given.

  epsCagr: [4, 8, 11],    // Base: high-single-digit SaaS growth plus slight margin gains and buybacks
  exitPE: [13, 18, 22],   // ~21x now; 18x suits a steady high-single-digit grower with a mature core

  revGrowth: [
    [0.095, 0.05, 0.04, 0.03, 0.03],
    [0.095, 0.08, 0.07, 0.07, 0.06],
    [0.095, 0.10, 0.10, 0.09, 0.09],
  ],
  fcfMargin: [
    [0.16, 0.15, 0.15, 0.15, 0.15],
    [0.17, 0.17, 0.18, 0.18, 0.19],
    [0.18, 0.19, 0.20, 0.21, 0.22],
  ],
  exitMultiple: [9, 12, 15],
  ebitdaProxy: [0.20, 0.22, 0.24],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.01, 0.015, 0.02],
  prob: [25, 50, 25],

  desc: [
    'Residential security adoption stalls as do-it-yourself cameras improve, and the largest dealers build more of their own software. SaaS growth slows and the multiple falls to that of a mature vendor. 5-yr target: {target}, or {cagr} annualized.',
    'The dealer network keeps subscriptions growing at a high-single-digit pace, helped by commercial, energy and video products. Margins edge up and buybacks help, while the multiple slips a little. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Commercial access control, video analytics and utility programs grow large enough to lift the whole company. Subscription growth returns to double digits and the market rewards it. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 31.5,
    gaapNi: 117.9,          // TTM Jun 2026; sbc is 9M $23.6M annualized (est.); buyback is 9M
    buyback: 58.5,
    epsBasis: 'NON_GAAP',
    fy: 'TTM / 9M 2026',
    overstatementPct: 30,
    overstatementSource: 'estimated',
    note: 'SBC is roughly a quarter of GAAP net income and falling. Buybacks are more than twice SBC and offset part of it.',
  },

  debtSafety: {
    netDebt: -42.9,
    ebitda: 167.7,          // TTM Jun 2026 GAAP EBITDA (stockanalysis)
    fy: 'TTM Q2 2026',
    note: 'Slight net cash after repaying the 2026 convertible notes, GREEN. The remaining notes are low-coupon and due in 2029.',
  },
});
