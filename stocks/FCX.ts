import { defineStock } from './defineStock';

export const FCX = defineStock({
  ticker: 'FCX',
  name: 'Freeport-McMoRan',
  sector: 'Copper Mining',
  themeColor: '#b87333',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-21',  // stockanalysis.com
  currentPrice: 51.18,
  fairPriceRange: '$33 - $90',  // S&P Global via stockanalysis.com, average $78.22, page dated Nov 2026
  analystConsensus: { rating: 'Buy', targetLow: 33, targetMedian: 83, targetHigh: 90, numAnalysts: 23 },  // same source, Nov 2026
  shares0: 1434,  // $73.02B market cap, stockanalysis.com, Dec 2026 (rounded there to 1.43B)
  rev25: 25920,  // FY2025; revGrowth[0] = FY26 (consensus $29.9B), then FY27E $36.5B
  fcfMargin25: 0.043,  // FY25 FCF $1.12B
  taxRate: 0.3,  // est.; TTM effective 28.5%
  cash: 4340,  // Sep 30 2026
  debt: 10360,  // Sep 30 2026
  beta: 1.42,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 3.14,  // FY26E adjusted consensus (Nov 2026); FY27E 4.22 (+34%)
  rsRating: 56,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // data centers help copper demand, no reported split

  // Q3 2026 (reported Oct 27): revenue $7.55B (+8%), adj. EPS $0.88, copper sold 749M lb at $6.54/lb
  // (977M lb at $4.68 a year ago), unit net cash cost $2.07/lb. Copper sales guide: 3.0B lb 2026,
  // 3.7B lb 2027 (cut from 3.8B), 4.1B lb 2028. Capex $4.4B in 2026, $5.2B in 2027. Grasberg at
  // 80% of capacity by mid-2027. Volumes are depressed and the copper price is high: the two
  // roughly offset, so base growth reflects tonnes coming back at a lower price than today's.

  epsCagr: [-4, 9, 14],  // Base: FY27-28 volumes lift EPS toward ~$5, then a softer copper price gives a little back
  exitPE: [11, 14.5, 17],  // est. Mid-cycle range for a large copper miner
  prob: [30, 45, 25],
  revGrowth: [
    [0.15, 0.08, -0.05, 0, 0.02],
    [0.154, 0.2, 0.08, 0, 0.02],
    [0.16, 0.25, 0.13, 0.05, 0.04],
  ],
  fcfMargin: [
    [0.06, 0.03, 0.05, 0.07, 0.07],
    [0.07, 0.08, 0.13, 0.16, 0.17],
    [0.08, 0.11, 0.18, 0.21, 0.22],
  ],
  exitMultiple: [5, 7, 8],
  ebitdaProxy: [0.32, 0.4, 0.45],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.007, 0.012],
  bullMaOptVal: false,

  desc: [
    'Copper falls back as the economy slows and Grasberg misses its ramp again. Lower prices meet higher unit costs, and the extra tonnes only partly fill the gap. 5-year target {target}, or {cagr} a year.',
    'Grasberg returns to near full output by 2028 and lifts sales by about a third, which cuts unit costs. Copper settles below its current high, so earnings grow with volume rather than price. 5-year target {target}, or {cagr} a year.',
    'Copper stays tight on electrification and few new mines, Grasberg ramps on time and American expansions go ahead. Cash flow turns sharply higher once volumes are back. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 150,  // TTM Jun 2026
    gaapNi: 3440,  // TTM Sep 2026
    buyback: 248,  // TTM Jun 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock compensation is a small share of net income and is covered by buybacks.',
  },
  debtSafety: {
    netDebt: 6020,
    ebitda: 9960,  // TTM Sep 2026
    fy: 'TTM Q3 2026',
    note: 'Net debt is well under one year of EBITDA and interest is covered more than twenty times.',
  },
});
