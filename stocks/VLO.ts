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
  fairPriceRange: '$415.32 avg',  // MarketBeat, Dec 15 2026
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
  analystConsensus: { rating: 'Hold', targetAvg: 415.32, asOf: 'Dec 15, 2026' },  // MarketBeat, after the latest report. Several targets were cut and two ratings raised in the days after. Before it: $238-530, median $435

  // Q3 2026 (reported Oct 22, 2026)
  // Net income $6.83B, EPS $23.89 vs $3.53; adjusted $23.90 vs $3.66.
  // Refining operating income $8.78B (vs $1.61B) on a margin of $39.24 a barrel
  // (vs $13.14) and throughput of 2.97 Mb/d (vs 3.09). Renewable diesel $353M (vs a
  // $28M loss), ethanol $272M (vs $183M).
  // Operating cash flow $6.9B, capex $0.4B, 52% of adjusted cash flow paid out,
  // dividend $1.20. Cash $9.8B, borrowings $8.6B, finance leases $2.4B.
  // TTM: revenue $146.5B, net income $12.9B, EPS $43.73, EBITDA $20.8B, FCF $15.1B.
  // CALL (summary): Q4 throughput 2.88-2.98 Mb/d, refining cash cost ~$4.85/bbl; 2026
  // capex ~$2B; no real demand loss (gasoline +4%, distillate +2%); cash is being
  // held above the $4-5B target; Port Arthur unit repair (~$250M) due by year-end,
  // mostly insured.
  // Bear point: margin per barrel is three times last year's and is the whole story;
  // volumes were down. These are peak-cycle margins: do not compound them.
  // Sources: 8-K Ex. 99.01 (SEC), call highlights (MarketBeat), stockanalysis for TTM.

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
    'Refining margin reached about $39 a barrel last quarter, three times the year before. Record margins fade over two years to a level above 2025, and cash from the boom retires a large share of the stock. Normalized EPS grows ~7% a year at an 11x multiple. 5yr target {target} ({cagr} annualized before the dividend).',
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
