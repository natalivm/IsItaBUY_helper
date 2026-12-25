import { defineStock } from './defineStock';

export const IOVA = defineStock({
  ticker: 'IOVA',
  name: 'Iovance Biotherapeutics',
  sector: 'Biotech · Cell Therapy',
  themeColor: '#00a3ad',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 6.25,
  fairPriceRange: '$7 - $20',  // 10 analysts, avg $14.40 (Oct 26 2026): predates the Oct 29 lung data drop, so stale-high
  shares0: 500,  // ~456M weighted in Q3 2026 plus ~10% allowance for further issuance
  rev25: 263.5,  // FY2025A; revGrowth[0] = FY26 (guide $410-420M), [1] = FY27 (consensus $594M before the lung data)
  fcfMargin25: -1.2,  // est., not found
  taxRate: 0.21,  // est.; large tax losses
  cash: 382,  // Sep 30 2026, includes restricted cash
  debt: 46,  // stockanalysis, Oct 2026
  beta: 1.3,  // published 0.76; 1.3 used for a cash-burning biotech
  costDebt: 0.08,  // est.
  modelType: 'DCF_ADVANCED',  // loss-making commercial biotech
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026)
  // Product revenue ~$121.5M (+80%): US Amtagvi ~$102M, Proleukin ~$20M. Gross
  // margin ~60%. Net loss $22.3M (-$0.05). 9M: revenue $292.2M, net loss $148.6M,
  // SBC $34.8M. GUIDE 2026: revenue $410-420M; cash said to last well into 2029.
  // Oct 29: the stock fell ~36% when updated lung data showed a 24.6% response
  // rate in 69 patients (25.6% before in 39); a biomarker subgroup of 22 showed
  // 59.1%. Lung filing planned for 2027. Drifted lower since, no deal news found.
  // Consensus EPS (before the drop): FY26 -$0.45, FY27 -$0.20.

  analystConsensus: { rating: 'Buy', targetLow: 7, targetMedian: 15.5, targetHigh: 20, numAnalysts: 10 },  // stockanalysis.com (Oct 26 2026), before the lung data
  prob: [35, 45, 20],
  revGrowth: [
    [0.56, 0.15, 0.08, 0.05, 0.03],  // Bear: melanoma saturates, no lung approval
    [0.575, 0.32, 0.22, 0.15, 0.11],  // Base: melanoma only plus some ex-US; FY27 below the pre-drop consensus
    [0.59, 0.42, 0.38, 0.32, 0.25],  // Bull: lung approval in 2028
  ],
  fcfMargin: [
    [-0.05, -0.25, -0.1, 0.0, 0.05],  // FY26 is Q4 only: earlier burn is already out of cash
    [-0.03, -0.1, 0.05, 0.14, 0.2],
    [-0.02, -0.05, 0.13, 0.23, 0.29],
  ],
  exitMultiple: [7, 11, 14],
  desc: [
    'Amtagvi reaches most of the melanoma patients who can tolerate the treatment and growth stalls, while the lung program fails to win approval. The business hovers around break-even and new shares fill the gaps. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Melanoma use keeps spreading through treatment centers and overseas launches, and better manufacturing lifts margins until the company turns cash positive. No lung revenue is assumed after the latest trial update. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Lung cancer data mature well enough for approval, opening a far larger patient group than melanoma. Factory use rises with volume and margins follow. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.01, 0.025, 0.03],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.1, 0.26, 0.36],
  bullMaOptVal: false,
  burry: {
    sbc: 46,  // est.: $34.8M nine months, annualised
    gaapNi: -220,  // TTM to Sep 2026
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the framework breaks down: placeholder value. Repeated share issuance is the larger dilution.',
  },
  debtSafety: {
    netDebt: -336,
    ebitda: -190,  // est. TTM Sep 2026; -$260M TTM Jun
    fy: 'Q3 2026',
    note: 'Net cash, no borrowings mentioned. GREEN on debt; the risk is future share sales, not lenders.',
  },
});
