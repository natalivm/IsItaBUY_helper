import { defineStock } from './defineStock';

export const LHX = defineStock({
  ticker: 'LHX',
  name: 'L3Harris Technologies',
  sector: 'Aerospace & Defense',
  themeColor: '#e4002b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-28',  // stockanalysis.com
  currentPrice: 274.75,
  fairPriceRange: '$252 - $393',  // S&P Global via stockanalysis.com, average $324.48, page dated Dec 2026
  analystConsensus: { rating: 'Buy', targetLow: 252, targetMedian: 325, targetHigh: 393, numAnalysts: 23 },  // same source, Dec 2026
  shares0: 186.2,  // stockanalysis.com, Dec 2026
  rev25: 21870,  // FY2025; revGrowth[0] = FY26 (guide $23.5-23.7B), then FY27E $25.3B
  fcfMargin25: 0.123,  // FY25 FCF $2.68B
  taxRate: 0.157,
  cash: 3050,  // Q3 2026: $2.5B cash plus $550M short-term investments
  debt: 11000,  // Q3 2026
  beta: 0.6,  // est. floor; the published 5-year figure is 0.46
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 12.33,  // FY26E consensus, inside the GAAP guide of 12.25-12.35; FY27E 13.65 (+11%)
  rsRating: 80,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // defense electronics, no reported AI driver

  // Q3 2026 (reported Oct 29): revenue $6.1B (+7%, +9% organic), GAAP EPS $3.28 (+33%), operating
  // margin 13.0% (+200 bps), segment margin 15.9% (flat). Orders $19.3B, record backlog $53.2B;
  // book-to-bill 11.8x in Missile Solutions. FCF $1.3B. FY26 guide: revenue $23.5-23.7B, EPS
  // raised to $12.25-12.35, FCF $3B. The release cites a government investment in a subsidiary
  // as a risk factor; its terms were not on the page.

  epsCagr: [4, 9, 12.5],  // Base: FY27 near consensus (+11%), then ~8-9% as missile motors ramp and amortisation rolls off
  exitPE: [14, 19, 22],  // est. Roughly the normal range for defense electronics
  prob: [25, 50, 25],
  revGrowth: [
    [0.08, 0.04, 0.03, 0.03, 0.03],
    [0.08, 0.07, 0.07, 0.06, 0.06],
    [0.085, 0.09, 0.1, 0.09, 0.08],
  ],
  fcfMargin: [
    [0.12, 0.11, 0.1, 0.1, 0.1],
    [0.127, 0.12, 0.12, 0.12, 0.125],
    [0.13, 0.13, 0.135, 0.14, 0.14],
  ],
  exitMultiple: [10, 13, 15],
  ebitdaProxy: [0.17, 0.19, 0.205],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Missile awards need heavy investment before they pay, fixed-price space work slips and budget pressure slows radios and sensors. Growth falls to the low end and the multiple shrinks with it. 5-year target {target}, or {cagr} a year.',
    'The record backlog feeds steady mid-single to high-single digit sales growth, and lower amortisation helps reported earnings. Missile Solutions grows fastest but needs capital, so margins improve only gradually. 5-year target {target}, or {cagr} a year.',
    'Rocket motor capacity comes online on time, munitions replenishment runs for years and space programmes scale. Margins widen with volume and the shares earn a growth-defense multiple. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 338,  // TTM Jul 2026
    gaapNi: 2010,  // TTM Q3 2026
    buyback: 857,  // TTM Jul 2026
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'Stock compensation is about 17% of net income, partly offset by buybacks more than twice as large. Estimated as Pristine.',
  },
  debtSafety: {
    netDebt: 7950,
    ebitda: 4240,  // TTM Q3 2026
    fy: 'TTM Q3 2026',
    note: 'Net debt is just under two years of EBITDA, inside the safe band but close to its edge. Interest is covered about six times.',
  },
});
