import { defineStock } from './defineStock';

export const FINMY = defineStock({
  ticker: 'FINMY',
  name: 'Leonardo S.p.A. (US ADR)',
  sector: 'Aerospace & Defense',
  themeColor: '#b91c1c',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 32.51,
  fairPriceRange: '$30.8 - $45.9',
  shares0: 1156,
  rev25: 21840,
  fcfMargin25: 0.05,
  taxRate: 0.24,
  cash: 2100,
  debt: 5800,
  beta: 0.75,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 1.35,  // FY26E €2.41 (Oct 9 2026) ÷ 2 (two ADRs per share) at ~1.12 USD/EUR; FY27E is €2.89
  rsRating: 92,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 30.8, targetMedian: 38.6, targetHigh: 45.9, numAnalysts: 19, asOf: 'Oct 9, 2026' },  // S&P Global consensus via stockanalysis.com

  // US-traded ADR (over the counter, thinly traded). Nine
  // months 2026: orders €23.3B (+28%), backlog above €60B, revenue €15.3B (+14%), EBITA €1.30B (+38%),
  // adj. net profit €812M (+74%). FY26 orders raised to ~€29.5B; the rest held (EBITA ~€2.21B, free cash
  // flow ~€1.37B). Bought Iveco's defense arm for €1.6B. Targets are the Milan consensus converted
  // at the same rate. BEAR: the unchanged profit guide disappointed, and a peace deal would hit
  // European defense shares.

  prob: [25, 50, 25],
  revGrowth: [
    [0.12, 0.05, 0.04, 0.04, 0.04],
    [0.135, 0.11, 0.09, 0.08, 0.07],
    [0.14, 0.13, 0.12, 0.11, 0.09],
  ],
  fcfMargin: [
    [0.05, 0.045, 0.045, 0.045, 0.045],
    [0.062, 0.065, 0.07, 0.075, 0.08],
    [0.063, 0.075, 0.08, 0.085, 0.09],
  ],
  exitMultiple: [8.5, 11.7, 14.3],
  epsCagr: [5, 14, 18],
  exitPE: [13, 18, 22],
  bullMaOptVal: false,
  desc: [
    'European budgets slip or a peace deal cools demand. EPS grows ~5% and the P/E falls to 13x. 5yr target {target} ({cagr} annualized).',
    'The backlog converts and margins keep rising. EPS compounds ~14% at 18x. 5yr target {target} ({cagr} annualized).',
    'Europe rearms faster and its space and air-defense work scales. EPS compounds ~18% at 22x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 3724,
    ebitda: 2990,
    fy: 'Q3 2026, USD est.',
    note: 'Net debt €3.33B at September after the Iveco Defence deal, about 1.2x; guided down to ~€2.2B by year-end. EBITDA is my estimate.',
  },
});
