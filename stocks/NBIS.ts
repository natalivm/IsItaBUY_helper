import { defineStock } from './defineStock';

export const NBIS = defineStock({
  ticker: 'NBIS',
  name: 'Nebius Group',
  sector: 'AI Cloud Infrastructure',
  themeColor: '#c8e63c',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 95.17,
  fairPriceRange: '$84 - $380, median $234',  // 22 analysts, stockanalysis.com, Nov 2026
  shares0: 340,  // 292.9M outstanding + ~16% est. for converts, RSUs and the ATM program. Nasdaq shares, 1:1, USD reporter
  rev25: 529.8,  // FY2025A; revGrowth[0] = FY26, guide low end of $3.0-3.4B
  fcfMargin25: -6.95,  // FY2025: FCF -$3,681M
  taxRate: 0.2,
  cash: 7430,  // Sep 30 2026
  debt: 16100,  // total debt incl. leases (stockanalysis, Dec 2026)
  beta: 2.5,  // est.; measured 5Y 1.66 spans the pre-relisting business
  costDebt: 0.07,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 25,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',  // AI cloud is ~99% of revenue; RS < 30 switches the rating boost off anyway
  analystConsensus: { rating: 'Buy', targetLow: 84, targetMedian: 234, targetHigh: 380, numAnalysts: 22 },  // stockanalysis.com, Nov 2026

  // Q3 2026 (reported Nov 12, 2026): revenue $980.8M (+571%), incl. ~$325M non-recurring
  // asset-light revenue; adj. EBITDA $465.8M (47%); RPO $38.7B; contracted power above 4 GW.
  // FY26 guide cut to the low end of $3.0-3.4B on data-center delays; capex ~$27B. First
  // 2027 outlook: revenue $12-13B, capex $40-45B with 75-85% covered by prepayments and
  // asset-backed financing, pre-tax breakeven by Q4 2027. FY26 consensus revenue $3.16B, EPS
  // -$1.12 (pre-cut); FY27 consensus not found. FCF paths are my estimates; year 1 holds
  // only Q4 2026. Equity stakes in other businesses are not valued here.

  prob: [30, 45, 25],
  revGrowth: [
    [4.7, 2.6, 0.45, 0.15, 0.08],
    [4.75, 3.05, 0.85, 0.3, 0.15],
    [4.9, 3.2, 0.95, 0.35, 0.2],
  ],  // Base FY27 ~$12.3B, inside the $12-13B outlook
  fcfMargin: [
    [-3, -0.7, 0.05, 0.18, 0.2],
    [-3, -1.8, -0.3, 0.12, 0.18],
    [-3, -1.8, -0.3, 0.12, 0.22],
  ],
  exitMultiple: [6, 7.5, 8.5],
  ebitdaProxy: [0.52, 0.54, 0.57],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'Site delays persist, prepayments slow and management cuts the build to what is already contracted. Revenue lands far below plan while debt stays. 5-yr target: {target} ({cagr} annualized).',
    'The 2027 revenue outlook is met and growth continues as new sites open, but every dollar of it is bought with capital. Dilution and interest take most of the value created. 5-yr target: {target} ({cagr} annualized).',
    'Prepaid contracts fund most of the build, software raises margins above plain GPU rental and new power arrives on time. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 189,
    gaapNi: 42,
    epsBasis: 'GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Net income is positive only through non-operating gains; the business loses money at the operating line and SBC is several times net income. Capped at 100%.',
  },
  debtSafety: {
    netDebt: 8670,
    ebitda: 612,
    capexToOcf: 3.45,
    interestCoverage: -1.21,
    altmanZ: 1.39,
    fy: 'TTM Q3 2026',
    note: 'Capex is over 3x an operating cash flow that is itself inflated by customer prepayments. TTM EBITDA lags a fast-growing run rate. RED.',
  },
});
