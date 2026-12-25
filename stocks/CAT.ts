import { defineStock } from './defineStock';

export const CAT = defineStock({
  ticker: 'CAT',
  name: 'Caterpillar',
  sector: 'Machinery',
  themeColor: '#ffcd11',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-28',  // stockanalysis.com
  currentPrice: 588.78,
  fairPriceRange: '$575 - $1027',  // S&P Global via stockanalysis.com, average $807.26, page dated Nov 2026
  analystConsensus: { rating: 'Buy', targetLow: 575, targetMedian: 792.5, targetHigh: 1027, numAnalysts: 29 },  // same source, Nov 2026
  shares0: 457.2,  // stockanalysis.com, Dec 2026
  rev25: 67590,  // FY2025; revGrowth[0] = FY26 (consensus $79.4B), then FY27E $88.5B
  fcfMargin25: 0.11,  // FY25 FCF $7.45B
  taxRate: 0.223,
  cash: 7900,  // enterprise cash, Sep 30 2026
  debt: 10650,  // Machinery, Power & Energy only; Financial Products debt of ~$34.6B funds customer loans and is excluded
  beta: 1.65,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 27.03,  // FY26E adjusted consensus (Nov 2026); FY27E 32.18 (+19%)
  rsRating: 54,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // power generation demand is strong, but the release fetched does not size the AI share

  // Q3 2026 (reported Oct 29): revenue $20.68B (+17%), adj. EPS $7.20 vs $4.95, operating margin
  // 20.4% vs 17.3%. Power & Energy $8.78B (+18%), Construction $7.98B (+18%), Resource $4.62B (+15%).
  // Operating profit includes $128M of tariff recoveries. Record backlog; no numeric guidance.
  // Nine-month operating cash flow $10.6B, share repurchases $7.7B.

  epsCagr: [1, 9, 15],  // Base: roughly consensus in FY27 (+19%), then ~6-7% a year as construction and mining normalise
  exitPE: [14, 18, 22],  // est. A cyclical at high margins earns less than today's multiple
  prob: [25, 50, 25],
  revGrowth: [
    [0.17, 0.04, -0.08, 0.01, 0.03],
    [0.174, 0.115, 0.05, 0.04, 0.04],
    [0.18, 0.14, 0.1, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.12, 0.11, 0.09, 0.1, 0.1],
    [0.12, 0.13, 0.13, 0.13, 0.13],
    [0.13, 0.14, 0.15, 0.15, 0.15],
  ],
  exitMultiple: [10, 13, 16],
  ebitdaProxy: [0.17, 0.22, 0.25],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.02, 0.03],
  bullMaOptVal: false,

  desc: [
    'Dealers and miners stop adding equipment after the current backlog ships, and price realisation reverses while tariff costs stay. Earnings end the period close to where they are now and the market pays a normal late-cycle multiple. 5-year target {target}, or {cagr} a year.',
    'The backlog carries earnings through 2027, then construction and mining return to ordinary growth while power equipment and services keep expanding. Large buybacks add to per-share growth, but the multiple slips as the cycle matures. 5-year target {target}, or {cagr} a year.',
    'Power demand turns engines and turbines into a long growth business, capacity additions fill quickly and services smooth out the cycle. Margins hold near today\'s level and investors pay an industrial-growth multiple. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 270,  // est., not on the pages fetched
    gaapNi: 11830,  // TTM Sep 2026
    buyback: 7273,  // TTM Jun 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock compensation looks like a low single-digit share of net income and buybacks are far larger. The SBC dollar figure is an estimate.',
  },
  debtSafety: {
    netDebt: 2750,
    ebitda: 16950,  // TTM, consolidated
    fy: 'TTM Q3 2026',
    note: 'Industrial debt less cash is a fraction of EBITDA. The finance arm carries much larger borrowings against customer loans and is left out here.',
  },
});
