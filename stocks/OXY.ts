import { defineStock } from './defineStock';

export const OXY = defineStock({
  ticker: 'OXY',
  name: 'Occidental Petroleum',
  sector: 'Oil & Gas Producer',
  themeColor: '#c41230',
  updatedOn: '12/24',
  lastReportTag: 'Q2 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 52.54,
  fairPriceRange: '$60 - $82',  // stockanalysis, Oct 21 2026 (before Q3); average $70.54
  shares0: 1000,  // 999.6M (stockanalysis, Oct 2026); basic, Berkshire warrants not included
  rev25: 21590,  // FY2025; revGrowth[0] = FY26 (consensus $27.9B, Oct 2026)
  fcfMargin25: 0.17,
  taxRate: 0.24,
  cash: 4150,  // Jun 30 2026
  debt: 14630,  // Jun 30 2026; a Nov 2026 headline puts debt at ~$10B after Q3
  beta: 0.9,  // est.: published 5Y beta of 0.25 is unusable
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 4.57,  // NORMALIZED: average of FY25 actual $2.21 and FY26E consensus $6.93 (range $5.55-8.55). FY26 is inflated by the 2026 oil spike. FY27 consensus not found; forward P/E of 10.5 implied ~$6.1 NTM in October
  rsRating: 80,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 60, targetMedian: 70, targetHigh: 82, numAnalysts: 27 },  // stockanalysis, Oct 21 2026

  // DATA AS OF Q2 2026. Q3 was reported Nov 9 2026 but the release was not opened, so
  // the tag stays at Q2. Headline only: debt cut to ~$10B, Q3 cash flow $4.1B.
  // TTM to Jun 30: revenue $23.9B, net income $6.54B, EPS $6.51, EBITDA $13.7B,
  // OCF $11.0B, capex $6.45B, FCF $4.5B. TTM net income may include gains on asset
  // sales (not checked), so it is not used in the valuation. Refresh after Q4.

  epsCagr: [-2, 4, 9],  // Base: interest savings from debt paydown and modest volume growth
  exitPE: [9, 12.5, 15],  // 12.5 = mid-cycle multiple, below the integrated majors for higher oil sensitivity
  prob: [25, 50, 25],

  revGrowth: [
    [0.27, -0.25, -0.06, 0.01, 0.02],
    [0.29, -0.14, -0.05, 0.02, 0.03],
    [0.31, -0.03, 0.02, 0.04, 0.04],
  ],
  fcfMargin: [
    [0.16, 0.06, 0.05, 0.06, 0.07],
    [0.18, 0.13, 0.12, 0.13, 0.14],
    [0.2, 0.19, 0.18, 0.19, 0.2],
  ],
  exitMultiple: [3.5, 4.5, 5.5],
  ebitdaProxy: [0.45, 0.52, 0.56],

  desc: [
    'Oil falls back below its 2025 level and Permian drilling only holds output flat. Normalized EPS shrinks slightly and the market pays 9x. 5yr target {target} ({cagr} annualized).',
    'Oil settles between its 2025 and 2026 levels. Lower interest costs and steady Permian volumes lift normalized EPS ~4% a year at a 12.5x multiple. 5yr target {target} ({cagr} annualized before the dividend).',
    'Oil stays high for years, debt nearly disappears and cash turns to buybacks and preferred redemptions. Normalized EPS grows ~9% a year and earns 15x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 200,
    gaapNi: 6540,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is est. and buybacks were not found; the share count rose ~1.8% over the year. TTM net income may include asset-sale gains.',
  },
  debtSafety: {
    netDebt: 10480,
    ebitda: 13720,
    fy: 'TTM Q2 2026',
    note: 'About 0.8x net debt to EBITDA at elevated earnings, and lower since. On mid-cycle earnings leverage would be higher.',
  },
});
