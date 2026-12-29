import { defineStock } from './defineStock';

export const ONON = defineStock({
  ticker: 'ONON',
  name: 'On Holding AG',
  sector: 'Sportswear',
  themeColor: '#111827',
  updatedOn: '12/29',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 28.68,
  fairPriceRange: '$20.09 - $73.07',
  shares0: 334,
  rev25: 3014,
  fcfMargin25: 0.13,
  taxRate: 0.2,
  cash: 1600,
  debt: 878,
  beta: 1.6,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 1.75,  // FY26E consensus CHF 1.43 (Nov 5 2026) at my ~1.22 USD/CHF estimate; FY27E is CHF 1.70. FY26 includes US tariff refunds, so I start from FY26. Beta set below the measured 2.1
  rsRating: 64,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 20.09, targetMedian: 43.24, targetHigh: 73.07, numAnalysts: 31, asOf: 'Nov 5, 2026' },  // S&P Global consensus via stockanalysis.com

  // Reports in Swiss francs; rev25 and margins here are in CHF, EPS is converted. Q3 2026 (Nov 10,
  // 2026): sales CHF 931.4M (+17.8% constant currency), gross margin 72.6%, adj. EBITDA margin
  // 27.6%, net income CHF 162.8M (+37%). FY26: low-20% growth held, gross margin ~67.5% including
  // tariff refunds (~66% without). BEAR: growth is slowing from 30%+, the sales outlook was not
  // raised and the shares fell on the report.

  prob: [25, 50, 25],
  revGrowth: [
    [0.165, 0.1, 0.08, 0.06, 0.05],
    [0.17, 0.18, 0.15, 0.13, 0.11],
    [0.18, 0.22, 0.19, 0.16, 0.14],
  ],
  fcfMargin: [
    [0.12, 0.11, 0.11, 0.11, 0.11],
    [0.13, 0.135, 0.14, 0.145, 0.15],
    [0.135, 0.15, 0.16, 0.165, 0.17],
  ],
  exitMultiple: [8.5, 11.7, 15.0],
  epsCagr: [6, 13, 17],
  exitPE: [13, 18, 23],
  bullMaOptVal: false,
  desc: [
    'The brand cools and discounting creeps in. EPS grows ~6% and the P/E falls to 13x. 5yr target {target} ({cagr} annualized).',
    'Growth settles in the mid-teens with clothing and Asia adding to shoes. EPS compounds ~13% at 18x. 5yr target {target} ({cagr} annualized).',
    'On becomes a full sportswear brand with premium pricing. EPS compounds ~17% at 23x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: -727,
    ebitda: 696,
    fy: 'TTM Q3 2026',
    note: 'Net cash, even counting store leases as debt.',
  },
});
