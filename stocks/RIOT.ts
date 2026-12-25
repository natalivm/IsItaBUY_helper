import { defineStock } from './defineStock';

export const RIOT = defineStock({
  ticker: 'RIOT',
  name: 'Riot Platforms',
  sector: 'AI Data Centers · Bitcoin Mining',
  themeColor: '#f26b21',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 17.63,
  fairPriceRange: '$22 - $42, median $30',  // 22 analysts, stockanalysis.com, Oct 2026, before the Corsicana lease
  shares0: 400,  // 375.3M (stockanalysis, Oct 2026) + ~7% est. for converts and RSUs
  rev25: 647.44,  // FY2025A; revGrowth[0] = FY26
  fcfMargin25: -1.54,  // FY2025: FCF -$995M
  taxRate: 0.21,
  cash: 861,  // Sep 30 2026 cash $748M incl. $79M restricted + 2,418 BTC marked near $46,500 (late Dec)
  debt: 690,  // Sep 30 2026 total debt incl. $33M leases
  beta: 2.5,  // est.; measured 3.76 reflects bitcoin
  costDebt: 0.05,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 66,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',  // a $38B lease book, but data centers were only $18M of $181M Q3 revenue
  analystConsensus: { rating: 'Strong Buy', targetLow: 22, targetMedian: 30, targetHigh: 42, numAnalysts: 22 },  // stockanalysis.com, Oct 2026, before Q3 and the Corsicana lease; newer average not found

  // Q3 2026 (release Nov 4, 2026): revenue $181.4M (mining $116.0M, engineering $47.0M, data
  // center $18.4M), net income $4.0M, adj. EBITDA $191.3M. New Corsicana lease: 910 MW
  // critical IT to an unnamed frontier AI lab, 15 years, ~$28B, ~$1.8B average rent, est.
  // 99% NOI margin, delivery Sep 2027 to Jul 2028; Riot funds $2M per MW and the rest is
  // reimbursed. Total 1,151 MW and ~$38B contracted; management sees over $2B average NOI at
  // full deployment and no equity raise. FY26 consensus revenue $678M, EPS -$1.68; FY27 not
  // found. Bitcoin fell from $83,554 to about $46,500 since quarter-end, so mining is cut in
  // all cases. Early rents set below the 15-year average.

  prob: [30, 45, 25],
  revGrowth: [
    [-0.04, -0.1, 0.7, 0.45, 0.03],
    [-0.03, -0.04, 1.05, 0.65, 0.06],
    [-0.02, 0.08, 1.15, 0.7, 0.12],
  ],
  fcfMargin: [
    [-0.3, -2.1, -0.5, 0.32, 0.42],
    [-0.3, -2.2, -0.4, 0.36, 0.48],
    [-0.3, -2.2, -0.35, 0.4, 0.5],
  ],
  exitMultiple: [9, 12, 14],
  ebitdaProxy: [0.58, 0.69, 0.74],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'Delivery slips, the tenant renegotiates or stumbles, and low bitcoin prices make mining a drag. Investors treat the lease as risky income. 5-yr target: {target} ({cagr} annualized).',
    'Corsicana and Rockdale are delivered roughly on time and rent becomes most of the business by 2029. Mining shrinks to a side activity. 5-yr target: {target} ({cagr} annualized).',
    'Full delivery on schedule, further power leased at similar terms, and cheaper funding once rents are flowing. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 128,
    gaapNi: -1320,
    epsBasis: 'GAAP',
    fy: 'TTM (pre-Q3)',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $95.8M over nine months. GAAP loss driven by bitcoin marks and impairments: 100% placeholder.',
  },
  debtSafety: {
    netDebt: -171,
    ebitda: -899,
    fy: 'Sep 30 2026 est.',
    note: 'Net cash, counting bitcoin and restricted cash. That turns to net debt as Riot funds its share of the Corsicana build.',
  },
});
