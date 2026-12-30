import { defineStock } from './defineStock';

export const H = defineStock({
  ticker: 'H',
  name: 'Hyatt Hotels Corporation',
  sector: 'Hotels',
  themeColor: '#9f1239',
  updatedOn: '12/30',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 180.82,
  fairPriceRange: '$168 - $231',
  shares0: 94.2,
  rev25: 7100,
  fcfMargin25: 0.08,
  taxRate: 0.25,
  cash: 800,
  debt: 4400,
  beta: 1.4,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 3.98,  // FY26E consensus (Dec 17 2026); FY27E $4.98
  rsRating: 89,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 168, targetMedian: 208, targetHigh: 231, numAnalysts: 25, asOf: 'Dec 17, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 29, 2026): revenue per room +7.2% (US +8.2%), adj. EBITDA $295M (+19% excluding
  // sold hotels), adj. EPS $1.27, pipeline ~158,000 rooms (+12%). FY26: revenue per room +5.0-5.5%,
  // adj. EBITDA $1.17-1.20B, FCF $580-630M, ~6% room growth. BEAR: trailing room growth is only 3.8%,
  // and the P/E is far above the market's.

  prob: [25, 50, 25],
  revGrowth: [
    [0.0, 0.04, 0.04, 0.04, 0.04],
    [0.002, 0.082, 0.07, 0.07, 0.06],
    [0.01, 0.1, 0.09, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.07, 0.07, 0.07, 0.08, 0.08],
    [0.085, 0.09, 0.1, 0.11, 0.12],
    [0.09, 0.1, 0.12, 0.13, 0.14],
  ],
  exitMultiple: [14.3, 18.2, 21.4],
  epsCagr: [8, 16, 19],
  exitPE: [22, 28, 33],
  bullMaOptVal: false,
  desc: [
    'Luxury travel cools and the multiple follows. EPS grows ~8% and the P/E falls to 22x. 5yr target {target} ({cagr} annualized).',
    'The shift to fees continues and high-end travel holds. EPS compounds ~16% as the P/E eases to 28x. 5yr target {target} ({cagr} annualized).',
    'Openings speed up and the market values it like Hilton. EPS compounds ~19% at 33x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 3600,
    ebitda: 1185,
    capexToOcf: 0.35,
    interestCoverage: 1.71,
    altmanZ: 1.47,
    fy: 'Q3 2026',
    note: 'About 3.0x the FY26 adj. EBITDA guide. Trailing GAAP interest cover is low because of transaction costs around the Playa deal.',
  },
});
