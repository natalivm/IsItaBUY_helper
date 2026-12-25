import { defineStock } from './defineStock';

export const PLUG = defineStock({
  ticker: 'PLUG',
  name: 'Plug Power',
  sector: 'Clean Energy · Hydrogen & Fuel Cells',
  themeColor: '#38bdf8',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 1.11,
  fairPriceRange: '$2.76 avg',  // MarketBeat consensus, Dec 13 2026
  analystConsensus: { rating: 'Hold', targetLow: 0.75, targetMedian: 4, targetHigh: 7, numAnalysts: 19, asOf: 'Oct 21, 2026' },  // before the latest report. After it: average $2.76 (MarketBeat, Dec 13), rating not found
  shares0: 1770,  // Q3 diluted average 1,537M (1,398M outstanding) + ~15% allowance (est.) for future share sales
  rev25: 709.92,  // FY2025; revGrowth[0] = FY26 (guide +15-16%)
  fcfMargin25: -0.69,  // TTM: -$531.8M FCF / $767.6M revenue
  taxRate: 0.21,          // est. statutory
  cash: 603,  // Sep 30 2026: $134.1M free + $468.9M restricted (backs lease and finance obligations counted in debt)
  debt: 888.48,  // stockanalysis (Dec 24 2026), includes leases and finance obligations
  beta: 2.18,
  costDebt: 0.09,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 20,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 9, 2026): revenue $200.6M (+13%), gross margin -3% (vs
  // -68%), net cash usage ~$28M, down 54% QoQ. The $99M net profit is a $192M mark-to-
  // market gain. No share or debt raises in the quarter. 2026 GUIDE: revenue +15-16%,
  // positive EBITDAS in Q4, cash usage about flat with Q3. Nine-month OCF -$320.5M.
  // TTM EBITDA -$353M. FY27 consensus is paywalled; no 2027 targets found.

  // Paths past FY26 are assumptions. Year one charges only the rest of FY26's burn,
  // since the cash balance above already reflects the first nine months.
  revGrowth: [
    [0.15, 0.06, 0.05, 0.04, 0.03],
    [0.155, 0.15, 0.16, 0.16, 0.15],
    [0.16, 0.22, 0.25, 0.24, 0.22],
  ],
  fcfMargin: [
    [-0.07, -0.18, -0.1, -0.04, 0.01],
    [-0.07, -0.12, -0.05, 0.01, 0.05],
    [-0.06, -0.08, 0.0, 0.06, 0.1],
  ],
  exitMultiple: [8, 14, 17],
  ebitdaProxy: [0.06, 0.12, 0.17],
  prob: [45, 40, 15],
  // Bear: the operating path alone leaves little or nothing for shareholders. Equity still
  // trades as an option, so $500M is added (est.), sized only to keep the bear above zero.
  driverOverrides: [{ maOptVal: 500 }, {}, {}],
  desc: [
    'Margins stall short of profit and growth fades as customers delay hydrogen projects. Cash runs down, debt outlasts it, and shareholders are left with little beyond a chance of rescue. 5yr target {target} ({cagr} annualized).',
    'The business reaches a modest operating profit and grows steadily, funded partly by new shares. Debt and dilution absorb most of the value created, so little reaches current holders. 5yr target {target} ({cagr} annualized).',
    'Hydrogen demand picks up in Europe and in warehouses, and fuel margins turn positive. Plug funds itself and grows into its fixed costs. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 53,                // est.: nine-month SBC of $40.0M annualized
    gaapNi: -1180,          // TTM (stockanalysis, Dec 24 2026)
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Loss-making, so the ratio breaks down and 100% is a placeholder. Dilution from share sales has mattered far more here than stock pay.',
  },

  debtSafety: {
    netDebt: 285.48,
    ebitda: -353,
    interestCoverage: -5.11,
    altmanZ: -4.1,
    fy: 'Q3 2026',
    note: 'RED. Trailing EBITDA is negative, and most of the cash is restricted. Counting only free cash, net debt is far higher than shown.',
  },
});
