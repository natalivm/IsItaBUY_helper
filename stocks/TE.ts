import { defineStock } from './defineStock';

export const TE = defineStock({
  ticker: 'TE',
  name: 'T1 Energy',
  sector: 'Solar · US Module & Cell Manufacturing',
  themeColor: '#f59e0b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 0.53,
  fairPriceRange: '$6.83 avg',  // MarketBeat, Dec 16 2026
  analystConsensus: { rating: 'Buy', targetAvg: 6.83, asOf: 'Dec 16, 2026' },  // MarketBeat, after the latest report. Rating Moderate Buy as of Nov 18. Far above the price: some targets may predate the December share sale. Before Q3: $5-11, median $9
  shares0: 522,  // 299.5M (Sep 30) + 74.3M shares and pre-funded warrants + 148.6M warrants at $1.08 from the Dec 18 sale
  rev25: 755.3,  // FY2025; revGrowth[0] = FY26 (nine months $624.4M)
  fcfMargin25: -0.19,  // TTM Jun 2026: -$184.8M FCF / $996.9M revenue
  taxRate: 0.21,          // est. statutory
  cash: 212,  // $59.5M free + $77.5M restricted (Sep 30 2026) + ~$75M est. net from the $80.25M December sale
  debt: 778,  // Q3 components: $703M loans and convertible notes + $74.5M preferred
  beta: 2.36,
  costDebt: 0.075,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 13, 2026): sales $196.6M (vs $210.5M), gross margin 8.5%,
  // adjusted EBITDA -$16.4M, net loss $40.6M. 2026 module output guided to 4.0-4.2 GW,
  // 2027 plan 5.3 GW with over 3.5 GW contracted. Financing for the G2 Austin cell
  // plant is still not closed and its ramp moved to mid-2027. Nine-month OCF -$175.8M,
  // capex $250.1M. The release has no going-concern language.
  // Dec 17, 2026: sold $80.25M of stock and pre-funded warrants at $1.08, with two
  // $1.08 seven-year warrants per share. The stock has since roughly halved.

  // Paths past FY26 are assumptions. Base REQUIRES G2 financing. Year one charges Q4 only.
  revGrowth: [
    [0.1, 0.02, 0.0, -0.05, -0.05],
    [0.13, 0.23, 0.15, 0.12, 0.05],
    [0.15, 0.3, 0.35, 0.22, 0.1],
  ],
  fcfMargin: [
    [-0.05, -0.1, -0.02, 0.0, 0.01],
    [-0.04, -0.1, 0.0, 0.04, 0.05],
    [-0.04, -0.12, 0.02, 0.07, 0.08],
  ],
  exitMultiple: [4, 6.5, 8],
  ebitdaProxy: [0.03, 0.12, 0.16],
  prob: [55, 35, 10],
  // Bear: the operating path alone leaves little or nothing for shareholders. Equity still
  // trades as an option, so $700M is added (est.), sized only to keep the bear above zero.
  driverOverrides: [{ maOptVal: 700 }, {}, {}],
  desc: [
    'The Austin cell plant never gets its financing and thin module margins cannot carry the debt. Lenders end up with most of the business, and the shares keep only option value. 5yr target {target} ({cagr} annualized).',
    'The cell plant is funded and starts up late, lifting margins as domestic content earns a premium. The business survives, but lenders own most of the value. 5yr target {target} ({cagr} annualized).',
    'Financing closes soon, both Texas plants fill and US-made cells stay scarce. Cash flow pays down debt quickly and the thin slice of equity multiplies. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 18,                // est.: nine-month SBC of $13.8M annualized
    gaapNi: -397,           // TTM Jun 2026 (stockanalysis)
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Loss-making, so the ratio breaks down and 100% is a placeholder. The December share and warrant sale dilutes far more than stock pay.',
  },

  debtSafety: {
    netDebt: 566,
    ebitda: -94,
    interestCoverage: -6.04,
    altmanZ: -0.08,
    fy: 'Q3 2026',
    note: 'RED. Debt and preferred stock are more than twice the market value of the shares, while EBITDA is negative and a major plant is still unfunded.',
  },
});
