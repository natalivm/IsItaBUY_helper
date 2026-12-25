import { defineStock } from './defineStock';

export const EXPO = defineStock({
  ticker: 'EXPO',
  name: 'Exponent',
  sector: 'Professional Services · Engineering & Scientific Consulting',
  themeColor: '#1d4ed8',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 94.36,
  fairPriceRange: '$101.00 avg',  // 2 analysts, MarketBeat, Dec 24 2026
  analystConsensus: { rating: 'Buy', targetAvg: 101, numAnalysts: 2, asOf: 'Dec 24, 2026' },  // MarketBeat, 1 Buy / 1 Hold, after the latest report. Before it: $72-90, average $84
  shares0: 47.55,  // stockanalysis, Oct 2026; Q3 diluted average 48.4M
  rev25: 536.8,  // FY2025 revenue BEFORE reimbursements $536.8M; revGrowth[0] = FY26 (guide +10-11% on that basis)
  fcfMargin25: 0.19,  // TTM FCF $108.6M on $567.1M (page stored Oct 27 2026)
  taxRate: 0.28,
  cash: 114.7,  // Oct 2 2026
  debt: 0,  // no borrowings; about $81M of lease liabilities excluded
  beta: 0.7,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 2.41,  // FY2026E consensus $2.41 (range 2.30-2.71, Oct 17 2026, pre-Q3); nine months $1.83 plus the Q4 margin guide implies about $2.36. FY25A $2.07; FY27 not found
  rsRating: 94,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 29, 2026)
  // Total revenue $173.7M (+18%), before reimbursements $153.1M (+12%). EPS
  // $0.64 vs $0.55, EBITDA $45.0M (29.4% margin vs 28.3%). Engineering segment
  // (85% of revenue) +13%, environmental and health +3%. GUIDE raised: FY26
  // revenue before reimbursements +10-11%, EBITDA margin 28.0-28.3%; Q4 +8-10%,
  // margin 26.3-26.8%. Nine-month buybacks $146.1M and dividends $46.1M took
  // cash to $114.7M from $221.9M.

  epsCagr: [5, 10, 13],  // FY26 is +14-16% helped by buybacks; base fades to high single-digit revenue growth plus a smaller share count
  exitPE: [20, 28, 33],  // ~39x today; 28x still pays a premium for a debt-free, high-return franchise growing ~9-10%
  prob: [25, 50, 25],
  revGrowth: [
    [0.1, 0.04, 0.04, 0.04, 0.04],
    [0.105, 0.085, 0.08, 0.075, 0.07],
    [0.11, 0.11, 0.1, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.18, 0.17, 0.17, 0.17, 0.17],
    [0.19, 0.19, 0.195, 0.195, 0.2],
    [0.2, 0.205, 0.21, 0.215, 0.22],
  ],
  exitMultiple: [14, 19, 23],

  desc: [
    'Litigation and product-failure work normalizes, consumer electronics clients cut user studies and headcount growth stalls. EPS grows about 5% a year and the premium multiple slips to 20x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Demand for failure analysis, energy and data-center work keeps revenue growing in the high single digits with stable margins, and buybacks add to EPS growth of about 10%. The multiple normalizes to 28x, still a premium. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'AI hardware, grid and vehicle-safety work sustains double-digit growth and utilization lifts margins. EPS compounds at about 13% and the stock keeps a 33x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.015, 0.02],
  ebitdaProxy: [0.25, 0.285, 0.31],
  bullMaOptVal: false,

  burry: {
    sbc: 29,  // est. annualized from $22.4M in nine months
    gaapNi: 115,  // est. $89.9M in nine months plus about $25M in Q4
    buyback: 146.1,  // nine months of 2026 only
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 20,
    overstatementSource: 'estimated',
    note: 'SBC is about 25% of net income, but the stock is flat over three years (1.5x) and buybacks are several times SBC (full 20-point offset), giving about 20%. OK tier.',
  },

  debtSafety: {
    netDebt: -114.7,
    ebitda: 167,  // est. FY26: about $593M x 28.1% guided margin
    fy: 'FY26E',
    note: 'Net cash of about $115M and no borrowings (Step 1 GREEN). Buybacks have halved the cash pile this year.',
  },
});
