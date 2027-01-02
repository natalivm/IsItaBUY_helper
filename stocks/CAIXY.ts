import { defineStock } from './defineStock';

export const CAIXY = defineStock({
  ticker: 'CAIXY',
  name: 'CaixaBank (US ADR)',
  sector: 'European Banking',
  themeColor: '#007eae',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 3.75,
  fairPriceRange: '$2.54 - $5.71',
  shares0: 21100,
  rev25: 18200,
  fcfMargin25: 0.3,
  taxRate: 0.27,
  cash: 15000,
  debt: 70000,
  beta: 0.75,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 0.347,  // FY26E €0.93 (Oct 13 2026) ÷ 3 (three ADRs per share) at ~1.12 USD/EUR; FY27E is €1.09
  rsRating: 63,  // estimated by rs_rating.py, 2026-12-31
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 2.54, targetMedian: 5.11, targetHigh: 5.71, numAnalysts: 21, asOf: 'Oct 13, 2026' },  // S&P Global consensus via stockanalysis.com

  // US-traded ADR (over the counter, thinly traded). Q3 2026
  // (Oct 30, 2026): net profit €1.76B (+21.7%, beat), lending income €2.8B (+4.6%), return on tangible
  // equity 18.8%; the 2026 goal went up to ~19%. Fees +7.2%, insurance +11.7%. Targets are the Madrid
  // consensus converted at the same rate. BEAR: customer spreads narrowed as deposit costs rose, and
  // the shares already trade near 13x earnings.

  prob: [25, 50, 25],
  revGrowth: [
    [0.05, 0.02, 0.02, 0.02, 0.02],
    [0.056, 0.08, 0.05, 0.04, 0.04],
    [0.06, 0.11, 0.06, 0.05, 0.05],
  ],
  fcfMargin: [
    [0.28, 0.27, 0.27, 0.27, 0.27],
    [0.3, 0.32, 0.33, 0.33, 0.34],
    [0.31, 0.34, 0.35, 0.36, 0.36],
  ],
  exitMultiple: [5.5, 7.2, 8.1],
  epsCagr: [3, 8, 11],
  exitPE: [8.5, 11, 12.5],
  bullMaOptVal: false,
  desc: [
    'Spanish growth slows and rates fall. EPS grows ~3% and the P/E falls to 8.5x. 5yr target {target} ({cagr} annualized).',
    'Spain keeps outgrowing Europe and fees add to lending. EPS compounds ~8% at 11x, plus a good dividend. 5yr target {target} ({cagr} annualized).',
    'High returns prove lasting. EPS compounds ~11% at 12.5x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 55000,
    ebitda: 10500,
    capexToOcf: 0.05,
    fy: 'FY26E est., USD',
    note: 'The net debt / EBITDA framework does not apply to banks, whose deposits and wholesale funding are the business itself. The figures are placeholders for context only; capital ratios are the real test.',
  },
});
