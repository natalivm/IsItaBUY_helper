import { defineStock } from './defineStock';

export const OUST = defineStock({
  ticker: 'OUST',
  name: 'Ouster',
  sector: 'Lidar & Machine Vision Sensors',
  themeColor: '#0d9488',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 28.91,
  fairPriceRange: '$58 average',  // Defense World headline, Dec 7 2026; range not found (the cached forecast page dates from Apr 2025)
  shares0: 80,  // 73.0M outstanding (stockanalysis, Nov 2026; +20% YoY) plus ~10% for awards and dilution (est.)
  rev25: 224.7,  // TTM to Sep 30 2026, NOT FY2025 (full-year figure not found). revGrowth[0] = the next twelve months
  fcfMargin25: -0.43,  // TTM FCF -$97.5M
  taxRate: 0.21,  // est.
  cash: 421,  // Sep 30 2026, incl. restricted cash and investments
  debt: 15.4,  // leases; no borrowings
  beta: 2.2,  // est. cap: published 5Y beta is 3.49
  costDebt: 0.07,  // est.
  modelType: 'DCF_ADVANCED',  // loss-making
  rsRating: 80,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // robotics and industrial automation demand; no AI split reported

  // Q3 2026 (reported Nov 3, 2026): revenue $59.3M (+50%, partly the Stereolabs
  // acquisition). GAAP GM 43% (49% in Q2), non-GAAP 47% (53%). Net loss $14.2M,
  // adjusted EBITDA -$3.4M. More than 27,000 sensors shipped, lidar ~27% of them.
  // Q4 GUIDE: revenue $61-64M. Current consensus estimates not found.

  // Base: ~31% a year first, below the 50% of Q3, which includes acquired Stereolabs sales
  revGrowth: [
    [0.18, 0.14, 0.1, 0.08, 0.06],
    [0.31, 0.29, 0.26, 0.22, 0.18],
    [0.4, 0.38, 0.33, 0.28, 0.22],
  ],
  // est.
  fcfMargin: [
    [-0.2, -0.12, -0.05, 0, 0.03],
    [-0.15, -0.03, 0.05, 0.11, 0.15],
    [-0.1, 0.03, 0.12, 0.18, 0.21],
  ],
  exitMultiple: [9, 16, 20],
  ebitdaProxy: [0.07, 0.2, 0.26],  // Q3 adjusted EBITDA was -6% of revenue
  termGrowth: [0.02, 0.03, 0.035],
  prob: [30, 45, 25],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'Cheaper Chinese sensors and camera-only systems hold down prices. Growth slows to the teens, margins stay thin, and shareholders fund more years of losses. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Robotics, warehouses and smart infrastructure keep adopting lidar and growth fades gradually from the current pace. The company reaches positive cash flow within a few years. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Lidar plus cameras becomes standard equipment for robots and autonomous machines, and Western buyers avoid Chinese suppliers. Scale brings strong margins. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 41.9,  // est.: nine months $30.4M + $11.5M for Q4
    gaapNi: -45.8,  // TTM
    buyback: 0,  // none found
    epsBasis: 'NON_GAAP',
    fy: '2026E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so 100% is a placeholder. SBC runs near a fifth of sales and nearly equals the whole GAAP loss; the share count grew ~20% in a year.',
  },
  debtSafety: {
    netDebt: -405.6,
    ebitda: -51.6,  // TTM
    fy: 'TTM Q3 2026',
    note: 'Net cash of ~$0.4B covers about four years at the trailing burn rate. Step 1 GREEN.',
  },
});
