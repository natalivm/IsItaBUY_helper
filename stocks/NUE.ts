import { defineStock } from './defineStock';

export const NUE = defineStock({
  ticker: 'NUE',
  name: 'Nucor',
  sector: 'Steel',
  themeColor: '#00843d',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-27',  // Nucor release, Dec 17 2026
  currentPrice: 275.76,
  fairPriceRange: '$293.86 avg',  // 16 analysts, MarketBeat, Dec 22 2026
  analystConsensus: { rating: 'Buy', targetAvg: 293.86, numAnalysts: 16, asOf: 'Dec 22, 2026' },  // MarketBeat, after the latest report. Earlier: $226-310, median $290.50 (Oct)
  shares0: 224.5,  // est.: 226.7M Q3 diluted average less ~2.4M bought in Q4
  rev25: 32490,  // FY2025; revGrowth[0] = FY26 (consensus $40.5B), then FY27E $41.6B
  fcfMargin25: -0.006,  // FY25 FCF -$188M in a heavy capex year
  taxRate: 0.207,
  cash: 3640,  // Oct 3 2026, incl. short-term investments
  debt: 7093,  // Oct 3 2026
  beta: 1.85,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 20.8,  // FY26E: nine months 14.06 plus the Q4 guide midpoint 6.75. FY25 was 7.71; FY27E 20.95 (Oct, before the guide)
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // data centers use steel, but tariffs and price drive results

  // Q3 2026 (reported Oct 26): sales $11.25B, EPS $5.80, net earnings $1.32B, EBITDA $2.28B.
  // Dec 17 guide for Q4: EPS $6.70-6.80 vs $1.64 a year earlier, on higher steel selling prices.
  // Bought 2.38M shares in Q4 at ~$252. These are high-cycle earnings behind tariff protection,
  // so the base case holds them roughly flat for five years rather than compounding them.

  epsCagr: [-8, 2, 7],  // Bear: earnings slip toward ~$14; base: flat to slightly up through a full cycle; bull: a higher plateau
  exitPE: [11, 13, 14.5],  // est. Steelmakers earn low-teens multiples on good earnings
  prob: [30, 50, 20],
  revGrowth: [
    [0.24, -0.08, -0.06, 0.01, 0.02],
    [0.25, 0.026, -0.01, 0.02, 0.02],
    [0.25, 0.06, 0.04, 0.04, 0.03],
  ],
  fcfMargin: [
    [0.07, 0.07, 0.05, 0.05, 0.05],
    [0.07, 0.1, 0.09, 0.09, 0.09],
    [0.08, 0.12, 0.12, 0.12, 0.12],
  ],
  exitMultiple: [6, 8, 9],
  ebitdaProxy: [0.13, 0.18, 0.22],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.02, 0.03],
  bullMaOptVal: false,

  desc: [
    'Tariff protection loosens or imports find a way in, new domestic mills add supply and steel prices fall back. Earnings drop well below this year\'s level, though still above the last trough. 5-year target {target}, or {cagr} a year.',
    'Tariffs stay and demand from infrastructure and construction holds, but prices drift down from the current high. New plants and buybacks offset that, so earnings per share stay close to today\'s. 5-year target {target}, or {cagr} a year.',
    'Trade protection becomes permanent, new mills ramp at good margins and capital spending falls away. Free cash flow retires a meaningful part of the share count. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 146,  // TTM Jul 2026
    gaapNi: 4700,  // est. FY26: 20.8 EPS x ~226M shares
    buyback: 1576,  // nine months $976M plus ~$600M in Q4
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock compensation is around 3% of net income and buybacks are far larger.',
  },
  debtSafety: {
    netDebt: 3453,
    ebitda: 5680,  // TTM Jul 2026, before the record Q3
    fy: 'TTM 2026',
    note: 'Net debt is well under one year of EBITDA, a strong position for a steelmaker.',
  },
});
