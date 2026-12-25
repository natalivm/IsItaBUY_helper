import { defineStock } from './defineStock';

export const CVX = defineStock({
  ticker: 'CVX',
  name: 'Chevron',
  sector: 'Integrated Oil & Gas',
  themeColor: '#0054a4',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 209.73,
  fairPriceRange: '$202 - $272',  // stockanalysis, Nov 23 2026; average $242.54
  shares0: 1950,  // stockanalysis, Dec 2026
  rev25: 184650,  // FY2025; revGrowth[0] = FY26 (consensus $250.2B)
  fcfMargin25: 0.15,
  taxRate: 0.27,
  cash: 12800,  // Sep 30 2026
  debt: 33530,
  beta: 0.49,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 12.8,  // NORMALIZED: average of FY25 actual $7.29 and FY26E consensus $18.34 (range $16.40-20.78). FY26 is inflated by the 2026 oil and refining spike. FY27 consensus not found; forward P/E of 10.9 implies ~$18.5 NTM
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  nextEarningsOn: '2027-01-29',  // stockanalysis
  analystConsensus: { rating: 'Buy', targetLow: 202, targetMedian: 243.5, targetHigh: 272, numAnalysts: 26 },  // stockanalysis, Nov 23 2026

  // Q3 2026 (reported Oct 30, 2026)
  // Reported earnings $9.9B, return on capital employed 18% (release headline).
  // TTM to Sep 30: revenue $227.2B, net income $27.0B, EPS $13.62, EBITDA $58.1B,
  // OCF $52.0B, capex $17.9B, FCF $34.1B. Full release not opened, so segment detail
  // and capex guidance are not recorded here.

  epsCagr: [1, 6, 9],  // From the normalized base: Hess and Permian volumes plus buybacks
  exitPE: [11, 14, 16],  // 14 = mid-cycle multiple on normalized earnings, same as XOM
  prob: [25, 50, 25],

  revGrowth: [
    [0.33, -0.22, -0.05, 0.01, 0.02],
    [0.36, -0.12, -0.04, 0.02, 0.03],
    [0.37, -0.02, 0.02, 0.03, 0.03],
  ],
  fcfMargin: [
    [0.14, 0.07, 0.06, 0.07, 0.07],
    [0.15, 0.11, 0.1, 0.11, 0.11],
    [0.16, 0.14, 0.14, 0.15, 0.15],
  ],
  exitMultiple: [4.5, 6, 7],
  ebitdaProxy: [0.2, 0.24, 0.27],

  desc: [
    'Oil drops back below its 2025 level as supply returns and refining margins normalize fast. Normalized EPS barely grows and the market pays 11x. 5yr target {target} ({cagr} annualized before the dividend).',
    'The 2026 spike fades but earnings settle well above 2025, supported by Guyana barrels from Hess and lower capital needs. Normalized EPS grows ~6% a year at a 14x multiple. 5yr target {target} ({cagr} annualized before the dividend).',
    'Oil supply stays tight and Guyana and the Permian deliver growing free cash flow into larger buybacks. Normalized EPS grows ~9% a year and earns 16x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 300,
    gaapNi: 26980,
    buyback: 10000,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC and buybacks are est. (figures not found). The share count rose ~10% over the year from shares issued for Hess. SBC is immaterial against ~$27B of net income. Pristine.',
  },
  debtSafety: {
    netDebt: 20730,
    ebitda: 58090,
    fy: 'TTM Q3 2026',
    note: 'About 0.4x net debt to EBITDA at elevated earnings; still under 1x on mid-cycle earnings.',
  },
});
