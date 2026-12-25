import { defineStock } from './defineStock';

export const DLO = defineStock({
  ticker: 'DLO',
  name: 'dLocal',
  sector: 'Financials · Emerging-Market Payments',
  themeColor: '#6366f1',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 12.94,
  fairPriceRange: '$18.80 avg',  // MarketBeat consensus, Nov 29 2026 (headline figure), after the latest report
  shares0: 296,           // Class A + B diluted, est. from Q3 net income $68.0M / $0.23; count not in the release. Ordinary shares, not ADSs; reports in USD
  rev25: 1090,            // FY2025A; revGrowth[0] = FY26 (consensus $1.59B, +46%; nine months $1,133.6M, +50%)
  fcfMargin25: 0.14,      // est.; FY25 figure not found
  taxRate: 0.15,          // est.
  cash: 536.9,            // corporate cash only, Sep 30 2026; ~$497M of merchant funds excluded
  debt: 163.5,            // financial liabilities, including a $150M loan signed in August
  beta: 1.2,              // est.; published figure not looked up
  costDebt: 0.07,         // est.
  modelType: 'EPS_PE',    // revenue is reported gross of pass-through costs, so margins on it say little
  baseEps: 0.85,          // FY26E consensus (range $0.80-0.91); nine months GAAP $0.56. FY27E $1.13 (+33%)
  rsRating: 78,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 12, 2026)
  // Payment volume $18.3B (+77%), revenue $398.0M (+41%), gross profit $132.0M
  // (+28%), operating profit $76.2M (+37%), net income $68.0M (+31%), EPS $0.23.
  // FY26 guide: volume +60-70%, gross profit +25-30%, operating profit +27.5-32.5%
  // (tracking the lower part of that range). Take rate keeps falling: volume grows
  // far faster than gross profit. Bought back $120.1M under a $300M program and paid
  // $57.2M of dividends in nine months.

  analystConsensus: { rating: 'Buy', targetLow: 15, targetMedian: 19, targetHigh: 21, numAnalysts: 10 },  // stockanalysis.com, Oct 23 2026, before the latest report. After it: average $18.80 (MarketBeat, Nov 29); rating not seen

  epsCagr: [4, 15, 22],   // Base: FY27 +22%, below the +33% consensus because operating profit is tracking low in its range, fading to ~10%
  exitPE: [9, 14, 18],    // now ~15x; emerging-market risk and a shrinking take rate cap the multiple
  prob: [30, 45, 25],

  revGrowth: [
    [0.44, 0.15, 0.08, 0.06, 0.05],
    [0.45, 0.26, 0.20, 0.16, 0.13],
    [0.46, 0.32, 0.26, 0.22, 0.18],
  ],
  fcfMargin: [
    [0.13, 0.11, 0.10, 0.10, 0.10],
    [0.14, 0.14, 0.14, 0.14, 0.14],
    [0.15, 0.15, 0.16, 0.16, 0.16],
  ],
  exitMultiple: [6, 10, 13],

  desc: [
    'Large merchants push fees down faster than volume grows, and a currency or capital-control shock in a key market hits profit. EPS grows about 4% a year and the multiple falls to 9x. 5-yr target {target} ({cagr} annualized).',
    'Volume keeps growing quickly, but the take rate keeps shrinking, so profit grows far slower than payments. EPS compounds near 15%, starting below consensus and fading, at a 14x multiple. 5-yr target {target} ({cagr} annualized).',
    'New markets and products steady the take rate, and operating leverage turns volume growth into profit. EPS compounds near 22% and the market pays 18x. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0.01, 0.02],
  ebitdaProxy: [0.14, 0.18, 0.21],
  bullMaOptVal: false,

  burry: {
    sbc: 23,                // est.: $17.4M over nine months, annualized
    gaapNi: 233,            // est. FY26: nine months $164.7M plus a Q4 equal to Q3
    buyback: 120,
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is ~10% of net income and buybacks are ~5x SBC, so the heuristic lands near zero; set at 5%. Pristine.',
  },

  debtSafety: {
    netDebt: -373.4,
    ebitda: 300,            // est. FY26: operating profit ~$270M plus D&A
    fy: 'FY26E',
    note: 'Corporate net cash ~$0.37B, with merchant funds excluded. GREEN. Some cash sits in countries where moving it out can be slow.',
  },
});
