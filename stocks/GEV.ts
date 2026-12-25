import { defineStock } from './defineStock';

export const GEV = defineStock({
  ticker: 'GEV',
  name: 'GE Vernova',
  sector: 'Power & Grid Equipment',
  themeColor: '#005e60',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 813.74,
  fairPriceRange: '$940 - $1,450',  // stockanalysis, Nov 1 2026 (after Q3); average $1,112 from 37 analysts by mid-December
  shares0: 268,  // Q3 2026 diluted, implied by $1,289M net income / $4.81 (263.3M outstanding)
  rev25: 38070,  // FY2025; revGrowth[0] = FY26 (guide $46.5-47.5B)
  fcfMargin25: 0.1,
  taxRate: 0.22,
  cash: 16360,  // stockanalysis; company states $16.8B at Sep 30 2026
  debt: 3750,
  beta: 1.19,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 15.62,  // FY2026E adjusted EPS consensus (range $13.23-18.29; FY25 $16.67). FY27 consensus not found; forward P/E of 34.7 implies ~$23.6 NTM
  rsRating: 69,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // the Q3 release does not break out data-center orders; TAILWIND would tip HOLD to BUY
  nextEarningsOn: '2027-01-27',  // stockanalysis
  analystConsensus: { rating: 'Strong Buy', targetLow: 940, targetMedian: 1200, targetHigh: 1450, numAnalysts: 38 },  // stockanalysis, Nov 1 2026

  // Q3 2026 (reported Oct 28, 2026)
  // Orders $29.3B (+96% organic), revenue $12.6B (+27%), adjusted EBITDA margin 15.4%,
  // diluted EPS $4.81, FCF $5.4B. Backlog $197B. Gas backlog plus slots 116-122 GW.
  // FY26 guide raised: revenue $46.5-47.5B, margin 13.5-14.5%, FCF $16-17B.
  // FCF is swollen by customer deposits, so EPS is the cleaner basis for value.
  // TTM GAAP net income ($10.4B) includes a $3,992M Prolec GE remeasurement gain and
  // $366M on Proficy. Wind: 9M EBITDA loss $585M. Buying Trench Group for ~$9.0B,
  // close expected late 2027. Buyback authorization raised to $20B.

  epsCagr: [14, 25, 31],  // Base: FY27 near the ~$23.6 implied, then ~19% a year. Consensus 3-year growth ~31%
  exitPE: [20, 26, 31],  // Down from ~35x NTM: a premium industrial multiple once the order boom has slowed
  prob: [25, 50, 25],

  revGrowth: [
    [0.23, 0.1, 0.08, 0.05, 0.03],
    [0.23, 0.14, 0.13, 0.11, 0.09],
    [0.24, 0.18, 0.16, 0.14, 0.12],
  ],
  fcfMargin: [
    [0.34, 0.12, 0.1, 0.09, 0.09],
    [0.35, 0.18, 0.17, 0.17, 0.17],
    [0.35, 0.24, 0.22, 0.22, 0.22],
  ],
  exitMultiple: [13, 18, 22],
  ebitdaProxy: [0.15, 0.22, 0.26],

  desc: [
    'Gas turbine orders peak as data-center power plans are cut back, customer deposits shrink and wind keeps losing money. EPS compounds at ~14% from a low base and the multiple falls to 20x. 5yr target {target} ({cagr} annualized).',
    'The backlog converts at much better prices, so margins rise sharply in 2027 and growth then settles to a high-teens rate. The multiple compresses to 26x as the order boom matures. 5yr target {target} ({cagr} annualized).',
    'Turbine slots sell out into the next decade at rising prices, grid equipment grows with the Trench acquisition and wind returns to profit. EPS compounds at ~31% and the stock holds 31x. 5yr target {target} ({cagr} annualized).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 300,
    gaapNi: 10370,
    buyback: 5400,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC and buybacks are est. (9M shareholder returns were $5.7B including dividends). GAAP net income is inflated by about $4.4B of one-time gains. SBC is small either way.',
  },
  debtSafety: {
    netDebt: -12610,
    ebitda: 5050,
    fy: 'TTM Q3 2026',
    note: 'Net cash of ~$12.6B, much of it customer deposits. The ~$9B Trench purchase will use a large part in 2027.',
  },
});
