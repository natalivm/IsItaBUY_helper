import { defineStock } from './defineStock';

export const CBOE = defineStock({
  ticker: 'CBOE',
  name: 'Cboe Global Markets',
  sector: 'Financials · Exchanges & Derivatives',
  themeColor: '#10b981',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 373.37,
  fairPriceRange: '$375.78 avg',  // 13 analysts, MarketBeat, Dec 24 2026
  shares0: 104.7,         // Q3 2026 diluted; x price = ~$39.1B
  rev25: 2430,            // est. FY2025 NET revenue, backed out of FY26 consensus $2.87B at ~+18%; reported gross revenue was $4.71B
  fcfMargin25: 0.45,      // est.; operating cash flow is not in the release and swings with margin deposits
  taxRate: 0.285,         // adjusted tax guide 27.5-29.5%
  cash: 2662.6,           // corporate cash, Sep 30 2026; clearing margin deposits excluded
  debt: 1444.3,
  beta: 0.5,              // est.; published figure not looked up
  costDebt: 0.036,        // $39.6M interest over nine months on ~$1.44B
  modelType: 'EPS_PE',
  baseEps: 14.14,         // FY26E adjusted consensus (Oct 23, before Q3; range $13.84-14.36); FY25A $10.67. FY27 consensus not found
  rsRating: 93,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 30, 2026)
  // Net revenue $712.2M (+18%): Options $469.5M (+23%), N.A. Equities $113.5M
  // (+10%), Europe/APAC $73.3M (+6%), Futures $28.2M (-5%), FX $27.7M (+23%).
  // Adjusted EPS $3.63 (+36%); GAAP $4.08 includes a $71.5M gain on Cboe Australia,
  // sold to TMX on July 31. Adjusted operating margin 71.4%. 2026 guide: organic net
  // revenue growth raised to high teens, Data Vantage to mid teens, adjusted opex
  // cut to $830-845M. Canada is also being sold. Buyback capacity ~$1.0B.

  analystConsensus: { rating: 'Hold', targetAvg: 375.78, targetLow: 320, targetHigh: 450, numAnalysts: 13, asOf: 'Dec 24, 2026' },  // MarketBeat, 5 Buy / 7 Hold / 1 Sell; range $320-450, after the latest report. Before it: $288-450, median $320

  epsCagr: [2, 8, 12],    // Base: growth off a very strong volume year (+32% EPS), so high single digits rather than a repeat
  exitPE: [17, 22, 25],   // now ~26x; low 20s suits a high-quality exchange growing ~8%
  prob: [25, 50, 25],

  revGrowth: [
    [0.17, -0.02, 0.02, 0.03, 0.03],
    [0.18, 0.07, 0.07, 0.07, 0.06],  // FY26 = guide
    [0.19, 0.11, 0.10, 0.10, 0.09],
  ],
  fcfMargin: [
    [0.45, 0.42, 0.42, 0.42, 0.42],
    [0.47, 0.48, 0.48, 0.49, 0.49],
    [0.48, 0.50, 0.51, 0.52, 0.52],
  ],
  exitMultiple: [11, 15, 18],

  desc: [
    'Markets turn quiet, index-option volume falls back from this year\'s level and rivals chip at the franchise. EPS grows about 2% a year from a high base and the multiple drops to 17x. 5-yr target {target} ({cagr} annualized).',
    'Index options and short-dated contracts keep attracting users, and data revenue adds a steady layer. EPS grows about 8% a year after an unusually strong 2026, and the multiple eases to 22x. 5-yr target {target} ({cagr} annualized).',
    'Global investors adopt index options faster, trading hours extend and exits from weak markets sharpen margins. EPS compounds near 12% at a 25x multiple. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.003, 0.01, 0.015],
  ebitdaProxy: [0.66, 0.73, 0.75],
  bullMaOptVal: false,

  burry: {
    sbc: 55,                // est. at ~2% of net revenue; not in the release and not found
    gaapNi: 1560,           // est. FY26: nine months $1,162.6M plus ~$400M; includes divestiture gains
    buyback: 56,            // Q3 only; full-year figure not found
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'On an estimated SBC of ~4% of net income and a stock that has doubled in three years (~2.5x), the heuristic gives ~10%. Pristine, and it would stay so if SBC were moderately higher.',
  },

  debtSafety: {
    netDebt: -1218.3,
    ebitda: 2140,           // est. FY26: nine-month adjusted EBITDA $1,604.8M, annualized
    fy: 'FY26E',
    note: 'Corporate net cash ~$1.2B, with customer margin deposits excluded. GREEN.',
  },
});
