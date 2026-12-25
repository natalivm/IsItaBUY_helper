import { defineStock } from './defineStock';

export const CBRS = defineStock({
  ticker: 'CBRS',
  name: 'Cerebras Systems',
  sector: 'AI Chips & Cloud Inference',
  themeColor: '#f97316',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 131.31,
  fairPriceRange: '$105 - $280',  // stockanalysis.com, Dec 10 2026: median $200, average $200.92
  shares0: 270,  // 243.0M outstanding (stockanalysis, Dec 24 2026) plus ~11% for awards, warrants and funding (est.; diluted count not found)
  rev25: 510,  // FY2025; revGrowth[0] = FY2026
  fcfMargin25: -0.5,  // est.; FY2025 not looked up, TTM FCF -$1.39B
  taxRate: 0.21,  // est.
  cash: 7360,  // stockanalysis; excludes $444M of restricted cash
  debt: 1450,  // $829M working capital loan + $621M leases
  beta: 2.0,  // est.: too little trading history
  costDebt: 0.07,  // est.
  modelType: 'DCF_ADVANCED',  // GAAP loss-making; FY26E EPS of $0.28 is not representative
  rsRating: 23,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',  // AI compute is the whole business; RS below 30 disables the boost

  // Q3 2026 (reported Nov 12, 2026): GAAP revenue $210.8M (+55%), core $230.9M
  // (+70%). Hardware $69M (from $97M), cloud and services $142M (from $39M).
  // GAAP GM 20.0%, core 41.0%. Net loss $161M, core net income $29.8M. RPO
  // $26.1B. Nine months: OCF -$389M, capex $1.05B. Q4 GUIDE (core): revenue
  // $310-330M, GM 47-49%, breakeven. FY26 core revenue $940-960M; the CEO
  // expects revenue to triple in 2027. FY27E consensus $2.98B / EPS $1.87.

  analystConsensus: { rating: 'Strong Buy', targetLow: 105, targetMedian: 200, targetHigh: 280, numAnalysts: 13 },  // stockanalysis.com, Dec 10 2026
  // Base: FY26 in the $940-960M guide, FY27 ~$2.8B vs $2.98B consensus
  revGrowth: [
    [0.85, 1.2, 0.4, 0.1, 0.05],
    [0.87, 1.9, 0.85, 0.4, 0.22],
    [0.88, 2.1, 1.0, 0.55, 0.35],
  ],
  // est.: year 1 covers only the burn after Sep 30 2026
  fcfMargin: [
    [-0.55, -0.7, -0.2, 0.02, 0.06],
    [-0.5, -0.6, -0.12, 0.08, 0.17],
    [-0.5, -0.5, 0, 0.16, 0.23],
  ],
  exitMultiple: [8, 12, 16],
  ebitdaProxy: [0.2, 0.33, 0.4],  // est.; Q3 core GM 41%, Q4 guide 47-49%
  termGrowth: [0.02, 0.03, 0.035],
  prob: [30, 45, 25],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'The largest customer slows or renegotiates, or rival chips close the speed gap. Data centers are built ahead of demand, losses last longer and more capital is needed. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'The contracted backlog converts broadly on schedule and sales multiply over three years. Building data centers consumes much of today\'s cash, and margins settle below those of a pure chip designer. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Fast inference becomes a large market of its own and Cerebras wins several more hyperscale customers. Sites fill quickly and margins approach those of leading AI chip makers. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 696.8,  // est.: nine months $541.7M + $155.1M for Q4
    gaapNi: -639.6,  // TTM
    buyback: 0,  // none found
    epsBasis: 'NON_GAAP',
    fy: '2026E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so 100% is a placeholder. SBC is most of a year\'s sales, probably lifted by listing-related awards (not verified), and explains much of the gap between the GAAP loss and positive core income.',
  },
  debtSafety: {
    netDebt: -5910,
    ebitda: -661.3,  // TTM
    fy: 'TTM Q3 2026',
    note: 'Net cash of ~$5.9B, GREEN on step 1, but it is earmarked for a very large data-center build with free cash flow deeply negative.',
  },
});
