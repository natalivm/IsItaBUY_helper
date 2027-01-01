import { defineStock } from './defineStock';

export const SCGLY = defineStock({
  ticker: 'SCGLY',
  name: 'Société Générale (US ADR)',
  sector: 'European Banking',
  themeColor: '#e4002b',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 14.87,
  fairPriceRange: '$16.3 - $23.1',
  shares0: 3750,
  rev25: 30520,
  fcfMargin25: 0.22,
  taxRate: 0.23,
  cash: 20000,
  debt: 200000,
  beta: 1.26,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 1.79,  // FY26E €7.98 (Sep 23 2026) ÷ 5 (one ADR is a fifth of a share) at ~1.12 USD/EUR; FY27E is €9.19
  rsRating: 76,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 16.3, targetMedian: 20.1, targetHigh: 23.1, numAnalysts: 20, asOf: 'Sep 23, 2026' },  // S&P Global consensus via stockanalysis.com

  // US-traded ADR (over the counter, thinly traded). Q3 2026
  // (Oct 29, 2026): net income €1.89B (+24%), return on tangible equity 13.0% against a ~11% FY26
  // target; nine-month revenue +4.1% and costs -3.2%. Tangible book €76.4 a share. Targets are the
  // Paris consensus converted at the same rate. BEAR: Morgan Stanley likes it, but French politics and
  // bank taxes weigh, and part of the profit is trading income.

  prob: [25, 50, 25],
  revGrowth: [
    [0.02, 0.01, 0.01, 0.01, 0.01],
    [0.024, 0.034, 0.03, 0.03, 0.03],
    [0.03, 0.045, 0.04, 0.04, 0.04],
  ],
  fcfMargin: [
    [0.18, 0.17, 0.17, 0.17, 0.17],
    [0.2, 0.21, 0.22, 0.22, 0.22],
    [0.21, 0.23, 0.24, 0.24, 0.25],
  ],
  exitMultiple: [3.9, 5.2, 6.2],
  epsCagr: [1, 8, 11],
  exitPE: [6, 8, 9.5],
  bullMaOptVal: false,
  desc: [
    'French politics, taxes and weaker trading undo the progress. EPS grows ~1% and the P/E falls to 6x. 5yr target {target} ({cagr} annualized).',
    'Cost cuts and French retail repair continue. EPS compounds ~8% at 8x, plus dividends. 5yr target {target} ({cagr} annualized).',
    'Returns hold in the mid-teens and the discount to peers closes. EPS compounds ~11% at 9.5x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 180000,
    ebitda: 11000,
    capexToOcf: 0.05,
    fy: 'FY26E est., USD',
    note: 'The net debt / EBITDA framework does not apply to banks, whose deposits and wholesale funding are the business itself. The figures are placeholders for context only; capital ratios are the real test.',
  },
});
