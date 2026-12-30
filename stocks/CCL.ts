import { defineStock } from './defineStock';

export const CCL = defineStock({
  ticker: 'CCL',
  name: 'Carnival Corporation',
  sector: 'Cruises',
  themeColor: '#0b3d91',
  updatedOn: '12/30',
  lastReportTag: 'Q4 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 29.85,
  fairPriceRange: '$28.7 - $43',
  shares0: 1340,
  rev25: 26620,
  fcfMargin25: 0.115,
  taxRate: 0.03,
  cash: 1220,
  debt: 23000,
  beta: 1.9,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 2.5,  // FY27 guide (Nov 2027) given Dec 18 2026, up from $2.28 in FY26. It assumes no buybacks. Beta set below the measured 2.4
  rsRating: 94,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 28.7, targetMedian: 33, targetHigh: 43, numAnalysts: 29, asOf: 'Oct 14, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q4 FY26 (Dec 18, 2026): FY26 revenue $27.7B and adj. net income over $3.1B, both records. FY27
  // guide: adj. EPS $2.50 (+10%), net yields +2.8%, capacity +0.5%. Debt cut by $3.6B this year to $23B;
  // net debt 3.1x EBITDA, target 2.75x. Dividend up a third; ~$14B to be returned over four years.
  // Two-thirds of 2027 is booked at record prices. BEAR: Middle East conflict, fuel prices and weak
  // consumer confidence; Q2 costs jump on dry-dock work. The guide was below the old $2.57 consensus.

  prob: [25, 50, 25],
  revGrowth: [
    [0.04, 0.0, 0.01, 0.02, 0.02],
    [0.042, 0.031, 0.04, 0.04, 0.04],
    [0.045, 0.05, 0.06, 0.05, 0.05],
  ],
  fcfMargin: [
    [0.09, 0.07, 0.08, 0.09, 0.1],
    [0.115, 0.1, 0.11, 0.12, 0.125],
    [0.12, 0.12, 0.13, 0.14, 0.145],
  ],
  exitMultiple: [5.2, 7.2, 9.1],
  epsCagr: [2, 8, 12],
  exitPE: [8, 11, 14],
  bullMaOptVal: false,
  desc: [
    'Fuel stays high and bookings soften. EPS grows ~2% and the P/E falls to 8x. 5yr target {target} ({cagr} annualized).',
    'Few new ships keep prices firm while debt falls. EPS compounds ~8% at 11x, plus a rising dividend. 5yr target {target} ({cagr} annualized).',
    'Buybacks add to steady pricing and the market pays more for a safer company. EPS compounds ~12% at 14x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 21800,
    ebitda: 7290,
    capexToOcf: 0.54,
    interestCoverage: 3.73,
    altmanZ: 1.42,
    fy: 'FY26',
    note: 'Company figure is 3.1x adj. EBITDA, down from 3.4x a year ago and heading to 2.75x. Capital-heavy, so the follow-up tests still fail.',
  },
});
