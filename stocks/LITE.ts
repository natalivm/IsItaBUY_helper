import { defineStock } from './defineStock';

export const LITE = defineStock({
  ticker: 'LITE',
  name: 'Lumentum',
  sector: 'Optical Components · AI Data Center',
  themeColor: '#7c3aed',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 632.33,
  fairPriceRange: '$638 - $1,400',  // stockanalysis.com, Dec 2026: median $1,066, 26 analysts
  shares0: 90.68,         // stockanalysis, Dec 2026 (+11% YoY); excludes further convertible dilution (count not found)
  rev25: 3010,            // FY2026 (ended Jun 27 2026); revGrowth[0] = FY2027
  fcfMargin25: 0.10,      // FY26 FCF $300M
  taxRate: 0.165,         // est.
  cash: 1980,             // stockanalysis, Dec 2026
  debt: 1430,
  beta: 1.76,
  costDebt: 0.04,         // est.
  modelType: 'EPS_PE',    // GAAP is distorted (TTM net loss $6.58B against $874M of operating income)
  baseEps: 25.04,         // FY27E (Jun 2027) non-GAAP consensus, 22 analysts, range $21.20-27.08; FY26A $8.67
  rsRating: 67,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',   // AI optics is what is more than doubling revenue

  // PENDING TAKEOVER: Marvell agreed on Nov 2 2026 to buy Lumentum in an
  // all-stock deal at a fixed 4.500 MRVL shares per LITE share. At MRVL $160.61
  // that is ~$722.7, so LITE trades ~12.5% below it; headlines cite a China
  // review as the open question. Terms come from headlines of the 8-K, S-4 and
  // 424B3 coverage; the filings themselves were not read, closing date not found.
  // The rating is pinned to HOLD: a holder owns Marvell stock at a discount plus
  // deal risk, not Lumentum's own five years. The scenarios are STANDALONE value,
  // which is what matters if the deal breaks.
  //
  // Q1 FY27 (reported Nov 2026): revenue $1.26B, +136.5% YoY (8-K headline).
  // EPS, margins and guidance not found (release not read).
  ratingOverride: 'HOLD',

  analystConsensus: { rating: 'Buy', targetLow: 638, targetMedian: 1066, targetHigh: 1400, numAnalysts: 26 },  // stockanalysis.com, Dec 2026

  epsCagr: [1, 13, 21],   // Base: a strong FY28 (consensus not visible) then a sharp fade; AI optics is a capex cycle
  exitPE: [14, 20, 25],
  prob: [25, 50, 25],

  revGrowth: [
    [1.05, 0.15, -0.10, 0.00, 0.03],
    [1.21, 0.35, 0.12, 0.06, 0.05],    // FY27 = $6.64B consensus
    [1.25, 0.45, 0.22, 0.12, 0.10],
  ],
  fcfMargin: [
    [0.10, 0.14, 0.14, 0.15, 0.15],
    [0.14, 0.22, 0.25, 0.26, 0.26],    // est.
    [0.16, 0.25, 0.29, 0.31, 0.32],
  ],
  exitMultiple: [10, 14, 18],
  ebitdaProxy: [0.24, 0.35, 0.40],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'The Marvell deal breaks and the AI optics cycle rolls over: laser supply catches up, pricing normalizes and earnings go nowhere from this year\'s level. The multiple falls to a cyclical one. 5-yr standalone target {target} ({return} from current), {cagr} annualized.',
    'On its own, Lumentum posts another strong year on lasers, optical switches and co-packaged optics, then growth fades quickly as supply catches up. Earnings compound in the low teens and the multiple eases. 5-yr standalone target {target} ({return} from current), {cagr} annualized.',
    'Optical switching and co-packaged optics become large new businesses, laser supply stays tight and margins hold. The market keeps paying a premium for scarce optics capacity. 5-yr standalone target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 170.2,             // FY26
    gaapNi: -6935,          // FY26; TTM Dec 2026 page: -$6.58B
    buyback: 281,           // FY26
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so 100% is a placeholder. Operating income was positive, so the loss sits below the operating line (cause not verified). SBC is modest at ~6% of FY26 sales.',
  },

  debtSafety: {
    netDebt: -550,          // stockanalysis, Dec 2026: $1.98B cash less $1.43B debt
    ebitda: 1150,           // TTM
    fy: 'TTM Q1 FY27',
    note: 'Net cash of ~$0.55B with interest covered many times over. Step 1 GREEN.',
  },
});
