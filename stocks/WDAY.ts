import { defineStock } from './defineStock';

export const WDAY = defineStock({
  ticker: 'WDAY',
  name: 'Workday, Inc.',
  sector: 'Enterprise Software · HR & Finance',
  themeColor: '#f38b00',
  updatedOn: '12/30',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-27',
  currentPrice: 167.72,
  fairPriceRange: '$92 - $275',
  shares0: 238,
  rev25: 9552,
  fcfMargin25: 0.28,
  taxRate: 0.19,
  cash: 5643,
  debt: 5462,
  beta: 1.03,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 11.09,  // FY27E (Jan 2027) consensus from Oct 16 2026. Q3 beat it and the margin guide rose to 31.5%, so this is slightly low; FY28E $13.24
  rsRating: 82,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'falling',
  aiImpact: 'DISRUPTION_RISK',
  analystConsensus: { rating: 'Hold', targetLow: 92, targetMedian: 210, targetHigh: 275, numAnalysts: 42, asOf: 'Oct 16, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 FY27 (Nov 24, 2026): revenue $2.705B (+11.2%), subscription +12.8%, 12-month backlog +12.3%,
  // non-GAAP operating margin 31.4%, non-GAAP EPS $2.82 (from $2.32). FY27: subscription revenue
  // $9.958B, margin 31.5%. $3.67B of buybacks in nine months. BEAR: Q4 subscription growth is guided
  // to 10%, and fewer office workers means fewer paid seats. Morgan Stanley lists it among names
  // it doubts. The consensus rating is split: 19 buys, 20 holds, 3 sells.

  prob: [30, 45, 25],
  revGrowth: [
    [0.115, 0.06, 0.05, 0.05, 0.04],
    [0.117, 0.104, 0.09, 0.08, 0.07],
    [0.12, 0.12, 0.11, 0.1, 0.1],
  ],
  fcfMargin: [
    [0.28, 0.27, 0.26, 0.26, 0.26],
    [0.29, 0.3, 0.31, 0.31, 0.32],
    [0.3, 0.32, 0.33, 0.34, 0.35],
  ],
  exitMultiple: [5.9, 9.1, 12.3],
  epsCagr: [6, 11, 14],
  exitPE: [9, 14, 19],
  bullMaOptVal: false,
  desc: [
    'AI agents cut office headcount and seat counts with it. EPS grows ~6% and the P/E falls to 9x. 5yr target {target} ({cagr} annualized).',
    'Growth drifts to high single digits while margins and buybacks lift earnings. EPS compounds ~11% at 14x. 5yr target {target} ({cagr} annualized).',
    'Workday sells its own agents on top of HR and finance data. EPS compounds ~14% at 19x. 5yr target {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 1730,
    gaapNi: 1240,
    buyback: 4900,
    epsBasis: 'NON_GAAP',
    fy: 'TTM est.',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $1.30B over nine months is larger than GAAP net income, so the overstatement caps at 100%. Buybacks run at almost 3x SBC and are shrinking the share count.',
  },

  debtSafety: {
    netDebt: -181,
    ebitda: 1710,
    fy: 'Q3 FY27',
    note: 'Slight net cash even after $3.7B of buybacks this year.',
  },
});
