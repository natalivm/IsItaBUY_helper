import { defineStock } from './defineStock';

export const OKLO = defineStock({
  ticker: 'OKLO',
  name: 'Oklo',
  sector: 'Nuclear · Advanced Reactors',
  themeColor: '#0ea5e9',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 20.72,
  fairPriceRange: '$14 - $122',  // stockanalysis.com, 24 analysts, Oct 26 2026 (before the Q3 report)
  analystConsensus: { rating: 'Buy', targetLow: 14, targetMedian: 70.5, targetHigh: 122, numAnalysts: 24 },  // stockanalysis.com (Oct 26 2026, pre-Q3)
  shares0: 215,           // 195.29M outstanding (stockanalysis, Dec 19 2026) + ~10% dilution allowance (est.); fully diluted count not found
  rev25: 3,               // PLACEHOLDER: FY2025 had no revenue. Set to the FY26 consensus ($3.01M) so year one is flat
  fcfMargin25: -38.3,     // FY25 FCF -$115.4M over the placeholder revenue
  taxRate: 0.21,          // est. statutory
  cash: 2500,             // cash + securities, stockanalysis (Dec 19 2026)
  debt: 4.41,
  beta: 1.36,
  costDebt: 0.07,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',    // data-center power is the pitch, but none of it is in reported results

  // Q3 2026 (reported Nov 6, 2026): press headline says the loss was narrower than
  // expected but the Aurora schedule slipped and there was a PJM setback. The release
  // could not be opened, so the new dates and spending guide are NOT recorded here.
  // TTM (stockanalysis, Dec 19 2026): revenue $3.07M, net loss $164.8M, OCF -$144M,
  // capex -$308M, FCF -$452M. Consensus: FY26 FCF -$521M, FY27 revenue ~$9.3M.

  // Every revenue figure past FY27 is an assumption, not an estimate anyone publishes.
  // Margins are huge because they carry the reactor build cost over tiny revenue:
  // base burn is ~$150M (rest of FY26), ~$500M, ~$600M, ~$450M, then positive.
  revGrowth: [
    [0.0, 1.0, 1.0, 2.0, 1.8],          // Bear: ~$100M in year five
    [0.0, 2.08, 2.3, 4.0, 1.6],         // Base: ~$400M in year five
    [0.0, 3.0, 4.0, 5.0, 2.2],          // Bull: ~$1.1B in year five
  ],
  fcfMargin: [
    [-50, -80, -44, -9, -0.10],
    [-50, -54, -19.7, -2.95, 0.15],
    [-50, -45, -12, -1.5, 0.22],
  ],
  exitMultiple: [10, 20, 24],
  ebitdaProxy: [0.10, 0.35, 0.42],
  prob: [40, 40, 20],
  desc: [
    'The first reactor arrives late and over budget, and follow-on orders wait for proof. Most of the cash pile is spent before the business has meaningful sales. 5yr target {target} ({cagr} annualized).',
    'The first plants run by the end of the decade and a small fleet starts selling power. The cash pile funds the build, but at {spot} the market already pays for much of that success. 5yr target {target} ({cagr} annualized).',
    'Licensing goes smoothly and large power buyers sign for several sites at once. The fleet scales quickly and investors value it on years of contracted growth. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  // burry block omitted: SBC and buyback figures were not found (cash-flow page not read), so no estimate is shown.

  debtSafety: {
    netDebt: -2495.59,
    ebitda: -262,
    fy: 'TTM Q3 2026',
    note: 'About $2.5B of net cash and almost no debt (GREEN). It funds roughly five years at the trailing burn rate, though spending is set to rise as construction ramps.',
  },
});
