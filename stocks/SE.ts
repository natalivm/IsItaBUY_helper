import { defineStock } from './defineStock';

export const SE = defineStock({
  ticker: 'SE',
  name: 'Sea Limited',
  sector: 'Internet · E-commerce, Fintech & Games',
  themeColor: '#ee4d2d',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 76.81,
  fairPriceRange: '$70 - $170',  // 29 analysts, stockanalysis.com, Dec 2026
  analystConsensus: { rating: 'Strong Buy', targetLow: 70, targetMedian: 130, targetHigh: 170, numAnalysts: 29 },  // stockanalysis.com, Dec 2026
  shares0: 612.48,  // stockanalysis.com, Dec 2026; 1 ADS = 1 Class A share, reports in USD
  rev25: 22940,  // FY2025 actual; revGrowth[0] = FY26 ($31.97B consensus)
  fcfMargin25: 0.13,  // TTM; inflated by fintech deposit and payable inflows
  taxRate: 0.22,  // est.
  cash: 8020,  // Sep 30 2026: $2.91B cash + $5.11B short-term investments; includes the bank unit
  debt: 3360,  // stockanalysis.com, Dec 2026, includes leases; customer deposits excluded
  beta: 1.56,
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 3.72,  // FY2026E adjusted EPS consensus (Dec 2026). FY27E $4.73 (+27%), so base year one of $4.39 is below the Street after the Q3 miss
  rsRating: 54,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // AI is a cost here so far, not a revenue line

  // Q3 2026 (reported Nov 10, 2026): revenue $8.58B (+43%), net income $502.5M
  // (+34%), diluted EPS $0.78 (below estimates), adj. EBITDA $931M (+29%).
  // Segment adj. EBITDA: Shopee $269M (+45%), Monee $298M (+16%), Garena $458M
  // (+46%). Loans $12.6B; credit costs slowed Monee. $997M of buybacks done and a
  // new $1.0B approved Nov 9. No guidance in the release.

  epsCagr: [6, 18, 25],  // Base: below-consensus 2027, then fading through the teens
  exitPE: [12, 18, 23],  // ~21x today; 18x for a lower-margin, credit-exposed business growing low teens by year five
  prob: [25, 50, 25],
  revGrowth: [
    [0.38, 0.14, 0.1, 0.08, 0.07],  // Bear
    [0.39, 0.22, 0.17, 0.14, 0.12],  // Base
    [0.4, 0.26, 0.22, 0.18, 0.15],  // Bull
  ],
  fcfMargin: [
    [0.07, 0.05, 0.05, 0.05, 0.05],  // Bear
    [0.09, 0.08, 0.09, 0.09, 0.1],  // Base
    [0.11, 0.11, 0.12, 0.12, 0.13],  // Bull
  ],
  exitMultiple: [8, 12, 16],
  ebitdaProxy: [0.07, 0.115, 0.14],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'TikTok Shop and others force another subsidy round, loan losses rise and Free Fire fades. Earnings grow only about 6% a year despite higher sales, and the multiple falls to 12x. 5-yr target: {target}, {cagr} annualized.',
    'Shopee keeps growing at double digits with thin but improving margins, Monee grows with careful credit, and games hold steady. Earnings compound at about 18% a year, below what analysts expect for 2027, at an 18x multiple. 5-yr target: {target}, {cagr} annualized.',
    'Logistics scale and advertising lift Shopee margins, Brazil turns solidly profitable and lending compounds without a credit accident. Earnings grow about 25% a year and the multiple is 23x. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 530,  // est.: Q3 $132.1M annualized
    gaapNi: 1760,  // TTM
    buyback: 997,  // under the first $1.0B program
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is about 30% of net income, on a stock up 1.9x in three years. Buybacks near twice SBC trim it to about 35%.',
  },

  debtSafety: {
    netDebt: -4660,
    ebitda: 2830,  // TTM, stockanalysis.com
    fy: 'TTM Q3 2026',
    note: 'Net cash of about $4.7B on corporate debt only. Part of the cash supports the lending and banking unit. GREEN.',
  },
});
