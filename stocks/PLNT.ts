import { defineStock } from './defineStock';

export const PLNT = defineStock({
  ticker: 'PLNT',
  name: 'Planet Fitness, Inc.',
  sector: 'Gyms · Franchising',
  themeColor: '#a21caf',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 54.23,
  fairPriceRange: '$49.2 - $106',
  shares0: 74.5,
  rev25: 1240,
  fcfMargin25: 0.16,
  taxRate: 0.26,
  cash: 515,
  debt: 2540,
  beta: 0.98,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 3.25,  // FY26 guide of ~6% growth on $3.07 (reiterated Nov 5 2026); FY27E $3.66 predates the report
  rsRating: 85,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 49.2, targetMedian: 62, targetHigh: 106, numAnalysts: 18, asOf: 'Oct 14, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 5, 2026): revenue $360.0M (+9%), system same-club sales +1.5%, adj. EBITDA
  // $146.2M, adj. EPS $0.83 (from $0.80). ~21.5M members, 2,962 clubs. FY26: revenue ~+8%, adj.
  // EBITDA ~+6.5%, adj. EPS ~+6%, same-club sales 1.5-2%. Reviewing a sale of its own US clubs to
  // franchisees; bought a 25-club Portuguese chain. New $500M buyback. BEAR: same-club growth has
  // fallen sharply. Morgan Stanley lists it among names it doubts.

  prob: [25, 50, 25],
  revGrowth: [
    [0.08, 0.04, 0.03, 0.03, 0.03],
    [0.08, 0.07, 0.07, 0.06, 0.06],
    [0.085, 0.09, 0.09, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.15, 0.14, 0.14, 0.14, 0.14],
    [0.16, 0.17, 0.18, 0.19, 0.2],
    [0.165, 0.19, 0.2, 0.21, 0.22],
  ],
  exitMultiple: [7.8, 10.4, 13.0],
  epsCagr: [3, 9, 12],
  exitPE: [12, 16, 20],
  bullMaOptVal: false,
  desc: [
    'Member growth stalls and franchisees slow openings. EPS grows ~3% and the P/E falls to 12x. 5yr target {target} ({cagr} annualized).',
    'Same-club sales stay low single digit while openings and buybacks add the rest. EPS compounds ~9% at 16x. 5yr target {target} ({cagr} annualized).',
    'Selling its own clubs funds large buybacks and pricing works. EPS compounds ~12% at 20x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 2025,
    ebitda: 581,
    capexToOcf: 0.48,
    interestCoverage: 3.2,
    altmanZ: 1.38,
    fy: 'Q3 2026',
    note: 'About 3.5x EBITDA excluding leases, through fixed-rate securitized debt typical of franchise companies. It still fails this framework\'s stricter tests.',
  },
});
