import { defineStock } from './defineStock';

export const CPAY = defineStock({
  ticker: 'CPAY',
  name: 'Corpay',
  sector: 'Financials · Business Payments',
  themeColor: '#e4572e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 470.85,
  fairPriceRange: '$494.06 avg',  // 16 analysts, MarketBeat, Dec 18 2026; the last full range was $390-536 in Oct, before Q3 (Redburn has since set $568)
  shares0: 63.97,         // stockanalysis, Dec 2026; x price = ~$30.1B
  rev25: 4530,            // FY2025A; revGrowth[0] = FY26 (guide $5.34-5.36B, +18%, includes Alpha acquired in Q4 2025)
  fcfMargin25: 0.25,      // est. from TTM FCF $1.33B / $5.23B; FY25 figure not found
  taxRate: 0.25,          // est.
  cash: 3073,             // unrestricted, Sep 30 2026; restricted client cash of $6.34B excluded
  debt: 8933,             // notes and credit lines, Sep 30 2026; excludes the $2.3B receivables securitization
  beta: 0.87,
  costDebt: 0.05,         // est.
  modelType: 'EPS_PE',
  baseEps: 28,            // FY26 adjusted guide $27.90-28.10 (the Oct consensus of $27.41 predates the raise; MarketBeat's $26.55 on Dec 18 is below the guide, so on another basis); FY27E ~$31.57 (Oct), +13%
  rsRating: 93,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Revenue $1,381.9M (+18%, organic +11%): Corporate Payments +18% organic,
  // Vehicle +8%, Lodging +3%. Adjusted EPS $7.54 (+32%), GAAP $5.66, adjusted
  // EBITDA $793.8M (57.4%). FY26 raised: revenue $5.34-5.36B, adjusted EPS
  // $27.90-28.10. Q4 ~$1.37B / $7.65. Bought back $1.85B in nine months. Sold
  // PayByPhone in March; maintenance business held for sale, proceeds to cut debt.
  // Street after the print (Dec 18): Moderate Buy (16), average target $494.06.

  analystConsensus: { rating: 'Buy', targetAvg: 494.06, numAnalysts: 16, asOf: 'Dec 18, 2026' },  // MarketBeat, after the latest report. Before it: $390-536, median $455

  epsCagr: [5, 12, 16],   // Base: FY27 near consensus (+13%), fading to ~11%: ~8-9% revenue plus buybacks
  exitPE: [11, 15, 19],   // now ~17x; a levered ~10% grower with fuel and FX exposure
  prob: [25, 50, 25],

  revGrowth: [
    [0.18, 0.05, 0.04, 0.04, 0.04],
    [0.181, 0.09, 0.09, 0.08, 0.08],  // FY26 = guide
    [0.182, 0.12, 0.11, 0.11, 0.10],
  ],
  fcfMargin: [
    [0.25, 0.23, 0.22, 0.22, 0.22],
    [0.25, 0.27, 0.28, 0.28, 0.29],
    [0.26, 0.29, 0.31, 0.32, 0.33],
  ],
  exitMultiple: [8, 11, 13],

  desc: [
    'Corporate payments growth fades as banks and software rivals fight for the same accounts, while fleet cards slowly lose ground to electric vehicles. EPS grows about 5% a year and the multiple drops to 11x. 5-yr target {target} ({cagr} annualized).',
    'Corporate payments stays the growth engine, vehicle payments grows in the single digits and free cash flow goes to buybacks and debt. EPS compounds near 12% from the 2026 guide and the multiple slips to 15x. 5-yr target {target} ({cagr} annualized).',
    'Cross-border and payables keep growing at a high-teens pace, asset sales simplify the mix and buybacks stay heavy. EPS compounds near 16% and the market pays 19x. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.015, 0.03, 0.04],
  ebitdaProxy: [0.52, 0.57, 0.60],
  bullMaOptVal: false,

  burry: {
    sbc: 124,               // est.: $92.9M over nine months, annualized
    gaapNi: 1230,           // TTM to Sep 30 2026
    buyback: 1850,          // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is ~10% of GAAP net income and buybacks are many times larger, so the heuristic lands near zero; set at 5%. Adjusted EPS also excludes acquisition amortization, which is the bigger gap to GAAP.',
  },

  debtSafety: {
    netDebt: 5860,
    ebitda: 2970,
    capexToOcf: 0.13,       // $196M / $1.53B TTM
    interestCoverage: 5.83,
    altmanZ: 1.57,          // client balances depress the Z-Score of a payments company
    fy: 'TTM Q3 2026',
    note: 'Corporate net debt is just under 2.0x EBITDA, so GREEN by a hair. Counting the $2.3B receivables securitization it is ~2.7x, and the Z-Score would then make it RED.',
  },
});
