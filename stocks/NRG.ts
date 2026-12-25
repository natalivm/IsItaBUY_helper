import { defineStock } from './defineStock';

export const NRG = defineStock({
  ticker: 'NRG',
  name: 'NRG Energy',
  sector: 'Power Generation & Retail Electricity',
  themeColor: '#e4002b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 109.45,
  fairPriceRange: '$154.35 avg',  // 17 analysts, stockanalysis.com, Dec 2026; low and high not found
  analystConsensus: { rating: 'Strong Buy', targetAvg: 154.35, numAnalysts: 17, asOf: 'Dec 2026' },  // same source, after the latest report
  shares0: 210,  // stockanalysis, Dec 2026
  rev25: 34960,  // TTM to Sep 30 2026, used as the base because the FY2025 figure was not found; revGrowth[0] = next 12 months
  fcfMargin25: 0.02,  // TTM FCF $689M; company FCF before growth is far higher ($2.8-3.3B guide)
  taxRate: 0.24,
  cash: 154,  // Sep 30 2026
  debt: 23130,
  beta: 1.19,
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 8.9,  // FY2026E adjusted EPS = guide midpoint ($7.90-9.90). 2027 guide midpoint $9.05 excludes the asset sale; forward P/E of 10.1 implies consensus ~$9.8 NTM
  rsRating: 58,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 9, 2026)
  // Adjusted EPS $4.68, GAAP $2.59. Adjusted EBITDA $2,013M, FCF before growth $1,242M.
  // FY26 guide reaffirmed: adjusted EPS $7.90-9.90, EBITDA $5,325-5,825M, FCFbG $2.8-3.3B.
  // 2027 guide initiated (before the asset sale): adjusted EPS $8.05-10.05, EBITDA $5.5-6.0B.
  // Selling six gas plants (4.9 GW) to LS Power for $4B cash, close expected Q2 2027.
  // Buybacks $977M through Oct 31; pro forma plan $3B over 2026-27.

  epsCagr: [1, 9, 14],  // Base year one lands between the 2027 guide and consensus; $3B of 2026-27 buybacks do much of the work
  exitPE: [8, 12, 15],  // 12 = about the current multiple; a levered, partly merchant power company does not earn a utility multiple
  prob: [25, 50, 25],

  revGrowth: [
    [0.0, -0.02, 0.01, 0.01, 0.02],
    [0.02, 0.02, 0.03, 0.03, 0.03],
    [0.05, 0.05, 0.05, 0.05, 0.04],
  ],
  fcfMargin: [
    [0.02, 0.025, 0.03, 0.03, 0.03],
    [0.04, 0.05, 0.06, 0.06, 0.06],
    [0.05, 0.07, 0.08, 0.08, 0.08],
  ],
  exitMultiple: [6, 8, 10],
  ebitdaProxy: [0.12, 0.16, 0.18],

  desc: [
    'Power and capacity prices in Texas and the Northeast fall as new supply arrives, retail margins shrink, and the large debt load limits buybacks. EPS barely grows and the multiple drops to 8x. 5yr target {target} ({cagr} annualized).',
    'NRG meets its 2027 guide, completes the LS Power plant sale and uses the cash for debt reduction and buybacks. EPS compounds at ~9%, mostly from a shrinking share count, on an unchanged 12x multiple. 5yr target {target} ({cagr} annualized).',
    'Long-term data-center supply contracts are signed at premium prices and power markets stay tight. EPS compounds at ~14% and steadier contracted earnings earn a 15x multiple. 5yr target {target} ({cagr} annualized).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 120,
    gaapNi: 1190,
    buyback: 977,
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC ~$120M (company 2026 assumption) against ~$1.19B TTM GAAP net income; buybacks of ~8x SBC more than absorb it. Adjusted EPS runs well above GAAP because hedge marks and acquisition amortization are excluded.',
  },
  debtSafety: {
    netDebt: 22976,
    ebitda: 5575,
    capexToOcf: 0.68,
    interestCoverage: 2.42,
    fy: 'FY26E',
    note: 'Adjusted EBITDA guide midpoint used; on TTM EBITDA of $4.11B leverage is ~5.6x. The $4B plant sale should lower it in 2027. Altman Z not published for it.',
  },
});
