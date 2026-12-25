import { defineStock } from './defineStock';

export const HAE = defineStock({
  ticker: 'HAE',
  name: 'Haemonetics',
  sector: 'Medical Devices · Plasma & Blood Management',
  themeColor: '#b91c1c',
  updatedOn: '12/24',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 134.65,
  fairPriceRange: '$138.40 avg',  // 10 analysts, MarketBeat, Dec 23 2026
  analystConsensus: { rating: 'Buy', targetAvg: 138.4, numAnalysts: 10, asOf: 'Dec 23, 2026' },  // MarketBeat, 10 Buy, after the latest report. Before it: $86-142, median $127.50
  shares0: 45.5,  // Oct 2026; diluted 46.5M
  rev25: 1334,  // FY26A (Mar 28 2026), ~$1.33B; revGrowth[0] = FY27 (guide +8-11%)
  fcfMargin25: 0.195,  // $260M FCF
  taxRate: 0.25,
  cash: 260.7,  // Sep 26 2026
  debt: 1123.7,  // Sep 26 2026: $1,114.1M LT + $9.6M ST
  beta: 0.8,  // est.: published 0.61
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 5.43,  // est. FY27 adjusted: FY26 $4.96 grown ~9.5%, as guided in line with revenue. Consensus was $5.31 before the raise
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q2 FY27 (reported Nov 5, 2026; quarter ended Sep 26)
  // Revenue $357.8M (+9.3%, +10.0% organic): plasma $162.6M (+16.5%),
  // interventional $60.5M (+2.4%), blood management $92.4M (+7.0%). Adjusted
  // EPS $1.35 (+6.3%), GAAP $1.00. Adjusted operating margin 26.3% (-40 bps).
  // First-half FCF $142.9M. GUIDE: reported revenue +8-11% (from 5-8%), organic
  // +6-9%, but margin expansion cut to 0-50 bps (from 50-100). EPS growth in
  // line with revenue. FY28 consensus not found.

  epsCagr: [3, 9, 13],  // Base: ~6% sales growth, slow margin gains and buybacks
  exitPE: [13, 19, 23],  // forward P/E has ranged from ~10x to ~25x at recent year-ends
  prob: [25, 50, 25],
  revGrowth: [
    [0.08, 0.02, 0.02, 0.02, 0.02],
    [0.095, 0.06, 0.06, 0.06, 0.055],
    [0.105, 0.09, 0.09, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.17, 0.16, 0.16, 0.16, 0.16],
    [0.19, 0.19, 0.2, 0.2, 0.21],
    [0.2, 0.21, 0.22, 0.23, 0.23],
  ],
  exitMultiple: [8, 12, 15],
  ebitdaProxy: [0.26, 0.3, 0.33],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Plasma collection enters another inventory correction, or new therapies cut immunoglobulin demand. Interventional products keep losing share in vascular closure, and margin gains stall. 5-yr target: {target} ({cagr} annualized).',
    'Plasma volumes keep growing with the wider CSL relationship, and hospital blood tests add steady growth. Interventional products only hold their ground, so earnings rise a little faster than sales. 5-yr target: {target} ({cagr} annualized).',
    'Plasma share gains continue as more collectors switch systems, and vascular closure returns to growth with new products. Strong cash flow pays down debt and buys back stock. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 39,  // est.: first half $19.5M x 2
    gaapNi: 177,  // FY27E consensus
    buyback: 0,  // none in the first half; $75M in the first half of FY26
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is about 22% of GAAP net income, scaled 1.5x for a stock up about 60% in three years. No buyback this year to offset it.',
  },
  debtSafety: {
    netDebt: 863,
    ebitda: 359,  // TTM Jun 2026, GAAP
    capexToOcf: 0.11,  // TTM: $36.9M / $328.2M
    interestCoverage: 9.3,
    altmanZ: 2.58,
    fy: 'TTM Q1 FY27',
    note: 'About 2.4x GAAP EBITDA. Interest cover and capex pass comfortably, but the Altman Z sits just under the cutoff, which makes it RED on a strict reading. Free cash flow is paying debt down.',
  },
});
