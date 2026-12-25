import { defineStock } from './defineStock';

export const XOM = defineStock({
  ticker: 'XOM',
  name: 'Exxon Mobil',
  sector: 'Integrated Oil & Gas',
  themeColor: '#d8232a',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 160.16,
  fairPriceRange: '$162 - $213',  // stockanalysis, Dec 18 2026; average $183.57
  shares0: 4080,  // stockanalysis, Nov 2026
  rev25: 323910,  // FY2025; revGrowth[0] = FY26 (consensus $436.4B)
  fcfMargin25: 0.11,
  taxRate: 0.27,
  cash: 12150,  // Sep 30 2026
  debt: 34250,
  beta: 0.4,  // est.: published 5Y beta of 0.14 is unusable
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 10.2,  // NORMALIZED: average of FY25 actual $6.99 and FY26E consensus $13.49 (range $12.63-14.38). FY26 is inflated by the 2026 oil and refining spike. FY27 consensus not found; forward P/E of 11.4 implies ~$14.1 NTM
  rsRating: 89,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 162, targetMedian: 182, targetHigh: 213, numAnalysts: 27 },  // stockanalysis, Dec 18 2026

  // Q3 2026 (reported Oct 30, 2026)
  // GAAP earnings $15.4B ($3.72/share), adjusted $17.5B ($4.23) vs $3.52 in Q2; the
  // gap is mostly $2.5B of timing effects. Nine months adjusted EPS $9.82 vs $5.19.
  // Adjusted by segment (Q2 in brackets): Upstream $7.3B ($9.2B), Energy Products
  // $9.1B ($4.1B), Chemicals $0.7B ($1.2B), Specialty $1.3B ($1.0B).
  // Production 4.50 Mboe/d, flat on Q2; nine months 4.53 vs 4.65 a year earlier.
  // Operating cash flow $25.7B, FCF $19.1B, cash capex $7.0B. Returned $9.4B: $4.3B
  // dividends, $5.1B buybacks; $20B of buybacks planned for 2027. Dividend $1.07.
  // Cost savings since 2019 now $16.9B. Net debt $22.1B, down nearly $11B this year.
  // TTM: revenue $388.2B, net income $40.6B, EBITDA $78.0B, FCF $43.0B.
  // Bear point: refining more than doubled while Upstream and Chemicals fell, so the
  // quarter leans on the least durable profit. That supports a normalized baseEps.
  // Sources: 8-K Ex. 99.1 (SEC); stockanalysis for TTM. Call not read (only a page
  // that comes back empty), and 2027 capex guidance is not in the release.

  epsCagr: [1, 6, 9],  // From the normalized base: volume growth, cost savings and ~3-4% a year of buybacks
  exitPE: [11, 14, 16],  // 14 = mid-cycle multiple on normalized earnings
  prob: [25, 50, 25],

  revGrowth: [
    [0.33, -0.22, -0.05, 0.01, 0.02],
    [0.35, -0.12, -0.04, 0.02, 0.03],
    [0.36, -0.02, 0.02, 0.03, 0.03],
  ],
  fcfMargin: [
    [0.1, 0.05, 0.05, 0.05, 0.05],
    [0.11, 0.09, 0.08, 0.09, 0.09],
    [0.12, 0.11, 0.11, 0.12, 0.12],
  ],
  exitMultiple: [4.5, 6, 7],
  ebitdaProxy: [0.14, 0.18, 0.21],

  desc: [
    'Supply returns, oil falls back below its 2025 level and refining margins collapse from record highs. Normalized EPS barely grows and the market pays 11x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Refining earned more than drilling last quarter, which is unlikely to last. The 2026 spike fades and earnings return to a mid-cycle level that is higher than 2025, helped by low-cost barrels and buybacks. Normalized EPS grows ~6% a year at a 14x multiple. 5yr target {target} ({cagr} annualized before the dividend).',
    'Supply stays tight for years, refining stays above normal and new projects lift margins. Normalized EPS grows ~9% a year and earns 16x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 600,
    gaapNi: 40620,
    buyback: 20000,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is est. Buybacks run at about $20B a year ($5.1B in Q3, $20B planned for 2027). SBC is immaterial against ~$40.6B of net income. Pristine.',
  },
  debtSafety: {
    netDebt: 22100,
    ebitda: 77960,
    fy: 'TTM Q3 2026',
    note: 'About 0.3x net debt to EBITDA at elevated earnings; still well under 1x on mid-cycle earnings.',
  },
});
