import { defineStock } from './defineStock';

export const CDNS = defineStock({
  ticker: 'CDNS',
  name: 'Cadence Design Systems, Inc.',
  sector: 'Chip Design Software',
  themeColor: '#e11d48',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 268.19,
  fairPriceRange: '$300 - $470',
  shares0: 274.4,
  rev25: 5300,
  fcfMargin25: 0.3,
  taxRate: 0.165,
  cash: 1540,
  debt: 2810,
  beta: 1.11,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 8.4,  // FY26 guide midpoint $8.37-8.43 (raised Oct 26 2026); FY27E consensus $9.73
  rsRating: 56,  // estimated by rs_rating.py, 2026-12-31
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 300, targetMedian: 420, targetHigh: 470, numAnalysts: 25, asOf: 'Oct 27, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 26, 2026): revenue $1.633B (+22%), non-GAAP EPS $2.11, non-GAAP operating
  // margin 44.1% (47.6% a year ago). Backlog $8.2B. Core EDA +20%, IP +24%, system design +30%.
  // FY26 outlook raised a third time to 21% growth and $8.37-8.43 EPS. $2.5B added to buyback.
  // The stock fell 13.9% on Dec 22 2026, its worst day since 2008, after an OpenAI chip-design demo and
  // a chip export bill; guidance did not change. Exit multiples are set lower for that risk.
  // BEAR: part of the growth is acquired, and margins are lower than last year.

  prob: [25, 50, 25],
  revGrowth: [
    [0.21, 0.08, 0.07, 0.07, 0.06],
    [0.21, 0.13, 0.12, 0.11, 0.1],
    [0.215, 0.15, 0.15, 0.14, 0.13],
  ],
  fcfMargin: [
    [0.28, 0.28, 0.28, 0.28, 0.28],
    [0.29, 0.31, 0.32, 0.33, 0.34],
    [0.3, 0.33, 0.35, 0.36, 0.37],
  ],
  exitMultiple: [13.0, 18.2, 22.8],
  epsCagr: [8, 14, 17],
  exitPE: [20, 28, 35],
  bullMaOptVal: false,
  desc: [
    'Chip start-ups slow, AI tools commoditize part of the flow and China tightens again. EPS grows ~8% and the P/E falls to 20x. 5yr target {target} ({cagr} annualized).',
    'Every new custom chip needs these tools and backlog keeps growing. EPS compounds ~14% and the P/E eases to 28x, well below its recent range. 5yr target {target} ({cagr} annualized).',
    'System design and AI-driven verification widen the market. EPS compounds ~17% at 35x. 5yr target {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 560,
    gaapNi: 1380,
    buyback: 1600,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026 est.',
    overstatementPct: 40,
    overstatementSource: 'estimated',
    note: 'SBC is my estimate from $144.8M in Q3 annualized; buyback annualizes the $400M quarter. Naive SBC/NI is ~40%; the stock has roughly held its level over three years, so no amplifier is applied.',
  },

  debtSafety: {
    netDebt: 1270,
    ebitda: 2220,
    fy: 'TTM Q3 2026',
    note: 'Net debt about 0.6x EBITDA after acquisitions. Comfortable.',
  },
});
