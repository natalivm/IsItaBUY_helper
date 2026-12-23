import { defineStock } from './defineStock';

export const MPWR = defineStock({
  ticker: 'MPWR',
  name: 'Monolithic Power Systems',
  sector: 'Semiconductors · Power Management',
  themeColor: '#e2231a',
  updatedOn: '12/23',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-21',
  currentPrice: 1418.26,
  fairPriceRange: '$1,500 - $2,163',  // 17 analysts, median ~$1,831, consensus Strong Buy (Dec 2026)
  shares0: 49.2,          // Q3 2026 diluted weighted-average
  rev25: 2790,            // FY2025A ~$2.79B (approximate); revGrowth[0] = FY26 (~+57%: Q3 $1.20B, Q4 guide $1.315-1.385B)
  fcfMargin25: 0.25,
  taxRate: 0.14,
  cash: 1091,             // Sep 30 2026 cash & investments, after a $453M Q3 buyback
  debt: 0,
  beta: 1.3,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 29.12,         // FY2026E non-GAAP EPS consensus (Dec 2026). FY27E estimates range ~$31-46 (KeyCorp $34.92). Q3 actual $8.19.
  rsRating: 84,           // ESTIMATED 12/21/2026 from IBD-style weighted 12-month performance — replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',   // power delivery for AI accelerators drives the enterprise-data segment

  // Q3 2026 (reported Oct 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1,202.4M (+63%). Non-GAAP EPS $8.19, GAAP $5.51 (GAAP NI
  // $271.1M). OCF $289.9M; capex running ~$75-80M a quarter. Bought back
  // $453.4M of stock in the quarter. SBC stepped up: $48.5M Q1, $53.5M Q2,
  // $106.3M Q3, Q4 guided $121-125M. Q4 guide: revenue $1.315-1.385B, GM
  // 55.5-56.1%. No debt. ~53× FY26E, ~44× a mid-range FY27E.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [10, 22, 30],  // Base: AI power content keeps compounding, broad-based segments recover
  exitPE: [22, 30, 38],
  prob: [25, 50, 25],

  revGrowth: [
    [0.55, 0.05, 0.06, 0.08, 0.08],   // Bear: FY26 lands, then AI accelerator power sockets get second-sourced and pricing tightens
    [0.57, 0.22, 0.18, 0.16, 0.14],   // Base: share in AI power delivery holds, auto/industrial/storage recover
    [0.57, 0.30, 0.25, 0.20, 0.18],   // Bull: vertical power and new segments (auto, storage, memory power) all scale together
  ],
  fcfMargin: [
    [0.22, 0.22, 0.23, 0.24, 0.24],
    [0.25, 0.28, 0.29, 0.30, 0.30],
    [0.26, 0.30, 0.32, 0.33, 0.33],
  ],
  exitMultiple: [18, 26, 34],

  desc: [
    'FY26 is the peak of the first AI power wave: hyperscalers second-source accelerator power, pricing tightens, and the stock compensation step-up keeps diluting. ' +
      'EPS compounds at ~10% from the FY26 base and the multiple compresses to 22×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'MPS holds its share in AI power delivery through the next accelerator generations while auto, industrial and storage power recover. Margins stay mid-50s gross. ' +
      'EPS compounds at ~22% and the multiple compresses from ~53× to 30×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Vertical power delivery becomes the standard for AI racks and MPS\'s module business wins most of it, while new segments add a second leg. ' +
      'EPS compounds at ~30% and the market keeps paying 38× for a scarce compounder. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  thesis: [
    'Bear mechanics: power for AI accelerators is a few large customers and a socket competitors can qualify into. ' +
      'At ~53× this year\'s earnings with SBC more than doubling this year, a lost socket or a pause in accelerator builds takes the multiple down hard from {spot}.',
    'MPS has the best record in analog of turning design wins into share and margin, no debt, and a growing buyback. ' +
      'The base case needs EPS to more than double in five years just to beat the market at today\'s multiple; that is plausible for this company, and it is the whole case at {spot}.',
    'If MPS becomes the default for rack-level power across AI, auto and storage, it compounds like a platform rather than a component supplier, and the multiple never compresses as far as the base assumes. ' +
      'That is the case for owning it at {spot} rather than waiting for a cheaper entry.',
  ],

  termGrowth: [0.025, 0.03, 0.035],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.32, 0.37, 0.40],
  bullMaOptVal: false,

  burry: {
    sbc: 331,               // FY26: Q1 $48.5M + Q2 $53.5M + Q3 $106.3M + Q4 guide ~$123M
    gaapNi: 950,            // est. FY26: Q3 GAAP NI $271.1M
    buyback: 453,           // Q3 2026 alone — full-year figure not gathered
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 85,
    overstatementSource: 'estimated',
    note: 'Naive SBC/NI ~35% × ~2.5 MTM amplifier for a ~2.4× three-year return, less a small buyback offset. SBC doubled in H2 2026. Estimated, not published. Tragic.',
  },

  debtSafety: {
    netDebt: -1091,         // Sep 30 2026: no debt
    ebitda: 1500,           // est. FY26: non-GAAP operating income + D&A
    fy: 'FY26E',
    note: 'No debt, ~$1.1B cash — GREEN at step 1.',
  },

  analystConsensus: { rating: 'Strong Buy', targetLow: 1500, targetMedian: 1831, targetHigh: 2163, numAnalysts: 17 },  // Dec 2026
});
