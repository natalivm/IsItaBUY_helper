import { defineStock } from './defineStock';

export const CRM = defineStock({
  ticker: 'CRM',
  name: 'Salesforce',
  sector: 'Enterprise Software · CRM',
  themeColor: '#00a1e0',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 156.67,
  fairPriceRange: '$250.43 avg',  // 46 analysts, MarketBeat, Dec 21 2026
  analystConsensus: { rating: 'Buy', targetAvg: 250.43, numAnalysts: 46, asOf: 'Dec 21, 2026' },  // MarketBeat, 2 Strong Buy / 31 Buy / 11 Hold / 2 Sell, after the latest report.
  shares0: 796,  // Dec 2026, after the $25B accelerated buyback
  rev25: 41500,  // FY26A (Jan 2026) ~$41.5B; revGrowth[0] = FY27 (guide $46.25-46.40B, +12% incl. Informatica)
  fcfMargin25: 0.32,  // TTM FCF $14.44B on $45.31B
  taxRate: 0.22,  // est.
  cash: 7326,  // cash + marketable securities, Oct 31 2026
  debt: 39295,  // Oct 31 2026, excludes leases
  beta: 1.27,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 13.9,  // est. FY27 non-GAAP EPS EX investment gains: guide $17.31-17.33 less ~$3.40 for $3.65B of nine-month gains, after tax. Next-12-month EPS implied by the 10.76x forward P/E ~$15.3; FY28E not found
  rsRating: 54,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',  // Agentforce ARR not found in the release; AI is both a product and a threat

  // Q3 FY27 (reported Dec 2, 2026), first data review
  // Revenue $11.6B (+13%, incl. $470M from Informatica), cRPO $33.6B (+14%),
  // non-GAAP EPS $4.14, GAAP $2.47, non-GAAP operating margin 36.4%. OCF $1.6B
  // (-29%). FY27 GUIDE: revenue $46.25-46.40B, non-GAAP EPS $17.31-17.33 (incl.
  // investment gains), OCF growth ~4-5%. Q4: revenue $12.14-12.29B, EPS
  // $3.39-3.41. The debt-funded $25B ASR retired 133M shares (14%).

  epsCagr: [2, 8, 12],  // Base: ~7% revenue growth fading, small margin gains; first year helped by the lower share count
  exitPE: [8, 13, 17],  // ~11x core EPS today; base is a modest recovery for a high single digit grower
  prob: [25, 50, 25],
  revGrowth: [
    [0.11, 0.04, 0.02, 0.01, 0.01],
    [0.12, 0.08, 0.07, 0.06, 0.06],
    [0.12, 0.1, 0.1, 0.09, 0.09],
  ],
  fcfMargin: [
    [0.31, 0.29, 0.27, 0.26, 0.26],
    [0.32, 0.32, 0.32, 0.33, 0.33],
    [0.33, 0.34, 0.35, 0.36, 0.36],
  ],
  exitMultiple: [6, 9, 12],
  desc: [
    'AI agents reduce seat counts faster than usage pricing replaces them, and debt limits further buybacks. Core EPS grows only ~2% a year and the multiple falls to 8x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Growth fades to a mid single digit pace without Informatica, while margins and a smaller share count help. Core EPS compounds at ~8% and the multiple recovers modestly to 13x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Agentforce and data products become a meaningful paid layer on top of seats. Core EPS compounds at ~12% and the multiple recovers to 17x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.29, 0.35, 0.39],
  bullMaOptVal: false,

  burry: {
    sbc: 3670,              // est.: nine months ($2,753M) annualized
    gaapNi: 9610,           // TTM, includes investment gains
    buyback: 27334,         // nine months of FY27, mostly the ASR
    fy: 'TTM Q3 FY27',
    epsBasis: 'NON_GAAP',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is ~38% of GAAP net income. A ~1.5x amplifier (conservative, since the stock has fallen) less the full 20-point buyback offset gives ~35%. The buyback was funded with debt.',
  },

  debtSafety: {
    netDebt: 31969,
    ebitda: 13090,
    capexToOcf: 0.041,
    interestCoverage: 6.93,
    altmanZ: 2.56,
    fy: 'TTM Q3 FY27',
    note: 'Net debt ~2.4x EBITDA after a debt-funded buyback. Altman Z is under 3.0, so RED by the rules; it is a soft flag for software, and cash flow covers interest well.',
  },
});
