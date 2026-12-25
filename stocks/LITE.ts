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
  shares0: 90.68,         // stockanalysis, Dec 2026 (+11% YoY); non-GAAP diluted count is 101.0M (Q1 FY27)
  rev25: 3010,            // FY2026 (ended Jun 27 2026); revGrowth[0] = FY2027
  fcfMargin25: 0.10,      // FY26 FCF $300M
  taxRate: 0.165,         // est.
  cash: 1980,             // cash and short-term investments, Sep 26 2026 (release)
  debt: 1400,             // $1,360M current plus $39M long-term (release)
  beta: 1.76,
  costDebt: 0.04,         // est.
  modelType: 'EPS_PE',    // GAAP is distorted (TTM net loss $6.58B against $874M of operating income)
  baseEps: 25.04,         // FY27E (Jun 2027) non-GAAP consensus, 22 analysts, range $21.20-27.08; FY26A $8.67
  rsRating: 67,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',   // AI optics is what is more than doubling revenue

  // PENDING TAKEOVER: Marvell agreed on Nov 2 2026 to buy Lumentum in an all-stock
  // deal at a fixed 4.500 MRVL shares per LITE share, with no collar. At MRVL $160.61
  // that is ~$722.7, so LITE trades ~12.5% below it. It was ~$1,132 on MRVL's Oct 28
  // close, so the payout has already shrunk by about a third. Both shareholder votes
  // are on Feb 9 2027; the deal still needs regulators (headlines cite China) and the
  // outside date is Nov 1 2027, extendable to Aug 2028. LITE holders would own ~33%.
  // Expected closing date and break fees not found in the part of the proxy read.
  // The rating is pinned to HOLD: a holder owns Marvell stock at a discount plus
  // deal risk, not Lumentum's own five years. The scenarios are STANDALONE value,
  // which is what matters if the deal breaks.
  //
  // Q1 FY27 (quarter to Sep 26, 2026)
  // Revenue $1.263B (+136.5% YoY, +25.5% QoQ): components $754M, systems $508M (more
  // than tripled). Non-GAAP EPS $4.57 vs $1.10, gross margin 53.2% (39.4%), operating
  // margin 42.3% (18.7%). GAAP EPS $3.54.
  // GUIDE Q2: revenue $1.575-1.625B, operating margin 45-46%, EPS $5.90-6.20. The
  // $25.04 consensus then needs ~$7.2 a quarter in the second half; model unchanged.
  // Management cites a second large co-packaged optics win, with purchase commitments
  // above $5B. The FY26 GAAP loss was a $7.76B loss on debt extinguishment in Q4.
  // Bear point: earnings sit on peak-tight laser supply, and the share count has gone
  // from 70M to 92M basic in a year.
  // Sources: company press release, merger proxy (SEC DEFM14A). Call not read.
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
    'Sales more than doubled last quarter and the next one is guided to about $1.6B. On its own, Lumentum posts another strong year on lasers, optical switches and co-packaged optics, then growth fades quickly as supply catches up. Earnings compound in the low teens and the multiple eases. 5-yr standalone target {target} ({return} from current), {cagr} annualized.',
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
    note: 'GAAP loss, so 100% is a placeholder. Operating income was positive, and the loss comes from a $7.76B charge on retiring debt in Q4. SBC is modest at ~6% of FY26 sales.',
  },

  debtSafety: {
    netDebt: -580,          // $1.98B cash less $1.40B debt, Sep 26 2026
    ebitda: 1150,           // TTM
    fy: 'TTM Q1 FY27',
    note: 'Net cash of ~$0.58B with interest covered many times over. Step 1 GREEN.',
  },
});
