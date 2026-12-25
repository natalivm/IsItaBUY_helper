import { defineStock } from './defineStock';

export const ALOY = defineStock({
  ticker: 'ALOY',
  name: 'REalloys',
  sector: 'Rare Earths & Magnets',
  themeColor: '#7c3aed',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 4.62,
  fairPriceRange: '$9.00 avg',  // 3 analysts, MarketBeat, Dec 24 2026
  analystConsensus: { rating: 'Buy', targetAvg: 9, numAnalysts: 3, asOf: 'Dec 24, 2026' },  // MarketBeat, 1 Strong Buy / 2 Buy, after the latest report. Before it: $16-18, median $17
  shares0: 90,  // 69.05M Q3 weighted average + ~30% allowance (est.) for stock pay and future share sales; warrants not disclosed
  rev25: 0.8,  // FY2025; revGrowth[0] = FY26 (nine months $1.92M)
  fcfMargin25: -12,  // est.: TTM Jun 2026 -$22.6M FCF / $1.87M revenue
  taxRate: 0.21,          // est. statutory
  cash: 116.2,  // Sep 30 2026
  debt: 0.61,  // stockanalysis (Oct 27 2026); release says virtually debt-free
  beta: 1.38,
  costDebt: 0.08,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (mid-November 2026 release): revenue $0.4M, net loss $30.5M, of which $25.3M
  // was stock pay. Nine-month operating cash use $23.4M. Holds rights to ~80% of output
  // from the SRC plant in Canada: neodymium metal access from Q1 2027, separated heavy
  // oxides from Q3 2027, dysprosium and terbium metal in H1 2028. ~$56M of SRC spending
  // still committed through 2028, which management funds from cash. The 2030 magnet
  // plant is a design target and is not financed. FY27 revenue consensus $29.4M (July).

  // Paths past FY26 are assumptions; base lands well short of the 2030 magnet target.
  revGrowth: [
    [2.0, 4.0, 1.5, 0.5, 0.25],
    [2.0, 7.3, 2.5, 0.86, 0.38],
    [2.1, 11, 3.5, 1.1, 0.55],
  ],
  fcfMargin: [
    [-3.3, -3.5, -1.3, -0.25, 0.02],
    [-3.3, -2.25, -0.64, -0.1, 0.08],
    [-3.0, -1.6, -0.35, 0.0, 0.12],
  ],
  exitMultiple: [8, 11, 14],
  ebitdaProxy: [0.12, 0.2, 0.24],
  prob: [45, 40, 15],
  desc: [
    'Trials at the partner plant drag on and the first metal sales are small. Cash goes to commitments and overhead, and the large magnet plant never gets funded. 5yr target {target} ({cagr} annualized).',
    'Neodymium metal sales begin next year and heavy rare earth metals follow in 2028. A mid-sized niche supplier emerges, though not the full magnet business in the plans. 5yr target {target} ({cagr} annualized).',
    'Defense buyers pay a premium for non-Chinese heavy rare earth metals and fund part of the expansion. The metal lines fill and a first magnet line follows. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 139.2,             // nine months to Sep 30 2026
    gaapNi: -174.1,         // nine months to Sep 30 2026
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Stock pay of $139M in nine months is most of the loss and dwarfs revenue. Loss-making, so 100% is a placeholder, but the dilution is real.',
  },

  debtSafety: {
    netDebt: -115.59,
    ebitda: -192,
    fy: 'Q3 2026',
    note: 'Net cash of about $116M with almost no debt (GREEN). About half of it is already committed to the partner plant through 2028.',
  },
});
