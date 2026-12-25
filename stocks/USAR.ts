import { defineStock } from './defineStock';

export const USAR = defineStock({
  ticker: 'USAR',
  name: 'USA Rare Earth',
  sector: 'Rare Earths & Magnets',
  themeColor: '#dc2626',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 6.09,
  fairPriceRange: '$21 - $45',  // stockanalysis.com, 9 analysts (Oct 2026). Stale: predates Q3 and the December share sale
  analystConsensus: { rating: 'Strong Buy', targetLow: 21, targetMedian: 34, targetHigh: 45, numAnalysts: 9 },  // stockanalysis.com (Oct 2026). Stale: predates Q3 and the December share sale
  shares0: 495,  // 375.3M (stockanalysis, Dec 6 2026) + 55.4M sold Dec 14 + ~15% allowance (est.) for equity the Commerce deal requires
  rev25: 1.64,  // FY2025; revGrowth[0] = FY26
  fcfMargin25: -28.6,  // TTM: -$463.0M FCF / $16.2M revenue
  taxRate: 0.21,          // est. statutory
  cash: 1200,  // management pro forma after the December sale ($1,091M cash at Sep 30 + ~$285M net, less Q4 spending)
  debt: 671.14,  // stockanalysis (Dec 6 2026): notes, royalty obligations and leases
  beta: 2.99,
  costDebt: 0.07,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 9, 2026): revenue $3.0M, operating loss $141.4M, adjusted EPS
  // -$0.44. Owns the Serra Verde mine in Brazil: 4,000 t/yr targeted by Q2 2027 (later
  // than planned), 6,400 t/yr by end-2027, with a 15-year take-or-pay buyer and price
  // floor. Q4 volume guide: at least 325 tonnes at ~$43/kg (floor) to ~$97/kg (market).
  // Dec 14, 2026: sold ~55.4M shares at $5.42 ($300M) for a $650M 2027 spending plan.
  // The same filing warns that plan does not fully match its ~$1.6B Commerce funding
  // deal, which could be declared in default. Nothing has been drawn, so none is
  // assumed here. Consensus: revenue $369M in 2027, $1.24B in 2028.

  // Base runs well below that consensus: floor-to-market prices on 6,400 t give only
  // ~$275-620M from the mine. FY26E ~$33M (est.). Cash already reflects most Q4 spend.
  revGrowth: [
    [18, 4.0, 0.9, 0.3, 0.1],
    [19, 6.6, 1.2, 0.45, 0.25],
    [20, 9.0, 1.7, 0.5, 0.28],
  ],
  fcfMargin: [
    [-1.5, -4.5, -1.2, -0.15, 0.08],
    [-1.5, -3.2, -0.73, 0.05, 0.17],
    [-1.4, -2.4, -0.35, 0.14, 0.23],
  ],
  exitMultiple: [9, 13, 16],
  ebitdaProxy: [0.2, 0.32, 0.38],
  prob: [40, 40, 20],
  // Bear: the operating path alone leaves little or nothing for shareholders. Equity still
  // trades as an option, so $150M is added (est.), sized only to keep the bear above zero.
  driverOverrides: [{ maOptVal: 150 }, {}, {}],
  desc: [
    'The mine ramps late, rare earth prices drift to the floor and the government deal falls away. Construction uses up the cash and new shares fill the gap at low prices. 5yr target {target} ({cagr} annualized).',
    'Serra Verde reaches its planned rate a little late and the magnet lines fill over several years. Revenue becomes substantial, but heavy spending and new shares dilute the benefit. 5yr target {target} ({cagr} annualized).',
    'The mine and magnet plants ramp on time while prices stay well above the floor. Government money arrives after all and limits further share sales. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 18,
    gaapNi: -284,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the owner-earnings framework breaks down. Stock compensation is small next to the cash burn; dilution comes from share sales instead.',
  },

  debtSafety: {
    netDebt: -528.86,
    ebitda: -150,
    fy: 'Q3 2026',
    note: 'Net cash today (GREEN by the rule), but next year\'s spending plan is larger than that cushion and a government funding deal is at risk of default.',
  },
});
