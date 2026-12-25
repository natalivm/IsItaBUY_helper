import { defineStock } from './defineStock';

export const MGNI = defineStock({
  ticker: 'MGNI',
  name: 'Magnite',
  sector: 'Advertising Technology · Sell-Side Platform',
  themeColor: '#4f46e5',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 33.27,
  fairPriceRange: '$31.00 avg',  // MarketBeat consensus, Nov 22 2026 (headline figure), after the latest report
  analystConsensus: { rating: 'Strong Buy', targetLow: 21, targetMedian: 28, targetHigh: 43, numAnalysts: 15 },  // stockanalysis.com, Oct 21 2026, before the latest report. After it: average $31.00 (MarketBeat, Nov 22); rating not seen
  shares0: 143.42,  // basic (stockanalysis, Oct 2026); Q3 diluted average 150.8M
  rev25: 713.95,  // FY2025 GAAP revenue $714.0M; revGrowth[0] = FY26 (est. +11%; pre-Q3 consensus $761M is below the new guide)
  fcfMargin25: 0.22,  // est.; TTM FCF $215.8M on $742.0M was flattered by working capital
  taxRate: 0.25,
  cash: 392.9,  // Sep 30 2026
  debt: 349.9,  // Sep 30 2026: $346.3M LT + $3.6M current; $205.1M of converts repaid this year
  beta: 2.32,
  costDebt: 0.07,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.17,  // est. FY2026 non-GAAP: $0.72 in nine months + about $0.45 implied by the Q4 guide. Published consensus $1.10 predates the raise; FY27E was $1.32
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Revenue $204.2M (+14%), contribution ex-TAC $200.6M (+20%): CTV $105.4M
  // (+39%), DV+ $95.3M (+5%). GAAP net income $34.0M (+70%), non-GAAP EPS $0.33
  // vs $0.20, adjusted EBITDA $83.4M (42% margin vs 34%), helped by political
  // ads. GUIDE: Q4 ex-TAC $227-233M; FY26 ex-TAC growth raised to ~17%, EBITDA
  // growth ~30%, margin ~38.5%, FCF growth >60%. FY27: ex-TAC growth about 10%
  // reported (above 15% ex-political), margin at least 38.5%, excluding any
  // upside from Google ad-tech remedies.

  epsCagr: [3, 13, 19],  // year one gives about $1.32, matching the last FY27 consensus and the FY27 guide (10% growth at a flat margin)
  exitPE: [10, 18, 23],  // ~28x today; 18x on EPS that leaves out heavy SBC, for a cyclical ad-tech name
  prob: [25, 50, 25],
  revGrowth: [
    [0.1, 0.03, 0.02, 0.03, 0.03],
    [0.11, 0.1, 0.12, 0.1, 0.09],
    [0.115, 0.15, 0.17, 0.14, 0.13],
  ],
  fcfMargin: [
    [0.18, 0.14, 0.13, 0.13, 0.13],
    [0.2, 0.21, 0.22, 0.23, 0.23],
    [0.22, 0.24, 0.26, 0.27, 0.28],
  ],
  exitMultiple: [7, 11, 14],

  desc: [
    'The 2026 political boost drops out, large streaming partners bring ad selling in house and buyers route around exchanges. EPS barely grows and the multiple falls to 10x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Connected TV keeps taking share while the web and display business grows slowly. EPS follows the 2027 guide and then compounds at about 13% overall, with the multiple settling at 18x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Court remedies loosen the Google grip on publisher ad tools, and programmatic live sports accelerates CTV. EPS compounds at about 19% and the stock holds 23x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.005, 0.01],
  ebitdaProxy: [0.28, 0.38, 0.43],
  bullMaOptVal: false,

  burry: {
    sbc: 73,  // est. annualized from $55.8M in nine months
    gaapNi: 100,  // est. FY26: $57.8M in nine months + about $42M in Q4; TTM $166.9M appears to include a one-off
    buyback: 55.6,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is about 73% of estimated GAAP net income, and the stock is up over 3x in three years (2.5x amplifier), which caps the estimate at 100%. Non-GAAP EPS leaves this cost out. Tragic.',
  },

  debtSafety: {
    netDebt: -43.0,
    ebitda: 300,  // est. FY26 adjusted: guided margin ~38.5% on about $781M ex-TAC
    fy: 'FY26E',
    note: 'Net cash of about $43M after repaying the convertible notes (Step 1 GREEN). A term loan of about $350M remains.',
  },
});
