import { defineStock } from './defineStock';

export const MRNA = defineStock({
  ticker: 'MRNA',
  name: 'Moderna',
  sector: 'Biotech · mRNA Medicines',
  themeColor: '#e4002b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 250.86,
  fairPriceRange: '$45 - $305',  // 23 analysts, avg $168.84 (stockanalysis, Dec 18 2026)
  shares0: 430,  // Q3 2026 diluted weighted average (basic 401M); debt below still counts the converts, so slightly conservative
  rev25: 1940,  // FY2025A; revGrowth[0] = FY26 (guide +15-25%, consensus ~$2.42B), [1] = FY27
  fcfMargin25: -0.8,  // est.; TTM FCF is -$1.97B on $2.53B revenue
  taxRate: 0.15,  // est.; negligible tax today
  cash: 7976,  // Sep 30 2026 cash and investments; guide $8.1-8.3B at year-end
  debt: 3549,  // Sep 30 2026: $2,958M converts + $591M term debt
  beta: 1.12,  // stockanalysis, Dec 2026
  costDebt: 0.05,  // est.
  modelType: 'DCF_ADVANCED',  // GAAP loss-making until 2028+; value sits in a cancer-vaccine launch
  rsRating: 97,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 6, 2026)
  // Revenue $1,313M (+29%), net income $162M, diluted EPS $0.38 (seasonal COVID
  // quarter). 9M net loss $1,963M, OCF -$2,715M, incl. a $0.9B litigation charge.
  // 2026 GUIDE: revenue growth raised to 15-25% (from up to 10%), R&D ~$2.7B,
  // SG&A ~$1.0B, year-end cash $8.1-8.3B. Intismeran (with Merck) cut recurrence
  // or death by 42% in Phase 3 melanoma (ESMO, Oct 2026); filings in preparation.
  // Flu shot approved Aug 2026. Consensus EPS FY26 -$7.23, FY27 -$4.08. Shares are
  // up several-fold in 2026 on the melanoma data and rose again on Dec 17.

  analystConsensus: { rating: 'Hold', targetLow: 45, targetMedian: 175, targetHigh: 305, numAnalysts: 23 },  // stockanalysis.com (Dec 18 2026)
  prob: [30, 45, 25],
  revGrowth: [
    [0.18, 0.05, 0.15, 0.2, 0.18],  // Bear: slow personalised-vaccine ramp, COVID keeps shrinking
    [0.22, 0.15, 0.45, 0.6, 0.45],  // Base (est.): intismeran launches 2027-28, ~$9B total by 2030; profit is shared with Merck
    [0.25, 0.25, 0.75, 0.8, 0.6],  // Bull: adjuvant lung and other tumours follow, ~$17B by 2030
  ],
  fcfMargin: [
    [0.05, -0.7, -0.35, -0.1, 0.05],  // FY26 is Q4 only: the nine-month burn is already out of the cash balance
    [0.08, -0.55, -0.1, 0.15, 0.26],
    [0.1, -0.4, 0.1, 0.28, 0.36],
  ],
  exitMultiple: [12, 20, 24],
  desc: [
    'Intismeran reaches the market but manufacturing one vaccine per patient keeps the ramp slow, and further tumour types disappoint. Respiratory vaccines keep fading while research spending stays high. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Intismeran wins approval in melanoma, spreads into the adjuvant setting in other tumours and turns the company profitable near the end of the decade, with economics split with Merck. Flu and combination shots steady the respiratory base. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The personalised vaccine works across several common tumours and manufacturing scales faster than feared. Moderna becomes a large oncology company with a profitable respiratory franchise beside it. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.12, 0.33, 0.44],
  bullMaOptVal: false,
  burry: {
    sbc: 468,  // est.: $351M nine months, annualised
    gaapNi: -2790,  // TTM
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the framework breaks down: placeholder value. SBC is ~20% of revenue.',
  },
  debtSafety: {
    netDebt: -4427,
    ebitda: -1780,  // TTM
    fy: 'Q3 2026',
    note: 'Net cash ~$4.4B even counting the convertible notes as debt. GREEN, but cash burn is still heavy.',
  },
});
