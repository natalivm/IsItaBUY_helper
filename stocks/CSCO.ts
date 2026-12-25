import { defineStock } from './defineStock';

export const CSCO = defineStock({
  ticker: 'CSCO',
  name: 'Cisco Systems',
  sector: 'Networking · Security & Infrastructure',
  themeColor: '#049fd9',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 133.23,
  fairPriceRange: '$109 - $160 ($129 avg)',  // stockanalysis.com, Nov 24 2026
  shares0: 3940,          // 3.94B (stockanalysis, Dec 20 2026)
  rev25: 63330,           // FY26A (Jul 25 2026) $63.33B; revGrowth[0] = FY27 (consensus $75.2B, +19%)
  fcfMargin25: 0.205,     // TTM to Oct 2026: FCF $13.73B on $66.96B
  taxRate: 0.19,          // est.
  cash: 15800,            // cash and investments, Oct 2026 (Q1 FY27 release)
  debt: 29800,            // Oct 2026 (Q1 FY27 release)
  beta: 1.01,
  costDebt: 0.045,        // est.
  modelType: 'EPS_PE',
  baseEps: 5.48,          // FY27E non-GAAP consensus (range 5.10-5.66; guide 5.47-5.53) vs FY26 $4.33 (+27%). FY28E is paywalled: not found
  rsRating: 93,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',   // networking growth and a raised AI infrastructure outlook in the Q1 FY27 report

  // Q1 FY27 (reported Nov 12, 2026), first data review
  // Revenue $18,517M (+24% YoY), networking +43%, non-GAAP EPS $1.40 (+40%), GAAP
  // NI $4,552M. FY27 GUIDE: revenue $74.8-75.8B, non-GAAP EPS $5.47-5.53. AI
  // infrastructure outlook raised to $9B (article headline). FY26: OCF $14,177M,
  // capex $1,410M, buybacks $7,979M, SBC $3,830M.

  analystConsensus: { rating: 'Buy', targetLow: 109, targetMedian: 130, targetHigh: 160, numAnalysts: 28 },  // stockanalysis.com (Nov 24 2026)

  epsCagr: [2, 8, 12],    // From a surge year: base fades from low double digits to mid single digits
  exitPE: [14, 20, 23],   // Today ~24x FY27E, on earnings lifted by an AI order boom
  prob: [25, 50, 25],

  revGrowth: [
    [0.17, 0.02, -0.03, 0.02, 0.03],   // AI build pauses
    [0.19, 0.09, 0.06, 0.05, 0.05],    // FY27 ~consensus, then fade
    [0.20, 0.13, 0.10, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.20, 0.19, 0.18, 0.19, 0.19],
    [0.21, 0.22, 0.23, 0.23, 0.24],
    [0.22, 0.24, 0.25, 0.26, 0.26],
  ],
  exitMultiple: [10, 14, 17],

  desc: [
    'Hyperscaler orders prove lumpy and pause once the current build is digested, as earlier networking booms did. Campus refresh demand normalizes, EPS grows only ~2% from the FY27 base and the multiple falls to 14x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'FY27 lands near consensus on AI networking and the campus refresh, then growth fades toward mid single digits. EPS compounds at ~8% with help from buybacks and the multiple settles at 20x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'AI networking becomes a lasting second engine, first with hyperscalers and then enterprises, and security growth improves. EPS compounds at ~12% and the stock holds 23x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.28, 0.32, 0.35],   // TTM EBITDA margin ~31%
  bullMaOptVal: false,

  burry: {
    sbc: 3830,
    gaapNi: 14960,          // TTM to Oct 2026; SBC and buyback are FY26
    buyback: 7979,
    epsBasis: 'NON_GAAP',
    fy: 'FY26 / TTM',
    overstatementPct: 55,
    overstatementSource: 'estimated',
    note: 'SBC is ~26% of GAAP net income. The ~2.5x multi-year return amplifier less an ~11-point buyback offset (buybacks ~2x SBC) gives ~55%.',
  },

  debtSafety: {
    netDebt: 14000,
    ebitda: 20700,
    interestCoverage: 12.23,
    altmanZ: 3.9,
    fy: 'TTM Q1 FY27',
    note: 'Net debt ~$14B against ~$20.7B EBITDA (~0.7x). Step 2 GREEN, with interest covered about 12 times.',
  },
});
