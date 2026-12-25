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
  fairPriceRange: '$59.56 avg',  // MarketBeat, Dec 14 2026
  analystConsensus: { rating: 'Buy', targetAvg: 59.56, asOf: 'Dec 14, 2026' },  // MarketBeat, after the latest report. Rating Moderate Buy as of Nov 19; recent targets are far lower (UBS $26, BofA $40). Before it: $14-122, median $70.50
  shares0: 215,           // 195.29M outstanding (stockanalysis, Dec 19 2026) + ~10% dilution allowance (est.); fully diluted count not found
  rev25: 3,               // PLACEHOLDER: FY2025 had no revenue. Set to the FY26 consensus ($3.01M) so year one is flat
  fcfMargin25: -38.3,     // FY25 FCF -$115.4M over the placeholder revenue
  taxRate: 0.21,          // est. statutory
  cash: 3100,             // cash + marketable securities Sep 30 2026 (Q3 recap); stockanalysis shows $2.50B, likely without long-dated securities
  debt: 4.41,
  beta: 1.36,
  costDebt: 0.07,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',    // data-center power is the pitch, but none of it is in reported results

  // Q3 2026 (reported Nov 6, 2026): loss $0.28/share vs -$0.29 consensus, revenue
  // $1.86M vs $2.17M. First Aurora at INL now framed as 2028-2029 (was a firm 2028).
  // PJM withdrew the Virginia interconnection request and FERC dismissed the complaint.
  // 2026 guide reaffirmed: operating cash use $120-150M, PP&E $400-500M ($281M spent
  // in nine months). ATM share sales raised $2.3B this year.

  // Every revenue figure past FY27 is an assumption, not an estimate anyone publishes.
  // Margins are huge because they carry the reactor build cost over tiny revenue:
  // base burn is ~$190M (rest of FY26), ~$500M, ~$600M, ~$450M, then positive.
  revGrowth: [
    [0.0, 1.0, 1.0, 2.0, 1.8],          // Bear: ~$100M in year five
    [0.0, 2.08, 2.3, 4.0, 1.6],         // Base: ~$400M in year five
    [0.0, 3.0, 4.0, 5.0, 2.2],          // Bull: ~$1.1B in year five
  ],
  fcfMargin: [
    [-63, -80, -44, -9, -0.10],
    [-63, -54, -19.7, -2.95, 0.15],
    [-63, -45, -12, -1.5, 0.22],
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

  burry: {
    sbc: 58.06,
    gaapNi: -152.77,
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Loss-making, so the ratio breaks down and 100% is a placeholder. The larger dilution is new stock: billions of dollars of shares were sold this year.',
  },

  debtSafety: {
    netDebt: -3095.59,
    ebitda: -262,
    fy: 'TTM Q3 2026',
    note: 'About $3.1B of net cash and almost no debt (GREEN). It funds several years of construction, though spending is set to rise sharply.',
  },
});
