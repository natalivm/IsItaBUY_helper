import { defineStock } from './defineStock';

export const HESAF = defineStock({
  ticker: 'HESAF',
  name: 'Hermès International (US OTC)',
  sector: 'Luxury Goods',
  themeColor: '#e35205',
  updatedOn: '01/02',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 1257.65,
  fairPriceRange: '$1308 - $2240',
  shares0: 104.7,
  rev25: 17920,
  fcfMargin25: 0.3,
  taxRate: 0.29,
  cash: 14060,
  debt: 2600,
  beta: 1.0,
  costDebt: 0.03,
  modelType: 'EPS_PE',
  baseEps: 49.4,  // FY26E €44.10 (Oct 15 2026) at ~1.12 USD/EUR; the US line is the ordinary share; FY27E is €48.66
  rsRating: 52,  // estimated by rs_rating.py, 2026-12-31
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 1308, targetMedian: 1859, targetHigh: 2240, numAnalysts: 23, asOf: 'Oct 15, 2026' },  // S&P Global consensus via stockanalysis.com

  // Ordinary share as quoted over the counter in the US, where few shares trade. FY26E
  // revenue €16.7B (+4.6%), EPS €44.10 (+2%); FY27E €48.66 (+10%). About $11.5B net cash and operating
  // margins above 40%. Based on October consensus. Targets are the Paris consensus converted at the
  // same rate. BEAR: growth has slowed to mid-single digits and it still trades near 28x earnings.
  // Morgan Stanley lists it among names it doubts.

  prob: [25, 50, 25],
  revGrowth: [
    [0.04, 0.04, 0.04, 0.04, 0.04],
    [0.046, 0.077, 0.08, 0.08, 0.08],
    [0.05, 0.09, 0.1, 0.1, 0.1],
  ],
  fcfMargin: [
    [0.28, 0.28, 0.28, 0.28, 0.28],
    [0.3, 0.31, 0.32, 0.32, 0.33],
    [0.31, 0.33, 0.34, 0.35, 0.35],
  ],
  exitMultiple: [13.7, 18.2, 21.4],
  epsCagr: [5, 10, 12],
  exitPE: [21, 28, 33],
  bullMaOptVal: false,
  desc: [
    'Even the wealthiest customers slow down. EPS grows ~5% and the P/E falls to 21x. 5yr target {target} ({cagr} annualized).',
    'Waiting lists and price rises restore steady growth. EPS compounds ~10% at 28x. 5yr target {target} ({cagr} annualized).',
    'New workshops ease supply and Asia recovers. EPS compounds ~12% at 33x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: -11460,
    ebitda: 8060,
    fy: 'TTM, USD',
    note: 'Large net cash position.',
  },
});
