import { defineStock } from './defineStock';

export const CVS = defineStock({
  ticker: 'CVS',
  name: 'CVS Health',
  sector: 'Healthcare · Insurance, PBM & Pharmacy',
  themeColor: '#cc0000',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 80.43,
  fairPriceRange: '$103 - $145',  // stockanalysis.com (Oct 13 2026, before the split news): median $113
  analystConsensus: { rating: 'Strong Buy', targetLow: 103, targetMedian: 113, targetHigh: 145, numAnalysts: 27 },  // stockanalysis.com (Oct 13 2026, before the split news)
  shares0: 1280,  // stockanalysis.com rounds to 1.28B
  rev25: 399830,  // FY2025A $399.8B; revGrowth[0] = FY26 (guide at least $420.0B)
  fcfMargin25: 0.037,  // TTM: FCF $15.57B on $418B
  taxRate: 0.26,  // est.
  cash: 14887,  // Sep 30 2026: cash + short-term investments; part sits in regulated insurers. $34.1B long-term investments excluded
  debt: 60680,  // Sep 30 2026, borrowings only; $75.3B with leases
  beta: 0.6,
  costDebt: 0.05,  // est.: ~$3.0B a year of interest
  modelType: 'EPS_PE',  // FCF margin is structurally below 5%
  baseEps: 8.2,  // FY26 guidance is at least $8.20, raised after the Oct consensus of $8.04. FY27 outlook at least $8.65 (+5.5%)
  rsRating: 78,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026): revenue $108.4B (+5.4%), adjusted EPS $2.09
  // vs $1.60, GAAP $1.68, medical benefit ratio 91.3% vs 92.8%. FY26 RAISED:
  // adjusted EPS at least $8.20, operating cash flow at least $15.5B.
  // SPLIT ANNOUNCED the same day: retail pharmacy to be separated from Aetna,
  // Caremark and care delivery, targeted for the first half of 2028. The stock
  // fell ~13%. The CFO flagged 2027 pressure at Caremark: drug-pricing rules, a
  // weak selling season and falling plan membership.

  epsCagr: [1, 6, 11],  // Base: ~5.5% in FY27 as guided, then Aetna margin repair offsets a slower Caremark
  exitPE: [8, 10.5, 13],  // today ~10x; no re-rating assumed in the base
  prob: [25, 50, 25],
  revGrowth: [
    [0.05, 0.01, 0.02, 0.02, 0.02],
    [0.05, 0.03, 0.04, 0.04, 0.04],
    [0.055, 0.04, 0.05, 0.05, 0.05],
  ],
  fcfMargin: [
    [0.03, 0.02, 0.02, 0.02, 0.02],
    [0.03, 0.025, 0.026, 0.027, 0.028],
    [0.032, 0.03, 0.032, 0.034, 0.035],
  ],
  exitMultiple: [6, 8, 9.5],
  ebitdaProxy: [0.035, 0.044, 0.05],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0, 0.005, 0.015],
  bullMaOptVal: false,
  desc: [
    'Drug-pricing rules and client losses squeeze Caremark just as medical costs rise again at Aetna. The split adds cost and leaves two weaker companies. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Aetna keeps repairing its margins while Caremark treads water, so EPS grows at a mid single-digit rate. The split neither creates nor destroys much value and the multiple stays low. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Aetna returns to normal margins, Caremark adapts to the new pricing model, and separating retail lets investors value the health business on its own. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 813,  // est.: $610M for nine months, annualized
    gaapNi: 11040,  // TTM
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC is about 7% of net income and is not offset by buybacks. Pristine.',
  },
  debtSafety: {
    netDebt: 45793,
    ebitda: 17290,  // TTM
    capexToOcf: 0.17,
    interestCoverage: 4.17,
    altmanZ: 2.45,
    fy: 'TTM Q3 2026',
    note: 'Net borrowings are about 2.6x EBITDA, with thin interest coverage and a low Z-score. RED on the rule, although cash flow is strong.',
  },
});
