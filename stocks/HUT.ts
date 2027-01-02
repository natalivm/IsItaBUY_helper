import { defineStock } from './defineStock';

export const HUT = defineStock({
  ticker: 'HUT',
  name: 'Hut 8 Corp.',
  sector: 'AI Data Centers · Bitcoin Mining',
  themeColor: '#dc2626',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 51.89,
  fairPriceRange: '$90 - $275',
  shares0: 124,
  rev25: 235.12,
  fcfMargin25: -3.0,
  taxRate: 0.21,
  cash: 6990,
  debt: 7670,
  beta: 2.5,
  costDebt: 0.07,
  modelType: 'DCF_ADVANCED',
  rsRating: 46,  // estimated by rs_rating.py, 2026-12-31
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 90, targetMedian: 132, targetHigh: 275, numAnalysts: 23, asOf: 'Nov 7, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 4, 2026): revenue $71.1M, adj. EBITDA $33.0M, net income $189.5M on bitcoin
  // gains. Beacon Point Phase 2 lease signed: 352 MW, ~$9.8B, ~$655M average annual NOI. AI
  // leases now total ~$26.6B; first halls due Q2 2027 (River Bend), Q3 2027 and Q2 2028.
  // Buyback authorization raised to $1.0B. FY26E revenue $298M, FY27E $582M.
  // Cash is $6.6B incl. restricted build cash, plus Hut 8's bitcoin marked near $46,500. Debt is
  // the last total found ($7.67B), so Phase 2 financing is still to come. The rent ramp and
  // FCF path from 2028 are my estimates; beta is set at 2.5 (measured 5.9 reflects bitcoin).

  prob: [30, 45, 25],
  revGrowth: [
    [0.2, 0.7, 1.2, 0.5, 0.03],
    [0.27, 0.95, 1.5, 0.45, 0.05],
    [0.3, 1.05, 1.7, 0.6, 0.12],
  ],
  fcfMargin: [
    [-3, -6, -1.8, 0.35, 0.42],
    [-3, -6, -1.7, 0.4, 0.5],
    [-3, -6, -1.6, 0.42, 0.52],
  ],
  exitMultiple: [11, 14, 16],
  ebitdaProxy: [0.6, 0.74, 0.78],
  bullMaOptVal: false,
  desc: [
    'Halls are delivered late or cost more, financing for Beacon Point is expensive, and bitcoin stays weak. 5yr target {target} ({cagr} annualized).',
    'River Bend and both Beacon Point phases are delivered broadly on time, so rent is most of the business by 2029. Heavy project debt takes a large share of the value. 5yr target {target} ({cagr} annualized).',
    'The sites under exclusivity are leased on similar terms and financing gets cheaper once rent is flowing. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 680,
    ebitda: -789,
    fy: 'Sep 30 2026 est.',
    note: 'Debt is the last total found, set against $6.6B of mostly restricted build cash plus bitcoin. Net debt will rise as that cash is spent on construction.',
  },
});
