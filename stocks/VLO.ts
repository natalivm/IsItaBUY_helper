import { defineStock } from './defineStock';

export const VLO = defineStock({
  ticker: 'VLO',
  name: 'Valero Energy',
  sector: 'Oil Refining',
  themeColor: '#00728f',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 365.52,
  fairPriceRange: '$238 - $530',  // stockanalysis, Oct 23 2026; average $423.53, $413.47 by late November
  shares0: 278.9,  // stockanalysis, Nov 2026
  rev25: 115940,  // FY2025; revGrowth[0] = FY26 (consensus $162.3B)
  fcfMargin25: 0.1,
  taxRate: 0.22,
  cash: 9840,  // Sep 30 2026
  debt: 11000,
  beta: 0.9,  // est.: published 5Y beta of 0.55 understates cyclicality
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 26.95,  // NORMALIZED: two-thirds FY25 actual $10.61, one-third FY26E consensus $59.64 (range $55.17-65.70), same method as MPC. FY27 consensus not found; forward P/E of 5.5 implies ~$59 NTM
  rsRating: 94,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Hold', targetLow: 238, targetMedian: 435, targetHigh: 530, numAnalysts: 20 },  // stockanalysis, Oct 23 2026

  // Q3 2026 (reported Oct 22, 2026)
  // Net income $6.83B, about six times the year-ago quarter (headlines; full release
  // not opened, so margin per barrel and guidance are not recorded here).
  // TTM to Sep 30: revenue $146.5B, net income $12.9B, EPS $43.73, EBITDA $20.8B,
  // OCF $16.0B, FCF $15.1B. These are peak-cycle margins: do not compound them.

  epsCagr: [0, 7, 11],  // Mostly buybacks funded by boom cash
  exitPE: [8, 11, 13],  // 11 = mid-cycle refiner multiple
  prob: [25, 50, 25],

  revGrowth: [
    [0.36, -0.24, -0.08, 0.0, 0.01],
    [0.4, -0.16, -0.08, 0.01, 0.02],
    [0.42, -0.06, -0.03, 0.02, 0.02],
  ],
  fcfMargin: [
    [0.09, 0.025, 0.02, 0.025, 0.025],
    [0.1, 0.06, 0.04, 0.04, 0.04],
    [0.1, 0.09, 0.07, 0.06, 0.06],
  ],
  exitMultiple: [4.5, 6, 7],
  ebitdaProxy: [0.05, 0.08, 0.1],

  desc: [
    'Refining margins collapse as disrupted supply returns and new plants start up abroad. Normalized EPS does not grow and the market pays 8x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Record margins fade over two years to a level above 2025, and cash from the boom retires a large share of the stock. Normalized EPS grows ~7% a year at an 11x multiple. 5yr target {target} ({cagr} annualized before the dividend).',
    'Refining capacity stays short for several years, export demand is strong and buybacks run at boom levels. Normalized EPS grows ~11% a year and earns 13x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 100,
    gaapNi: 12910,
    buyback: 4500,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC and buybacks are est. (figures not found; share count is falling ~6% a year). SBC is immaterial. Pristine.',
  },
  debtSafety: {
    netDebt: 1160,
    ebitda: 20750,
    fy: 'TTM Q3 2026',
    note: 'Net debt of only ~$1.2B, well under 1x EBITDA even in a normal year. The cleanest balance sheet among large refiners.',
  },
});
