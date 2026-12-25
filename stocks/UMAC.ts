import { defineStock } from './defineStock';

export const UMAC = defineStock({
  ticker: 'UMAC',
  name: 'Unusual Machines',
  sector: 'Drone Components',
  themeColor: '#f97316',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 12.21,
  fairPriceRange: '$31.83 avg',  // MarketBeat consensus, Dec 15 2026 (headline figure); the last full range was $30-45 on Oct 23, before Q3
  analystConsensus: { rating: 'Strong Buy', targetLow: 30, targetMedian: 40, targetHigh: 45, numAnalysts: 8 },  // S&P Global, Oct 23 2026, before Q3, so too high. After it: average $31.83 (MarketBeat, Dec 15)
  shares0: 55,  // 49.98M on Sep 30 2026 plus ~10% est. for awards and a further raise
  rev25: 11.2,  // FY2025; revGrowth[0] = FY26 (consensus $56.4M), then FY27E $112M
  fcfMargin25: -1.5,  // est.; FY25 cash flow not fetched
  taxRate: 0.21,
  cash: 220.4,  // Sep 30 2026: $162.0M cash, $53.4M investments, $5.0M note
  debt: 3.2,  // leases
  beta: 2.0,  // est.; the published 14.74 reflects a short, erratic history
  costDebt: 0.08,  // est.
  modelType: 'DCF_ADVANCED',  // loss-making and early
  rsRating: 28,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // drone parts

  // Q3 2026 (reported Nov 5): revenue $13.9M (+551% YoY, -17% QoQ), gross margin 35.4%, net loss
  // $25.0M of which $18.4M is an unrealised investment loss and $5.5M stock pay; adj. EBITDA -$0.7M.
  // Inventory and prepaid inventory $65.9M. Nine-month operating cash use $73.6M, mostly stock-building.
  // Upgrade Energy acquired around quarter end (~$3.3M of Q3 revenue). No numeric guidance; aims for
  // positive adj. EBITDA in 2027 and a 40% gross margin. FY26 cash flow below covers Q4 only.
  // Street after the print (Dec 15): average target $31.83.

  prob: [30, 45, 25],
  revGrowth: [
    [3.9, 0.4, 0.15, 0.1, 0.08],
    [4.0, 0.9, 0.45, 0.3, 0.22],
    [4.05, 1.2, 0.7, 0.45, 0.35],
  ],
  fcfMargin: [
    [-0.35, -0.3, -0.05, 0.02, 0.04],
    [-0.35, -0.25, -0.02, 0.06, 0.1],
    [-0.35, -0.25, 0.03, 0.1, 0.14],
  ],
  exitMultiple: [9, 16, 20],
  ebitdaProxy: [0.07, 0.16, 0.21],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'Military drone orders arrive in lumps, larger suppliers build American parts of their own and the inventory pile has to be marked down. Sales growth fades early and the company is worth little more than its cash. 5-year target {target}, or {cagr} a year.',
    'Domestic sourcing rules keep demand ahead of supply through 2027, and sales roughly double before growth slows. Margins settle at levels normal for a component maker, not a technology company. 5-year target {target}, or {cagr} a year.',
    'Unusual Machines becomes a default supplier of motors and electronics for American small drones. Factories fill, gross margin beats its goal and inventory turns back into cash. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 20.6,  // est.: nine months $15.1M plus Q3 pace
    gaapNi: -31,  // est.: TTM Jun -$6.5M plus Q3 -$25.0M; Q3 2025 not netted out
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, partly from marks on investments, so the overstatement measure does not apply. Set to the maximum.',
  },
  debtSafety: {
    netDebt: -217.2,
    ebitda: -29.55,  // TTM Jun 2026
    fy: 'TTM 2026',
    note: 'Net cash of about $217M and almost no debt, though inventory building uses cash quickly.',
  },
});
