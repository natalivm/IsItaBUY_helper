import { defineStock } from './defineStock';

export const BKR = defineStock({
  ticker: 'BKR',
  name: 'Baker Hughes Company',
  sector: 'Energy Technology',
  themeColor: '#059669',
  updatedOn: '12/30',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 49.14,
  fairPriceRange: '$51 - $85',
  shares0: 993,
  rev25: 27730,
  fcfMargin25: 0.1,
  taxRate: 0.22,
  cash: 5380,
  debt: 18260,
  beta: 1.1,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 2.5,  // FY26E consensus (Dec 11 2026); FY27E $2.79
  rsRating: 62,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 51, targetMedian: 70, targetHigh: 85, numAnalysts: 25, asOf: 'Dec 11, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 27, 2026): orders $10.8B (+31%), revenue $8.0B (+14%), adj. EPS $0.70, adj.
  // EBITDA $1.42B, FCF $769M. Industrial & Energy Technology orders $5.9B (+42%), backlog $39.4B.
  // Chart Industries closed Jul 16 for ~$14B in cash, so debt went from $6.1B to $18.3B. 2026-28
  // industrial order target raised above $50B. BEAR: EPS falls this year on Chart's interest cost.

  prob: [25, 50, 25],
  revGrowth: [
    [0.065, 0.05, 0.03, 0.03, 0.02],
    [0.069, 0.109, 0.07, 0.06, 0.05],
    [0.075, 0.13, 0.09, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.09, 0.08, 0.08, 0.08, 0.08],
    [0.1, 0.1, 0.105, 0.11, 0.115],
    [0.1, 0.11, 0.12, 0.125, 0.13],
  ],
  exitMultiple: [9.1, 11.7, 13.7],
  epsCagr: [5, 10, 13],
  exitPE: [14, 18, 21],
  bullMaOptVal: false,
  desc: [
    'Oilfield spending falls and Chart takes longer to pay off. EPS grows ~5% and the P/E falls to 14x. 5yr target {target} ({cagr} annualized).',
    'Gas turbines, LNG and Chart carry growth while debt comes down. EPS compounds ~10% at 18x. 5yr target {target} ({cagr} annualized).',
    'Power demand keeps orders above revenue and margins expand. EPS compounds ~13% at 21x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 12890,
    ebitda: 5020,
    capexToOcf: 0.28,
    interestCoverage: 4.96,
    altmanZ: 1.62,
    fy: 'TTM Q3 2026',
    note: 'About 2.6x trailing EBITDA, which includes only one quarter of Chart. It was near zero before the deal, and cash flow should bring it down.',
  },
});
