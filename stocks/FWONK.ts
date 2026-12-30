import { defineStock } from './defineStock';

export const FWONK = defineStock({
  ticker: 'FWONK',
  name: 'Formula One Group (Liberty Media)',
  sector: 'Sports & Media Rights',
  themeColor: '#e10600',
  updatedOn: '12/30',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 112.48,
  fairPriceRange: '$113 - $140',
  shares0: 251,
  rev25: 4480,
  fcfMargin25: 0.17,
  taxRate: 0.2,
  cash: 2339,
  debt: 5529,
  beta: 0.85,
  costDebt: 0.05,
  modelType: 'DCF_ADVANCED',
  rsRating: 94,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 113, targetMedian: 125, targetHigh: 140, numAnalysts: 17, asOf: 'Dec 11, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 5, 2026): Formula 1 revenue $1.115B (+28%, seven races against six) and adj. profit
  // $338M (+44%); MotoGP revenue $111M (-34%, two fewer races). Total debt $5.5B, net leverage 3.0x.
  // The Saudi race could not be held in April. ~$1.1B of buyback authorized but unused since August.
  // FY26E EPS $1.69, FY27E $1.92 non-GAAP. DCF because purchase accounting distorts EPS.
  // BEAR: conflict in the Gulf threatens some of the best-paying races.

  prob: [25, 50, 25],
  revGrowth: [
    [0.055, 0.06, 0.04, 0.04, 0.04],
    [0.063, 0.113, 0.07, 0.07, 0.06],
    [0.065, 0.13, 0.09, 0.09, 0.08],
  ],
  fcfMargin: [
    [0.15, 0.15, 0.15, 0.15, 0.15],
    [0.16, 0.18, 0.19, 0.2, 0.21],
    [0.17, 0.2, 0.21, 0.22, 0.23],
  ],
  exitMultiple: [14, 19, 22],
  ebitdaProxy: [0.23, 0.27, 0.29],
  bullMaOptVal: false,
  desc: [
    'More races are lost and media renewals disappoint. 5yr target {target} ({cagr} annualized).',
    'A full calendar returns in 2027 and rights fees step up as contracts renew, while MotoGP recovers slowly. 5yr target {target} ({cagr} annualized).',
    'US media rights and sponsors grow faster and MotoGP is rebuilt on the same plan. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 3190,
    ebitda: 1063,
    capexToOcf: 0.1,
    interestCoverage: 2.27,
    fy: 'Q3 2026',
    note: 'Company-reported net leverage of 3.0x (Formula 1 2.1x, MotoGP 4.7x). Interest cover on GAAP profit is thin because of purchase amortization.',
  },
});
