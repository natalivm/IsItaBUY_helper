import { defineStock } from './defineStock';

export const ONC = defineStock({
  ticker: 'ONC',
  name: 'BeOne Medicines',
  sector: 'Biotech · Oncology',
  themeColor: '#e31b23',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 452.53,
  fairPriceRange: '$452.35 avg',  // MarketBeat consensus, Dec 18 2026
  shares0: 121,  // ADS (1 ADS = 13 shares): 117.3M diluted in Q3, plus ~3% allowance for stock compensation
  rev25: 5340,  // FY2025A; revGrowth[0] = FY26 (guide $6.9-7.0B), [1] = FY27 (consensus $7.78B before the raise)
  fcfMargin25: 0.17,  // est.; TTM FCF $1.33B on $6.13B revenue is ~22%
  taxRate: 0.18,  // est.
  cash: 5866,  // Sep 30 2026
  debt: 1074,  // Sep 30 2026
  beta: 0.8,  // published 0.63; 0.8 used so the discount rate is not flattered
  costDebt: 0.045,  // est.
  modelType: 'DCF_ADVANCED',  // FCF-generative; GAAP EPS is still scaling and distorted by tax items
  rsRating: 94,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026), per ADS
  // Revenue $1,889.8M (+34%). BRUKINSA $1.4B (+34%), US $1.0B (+36%). GAAP net
  // income $384.7M ($3.28 diluted), adjusted $538.7M ($4.59). GUIDE 2026 raised:
  // revenue $6.9-7.0B (was $6.6-6.8B), GAAP operating income $1.2-1.3B, non-GAAP
  // $1.9-2.0B; a large one-off tax benefit is expected in Q4. 9M: net income
  // $849M, OCF $1,173M, FCF $1,069M. BEQALZI (sonrotoclax) launching; BTK degrader
  // met its Phase 2 endpoint. Consensus EPS (Oct) equals ~$8.06 FY26 and ~$11.31
  // FY27 per ADS after converting from ordinary shares.

  analystConsensus: { rating: 'Strong Buy', targetLow: 370, targetMedian: 439.41, targetHigh: 528, numAnalysts: 27, asOf: 'Oct 17, 2026' },  // before the latest report. After it: average $452.35 (MarketBeat, Dec 18), rating not found
  prob: [25, 50, 25],
  revGrowth: [
    [0.29, 0.11, 0.07, 0.04, 0.02],  // Bear: pirtobrutinib and fixed-duration rivals cap BRUKINSA
    [0.3, 0.17, 0.14, 0.11, 0.09],  // Base: FY26 guide, FY27 a little above the pre-raise consensus
    [0.31, 0.22, 0.19, 0.16, 0.14],  // Bull: BEQALZI and the BTK degrader extend the franchise
  ],
  fcfMargin: [
    [0.05, 0.2, 0.21, 0.21, 0.21],  // FY26 is Q4 only: nine-month FCF is already in cash
    [0.06, 0.22, 0.25, 0.27, 0.29],  // operating leverage on a fixed research base
    [0.07, 0.25, 0.29, 0.32, 0.34],
  ],
  exitMultiple: [10, 14, 17],
  desc: [
    'Newer BTK drugs and fixed-duration combinations slow BRUKINSA, price negotiation bites in the US, and the follow-on drugs stay small. Margins stop improving in the low twenties. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'BRUKINSA stays the leading BTK inhibitor while BEQALZI builds alongside it, and growth eases from the thirties to around ten percent. Research spending grows slower than sales, so free cash flow margin climbs steadily. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The blood cancer franchise extends itself: BEQALZI combinations and the BTK degrader take share from older regimens, and one solid tumour program works. Margins reach large-pharma levels. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.03, 0.03],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.27, 0.36, 0.42],
  bullMaOptVal: false,
  burry: {
    sbc: 525,  // est.: $393M nine months, annualised
    gaapNi: 1130,  // est.: $849M nine months, annualised, before the Q4 tax benefit
    buyback: 0,  // none mentioned
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is ~46% of GAAP net income, ~2.5x amplified by the share price, no buybacks: capped at 100%. The share falls quickly as profit scales.',
  },
  debtSafety: {
    netDebt: -4792,
    ebitda: 1650,  // est. FY26: guided operating income ~$1.25B, D&A, part of SBC excluded
    fy: 'Q3 2026',
    note: 'Net cash ~$4.8B and positive free cash flow. GREEN.',
  },
});
