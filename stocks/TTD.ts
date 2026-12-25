import { defineStock } from './defineStock';

export const TTD = defineStock({
  ticker: 'TTD',
  name: 'The Trade Desk',
  sector: 'Advertising Technology',
  themeColor: '#0099fa',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 15.33,
  fairPriceRange: '$17.69 avg',  // 38 analysts, MarketBeat, Dec 23 2026
  analystConsensus: { rating: 'Sell', targetAvg: 17.69, numAnalysts: 38, asOf: 'Dec 23, 2026' },  // MarketBeat, "Reduce": 4 Buy / 25 Hold / 9 Sell, after the latest report.
  shares0: 472.89,  // Dec 2026
  rev25: 2990,  // TTM to Sep 2026, FY25 not fetched; revGrowth[0] = next 12 months
  fcfMargin25: 0.288,  // TTM FCF $862M
  taxRate: 0.25,  // est.
  cash: 1650,  // cash + short-term investments, Sep 30 2026
  debt: 581,  // stockanalysis; the release shows no borrowings, so probably leases
  beta: 0.95,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.19,  // non-GAAP EPS implied by a 13x forward P/E at $15.50 (stockanalysis, Dec 18), taken as next 12 months. FY26E/FY27E not fetched. TTM GAAP EPS is $0.69
  rsRating: 61,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 9, 2026), first data review
  // Revenue $736M (-0.5% YoY), adjusted EBITDA $266M (36% margin vs 43%),
  // non-GAAP EPS $0.33 (vs $0.45), GAAP NI $38M (vs $116M). Nine months: OCF
  // $804M, capex $227M, buybacks $241M. Buyback authorization raised to $1B.
  // Q4 GUIDE: revenue at least $755M, adjusted EBITDA at least $280M.

  epsCagr: [-8, 4, 12],  // Base: low growth, stable margins, buybacks a little ahead of stock issuance
  exitPE: [8, 14, 18],  // ~13x today; net cash of ~$2.3 a share supports about two turns
  prob: [25, 50, 25],
  revGrowth: [
    [-0.03, -0.06, -0.05, -0.04, -0.03],
    [0.01, 0.03, 0.04, 0.04, 0.04],
    [0.05, 0.1, 0.12, 0.11, 0.1],
  ],
  fcfMargin: [
    [0.22, 0.18, 0.16, 0.15, 0.15],
    [0.26, 0.25, 0.25, 0.26, 0.26],
    [0.28, 0.29, 0.3, 0.31, 0.32],
  ],
  exitMultiple: [4, 8, 12],
  desc: [
    'Amazon and other large platforms keep taking budgets and agencies push back on fees. Revenue shrinks, EPS falls ~8% a year and the multiple drops to 8x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Revenue stabilizes and returns to low single digit growth as connected TV offsets lost share. EPS compounds at ~4% with help from buybacks, at a 14x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The product reset works and open-internet budgets recover, led by connected TV. EPS compounds at ~12% and the multiple recovers to 18x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.16, 0.25, 0.32],
  bullMaOptVal: false,

  burry: {
    sbc: 418,               // est.: nine months ($313.7M) annualized
    gaapNi: 329,            // TTM
    buyback: 322,           // est.: nine months ($241.3M) annualized
    fy: 'TTM Q3 2026',
    epsBasis: 'NON_GAAP',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is larger than GAAP net income and buybacks do not fully cover it, so the estimate is capped at 100%. Tragic.',
  },

  debtSafety: {
    netDebt: -1069,
    ebitda: 673,
    fy: 'TTM Q3 2026',
    note: 'Net cash ~$1.1B. Step 1 GREEN.',
  },
});
