import { defineStock } from './defineStock';

export const EXTR = defineStock({
  ticker: 'EXTR',
  name: 'Extreme Networks',
  sector: 'Enterprise Networking',
  themeColor: '#7e22ce',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 32.99,
  fairPriceRange: '$33.86 avg',  // MarketBeat consensus, Nov 9 2026 (headline figure), after the latest report
  shares0: 134.7,  // Q1 FY27 diluted; 130.5M outstanding
  rev25: 1280,  // FY2026 (Jun 2026); revGrowth[0] = FY2027
  fcfMargin25: 0.075,  // FY26 FCF $95M
  taxRate: 0.21,  // est.
  cash: 244.5,  // Sep 30 2026
  debt: 200,  // gross debt, Sep 30 2026; excludes leases
  beta: 1.76,
  costDebt: 0.065,  // est.
  modelType: 'EPS_PE',  // the Street values it on non-GAAP EPS
  baseEps: 1.37,  // FY27 guide $1.35-1.39, raised past the $1.31 consensus; FY28E $1.52 (older, +16% then)
  rsRating: 95,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI-driven revenue is broken out

  // Q1 FY27 (reported Oct 28, 2026): revenue $341.1M (+10%), SaaS ARR $264.7M
  // (+22%). Non-GAAP GM 62.6%, operating margin 17.4%, EPS $0.33 vs $0.22;
  // GAAP $0.12. FCF $38.6M, buyback $25M at $29.62. Q2 GUIDE: revenue
  // $345.8-350.8M, EPS $0.32-0.34. FY27: revenue $1,402-1,412M, EPS $1.35-1.39,
  // GAAP EPS $0.77-0.83.

  analystConsensus: { rating: 'Strong Buy', targetLow: 28, targetMedian: 34, targetHigh: 38, numAnalysts: 8 },  // stockanalysis.com, Sep 21 2026, before the latest report. After it: average $33.86 (MarketBeat, Nov 9); rating not seen
  epsCagr: [1, 10, 15],  // Base: ~+12% in FY28, then high single digits as recurring revenue grows
  exitPE: [12, 18, 22],  // mature networking vendor with a growing subscription base
  prob: [25, 50, 25],
  // Base: FY27 guide $1,402-1,412M
  revGrowth: [
    [0.09, 0.02, 0, 0.02, 0.02],
    [0.1, 0.08, 0.07, 0.06, 0.05],
    [0.105, 0.11, 0.1, 0.09, 0.08],
  ],
  // est.
  fcfMargin: [
    [0.08, 0.08, 0.08, 0.09, 0.09],
    [0.1, 0.12, 0.13, 0.14, 0.15],
    [0.11, 0.14, 0.16, 0.18, 0.19],
  ],
  exitMultiple: [8, 12, 15],
  ebitdaProxy: [0.13, 0.2, 0.24],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Larger rivals bundle and discount, companies delay network upgrades, and component costs squeeze margins. Earnings stand still and the multiple returns to its old range. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Steady share gains and subscription growth carry sales up at a mid to high single-digit pace while margins edge higher. The multiple eases from its current elevated level. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Disruption at merged competitors sends more customers its way and the cloud platform lifts recurring revenue. Margins expand and the higher multiple mostly holds. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 86,  // est.: $21.5M in Q1 FY27 x 4
    gaapNi: 108,  // est. FY27: GAAP EPS guide midpoint $0.80 x 134.7M shares
    buyback: 100,  // est.: $25M in Q1 x 4
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is ~80% of GAAP profit; ~1.5x amplifier on a stock up ~1.9x in three years reaches the 100% cap. Buybacks roughly match SBC, so they mostly offset dilution.',
  },
  debtSafety: {
    netDebt: -44.5,
    ebitda: 83.2,  // FY26
    fy: 'Q1 FY27',
    note: 'Small net cash position. GREEN on step 1; interest coverage was a modest 4.6x in FY26.',
  },
});
