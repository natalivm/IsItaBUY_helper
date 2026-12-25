import { defineStock } from './defineStock';

export const LMND = defineStock({
  ticker: 'LMND',
  name: 'Lemonade',
  sector: 'Financials · Digital Insurance',
  themeColor: '#ff0083',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 43.35,
  fairPriceRange: '$52.56 avg',  // stockanalysis.com, Dec 20 2026, 11 analysts; low, median and high not found
  shares0: 86,            // 77.9M outstanding (~$3.38B market cap) plus ~10% allowance for stock grants over five years
  rev25: 738,             // FY2025 $737.9M, derived from the quarterly table; revGrowth[0] = FY26 (guide $1,231-1,235M, +67%, inflated by ceding less premium to reinsurers)
  fcfMargin25: -0.10,     // est., after stock comp
  taxRate: 0.21,          // est.; not a cash taxpayer today
  cash: 442,              // stockanalysis, Dec 2026. Total cash + investments ~$1.2B, but that backs claims and ~$350M of regulatory surplus
  debt: 249.6,            // mostly the $231.6M customer-acquisition financing agreement
  beta: 1.95,
  costDebt: 0.10,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 55,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported around the Nov 5, 2026 call)
  // In-force premium $1,550.8M (+34%), customers 3.52M (+23%), revenue $336.1M
  // (+73%), gross profit $118.1M (+48%), gross loss ratio 65%, net loss $43.7M,
  // adjusted EBITDA -$20.4M. Q4 guide: in-force premium $1,632-1,639M, revenue
  // $342-346M, adjusted EBITDA +$5-9M, the first positive quarter. FY26 adjusted
  // EBITDA -$51M to -$47M; SBC $93M. 2027 is guided to be the first full year of
  // positive adjusted EBITDA. FY27 consensus not found.

  // Margins below are AFTER stock comp (~7.5% of revenue in 2026).
  revGrowth: [
    [0.665, 0.20, 0.14, 0.10, 0.08],
    [0.67, 0.30, 0.24, 0.20, 0.16],  // FY26 = guide; FY27 tracks in-force premium
    [0.675, 0.33, 0.29, 0.25, 0.22],
  ],
  fcfMargin: [
    [-0.04, -0.03, -0.02, 0, 0.02],
    [-0.03, 0, 0.03, 0.06, 0.09],
    [-0.02, 0.02, 0.07, 0.11, 0.14],
  ],
  exitMultiple: [9, 15, 18],
  ebitdaProxy: [0.05, 0.11, 0.17],

  desc: [
    'Car insurance expansion raises losses and marketing costs, premium growth fades quickly and profit after stock comp stays thin. The exit multiple is 9x EBITDA. 5-yr target {target} ({cagr} annualized).',
    'Premium growth slows from about 30% to the mid-teens, loss ratios hold and fixed costs spread out, taking EBITDA after stock comp to about 11% of revenue. The exit multiple is 15x. 5-yr target {target} ({cagr} annualized).',
    'Car becomes a second growth engine sold to existing customers at little cost, and automation keeps expenses nearly flat. Growth stays above 20% with margins well above a typical insurer, at 18x EBITDA. 5-yr target {target} ({cagr} annualized).',
  ],

  prob: [30, 45, 25],
  termGrowth: [0.01, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 93,                // FY26 guide
    gaapNi: -144.6,         // TTM to Sep 30 2026
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'The 100% is the placeholder for a GAAP loss. SBC of ~7.5% of revenue is larger than the adjusted EBITDA loss, so the move to adjusted profit in 2027 is not yet a move to real profit.',
  },

  debtSafety: {
    netDebt: -192.4,
    ebitda: -96.3,          // TTM to Sep 30 2026
    fy: 'TTM Q3 2026',
    note: 'Net cash ~$0.19B on cash alone, before the investment portfolio. GREEN by the net-cash rule, but the company still loses money and must keep ~$350M as regulatory surplus.',
  },
});
