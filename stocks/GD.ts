import { defineStock } from './defineStock';

export const GD = defineStock({
  ticker: 'GD',
  name: 'General Dynamics',
  sector: 'Aerospace & Defense',
  themeColor: '#1f4e8c',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 381.32,
  fairPriceRange: '$320 - $457',  // S&P Global via stockanalysis.com, average $415.24, page dated Dec 2026
  analystConsensus: { rating: 'Buy', targetLow: 320, targetMedian: 425, targetHigh: 457, numAnalysts: 25 },  // same source, Dec 2026
  shares0: 269.8,  // stockanalysis.com, Nov 2026
  rev25: 52550,  // FY2025; revGrowth[0] = FY26 (consensus $56.8B), then FY27E $59.9B
  fcfMargin25: 0.075,  // FY25 FCF $3.95B
  taxRate: 0.177,
  cash: 4390,  // Oct 4 2026
  debt: 9030,  // includes leases; the company quotes $7.0B of borrowings
  beta: 0.5,  // est. floor; the published 5-year figure is 0.30
  costDebt: 0.04,  // est.
  modelType: 'EPS_PE',
  baseEps: 17.38,  // FY26E consensus (Dec 2026); FY27E 18.98 (+9%)
  rsRating: 89,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // IT services touch AI, not a visible driver

  // Q3 2026 (reported Oct 30): revenue $14.6B (+12.9%), EPS $4.49 (+15.7%), operating margin 10.5%.
  // Marine $4.96B at 7.9%, Technologies $3.68B at 9.4%, Aerospace $3.54B at 14.5%, Combat $2.39B
  // at 13.8%. Backlog $220.3B after a 6.8-to-1 book-to-bill (defense 8.5, Aerospace 1.4).
  // Operating cash flow $1.7B. No numeric guidance in the release.

  epsCagr: [4.5, 8.5, 11],  // Base: FY27 near consensus (+9%), then ~8% as the submarine backlog converts
  exitPE: [15, 19, 22],  // est. Large primes normally trade in the high teens
  prob: [25, 50, 25],
  revGrowth: [
    [0.08, 0.03, 0.03, 0.03, 0.03],
    [0.081, 0.055, 0.06, 0.06, 0.05],
    [0.085, 0.08, 0.08, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.08, 0.07, 0.07, 0.07, 0.07],
    [0.095, 0.08, 0.08, 0.085, 0.085],
    [0.1, 0.09, 0.09, 0.095, 0.1],
  ],
  exitMultiple: [10, 13, 15],
  ebitdaProxy: [0.115, 0.125, 0.135],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.003, 0.007, 0.012],
  bullMaOptVal: false,

  desc: [
    'Shipyard labour and supplier delays keep submarine margins low, and business jet demand softens with the economy. The backlog protects revenue but not profitability, and the multiple returns to the low end for a defense prime. 5-year target {target}, or {cagr} a year.',
    'The record backlog converts steadily, shipyard productivity improves a little each year and Gulfstream holds its share. Growth is dependable rather than fast, with modest help from buybacks. 5-year target {target}, or {cagr} a year.',
    'New submarine awards come on better terms, yard throughput finally rises and Gulfstream deliveries expand. Margin gains on a very large book lift earnings faster than sales. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 214,  // TTM Jul 2026
    gaapNi: 4660,  // TTM Oct 2026
    buyback: 604,  // nine months 2026
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock compensation is under 5% of net income and is more than covered by buybacks. EPS is reported on a GAAP basis.',
  },
  debtSafety: {
    netDebt: 4640,
    ebitda: 6820,  // TTM Oct 2026
    fy: 'TTM Q3 2026',
    note: 'Net debt is well under one year of EBITDA and borrowings fell again in the quarter.',
  },
});
