import { defineStock } from './defineStock';

export const SN = defineStock({
  ticker: 'SN',
  name: 'SharkNinja, Inc.',
  sector: 'Consumer · Household Appliances',
  themeColor: '#111827',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 245.93,
  fairPriceRange: '$214.51 avg',  // MarketBeat, Nov 29 2026
  analystConsensus: { rating: 'Buy', targetAvg: 214.51, asOf: 'Nov 29, 2026' },  // MarketBeat, after the latest report. Rating still Buy on Dec 21; several targets moved since (Stifel $265, Piper $251). Before it: $196-240, median $207.50
  shares0: 140.87,  // stockanalysis.com, Oct 2026
  rev25: 6400,  // FY2025 actual $6.40B; revGrowth[0] = FY26 (guide +18-19%)
  fcfMargin25: 0.116,  // TTM Oct 2026; nine-month 2026 FCF is slightly negative on seasonal working capital
  taxRate: 0.225,  // FY26 guide 22-23%
  cash: 487.8,  // Sep 30 2026
  debt: 708.8,  // Sep 30 2026
  beta: 1.23,
  costDebt: 0.055,  // est.
  modelType: 'EPS_PE',
  baseEps: 6.7,  // FY2026 adjusted EPS guide $6.65-6.75. FY27 consensus $7.68 (Oct, pre-raise), base year one $7.57
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // appliances

  // Q3 2026 (reported Nov 4, 2026): net sales $1,976M (+21.2%), adj. gross
  // margin 55.9% (+560 bps), adj. EBITDA $461M (+46%, 23.3% margin), adj. EPS
  // $2.34 (+56%), GAAP $2.39.
  // Raised 2026 guide: sales +18-19%, adj. EPS $6.65-6.75, adj. EBITDA
  // $1,380-1,391M, capex $190-210M. Repurchased $170M in nine months.

  epsCagr: [4, 13, 18],  // Base: FY27 near consensus, then fading to ~11%
  exitPE: [14, 22, 27],  // versus ~37x today; 22x is a premium for a hardware brand still growing ~10%
  prob: [25, 50, 25],
  revGrowth: [
    [0.18, 0.06, 0.04, 0.04, 0.03],  // Bear
    [0.185, 0.13, 0.11, 0.1, 0.08],  // Base
    [0.19, 0.17, 0.15, 0.13, 0.12],  // Bull
  ],
  fcfMargin: [
    [0.08, 0.07, 0.07, 0.07, 0.07],  // Bear
    [0.09, 0.1, 0.1, 0.11, 0.11],  // Base
    [0.1, 0.12, 0.13, 0.13, 0.13],  // Bull
  ],
  exitMultiple: [8, 14, 17],
  ebitdaProxy: [0.14, 0.19, 0.21],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'Launches stop landing, retailers cut stock and tariffs or price wars give back the margin gains. Earnings grow about 4% a year and the multiple falls to 14x, normal for an appliance maker. 5-yr target: {target}, {cagr} annualized.',
    'New categories and international markets keep sales growing at double digits before slowing, with margins roughly holding. Earnings compound at about 13% a year while the multiple settles from the high thirties to 22x. 5-yr target: {target}, {cagr} annualized.',
    'SharkNinja repeats its playbook across more categories and countries, beauty included, and margins widen further. Earnings grow about 18% a year and the stock holds 27x. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 160,  // est.: $119.6M in nine months, annualized
    gaapNi: 880,  // est. FY26: $589.6M in nine months plus a seasonally strong Q4
    buyback: 169.7,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 70,
    overstatementSource: 'estimated',
    note: 'SBC is about 18% of net income and the shares are up almost fivefold in three years. Buybacks only match SBC. About 70% estimated.',
  },

  debtSafety: {
    netDebt: 221.0,
    ebitda: 1385,  // FY26 adj. EBITDA guide midpoint
    fy: 'FY26E',
    note: 'Net debt of about $0.2B is a small fraction of EBITDA. GREEN.',
  },
});
