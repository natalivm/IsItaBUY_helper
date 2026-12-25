import { defineStock } from './defineStock';

export const CVLT = defineStock({
  ticker: 'CVLT',
  name: 'Commvault',
  sector: 'Software · Data Protection & Cyber Resilience',
  themeColor: '#d8232a',
  updatedOn: '12/24',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 184.79,
  fairPriceRange: '$178.06 avg',  // MarketBeat consensus, Dec 22 2026 (headline figure); the last full range was $130-200 on Oct 19, before Q2
  analystConsensus: { rating: 'Buy', targetAvg: 178.06, numAnalysts: 18, asOf: 'Dec 23, 2026' },  // MarketBeat, after the latest report. Before it: rating: 'Buy', targetLow: 130, targetMedian: 160, targetHigh: 200, numAnalysts: 19 
  shares0: 42.2,  // diluted, Q2 FY27; basic 41.3M
  rev25: 1180,  // FY26 (Mar 2026); revGrowth[0] = FY27E, consensus $1.31B
  fcfMargin25: 0.2,  // est.; FY27 guide $255-265M is ~20%
  taxRate: 0.21,  // est., US statutory
  cash: 897,  // Sep 30 2026
  debt: 883,  // convertible notes, net
  beta: 1.0,  // est., not found
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 5.45,  // FY27E consensus, non-GAAP (Oct 19 2026; FY26 $4.35), first half $2.80. FY+1 consensus: not found (paywalled)
  rsRating: 94,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI revenue figure in the release

  // Q2 FY27 (reported Oct 27, 2026): revenue $312.4M (+13%), subscription ARR $1,104M (+20%),
  // SaaS revenue +33%, non-GAAP EPS $1.38, GAAP $0.69. First-half FCF $122M, buybacks $118M.
  // GUIDE: Q3 subscription revenue $293-297M; FY27 subscription ARR $1,205-1,215M, EBIT
  // margin 21-21.5%, FCF $255-265M. Nov 13: CFO Merrill leaving, interim CFO from Dec 1,
  // guidance reaffirmed. Street after the print (Dec 22): average target $178.06.

  epsCagr: [5, 14, 19],  // base: ~11% revenue as SaaS grows, margin into the mid 20s, small buyback
  exitPE: [14, 22, 27],  // 22x for ~10% year-5 growth with mostly recurring revenue; today ~34x
  prob: [25, 50, 25],
  revGrowth: [
    [0.11, 0.07, 0.06, 0.05, 0.04],
    [0.11, 0.12, 0.11, 0.1, 0.09],
    [0.12, 0.15, 0.15, 0.14, 0.12],
  ],
  fcfMargin: [
    [0.195, 0.18, 0.18, 0.18, 0.18],
    [0.2, 0.21, 0.22, 0.23, 0.24],
    [0.205, 0.23, 0.25, 0.27, 0.28],
  ],
  exitMultiple: [10, 15, 19],
  ebitdaProxy: [0.2, 0.26, 0.3],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Rubrik and Cohesity win more replacement deals and term licenses shrink. Growth slows to mid single digits while SaaS hosting costs hold margins back. 5-yr target: {target} ({cagr} annualized).',
    'Subscription ARR eases from about twenty percent to low double digits as SaaS becomes most of new business. Margins widen and EPS grows around 14%, against a lower multiple. 5-yr target: {target} ({cagr} annualized).',
    'Cyber recovery becomes a standard budget line and Commvault holds its own against newer rivals. ARR growth stays in the high teens with rising margins. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 142,
    gaapNi: 101,
    buyback: 236,
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC, net income and buyback annualized from six months (est.). SBC is above GAAP net income. Tragic.',
  },
  debtSafety: {
    netDebt: -14,
    ebitda: 289,
    fy: 'FY27E',
    note: 'Convertible notes are fully covered by cash, leaving about $14M net cash. EBITDA est.: EBIT guide plus D&A, before SBC. Step 1 GREEN.',
  },
});
