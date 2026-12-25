import { defineStock } from './defineStock';

export const TXN = defineStock({
  ticker: 'TXN',
  name: 'Texas Instruments',
  sector: 'Semiconductors · Analog & Embedded',
  themeColor: '#c8102e',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-21',
  currentPrice: 293.69,
  fairPriceRange: '$342 avg, $385 high',  // 35 analysts, avg $341.55; Baird and Cantor at $385 (Dec 2026 coverage). Low not found.
  shares0: 911,           // ~910M shares on the Apr 15 2026 10-Q cover; buybacks were small this year ($636M TTM)
  rev25: 17680,           // FY2025 revenue ~$17.7B (Q3'25 $4.73B implied by Q3'26 +28%); revGrowth[0] = FY26 (~$22.3B: Q2 +23%, Q3 $6.06B, Q4 guide $5.8-6.3B)
  fcfMargin25: 0.35,
  taxRate: 0.13,
  cash: 8100,             // Sep 30 2026: cash + short-term investments
  debt: 13555,            // Sep 30 2026: $12.9B LT + $0.65B current (third-party read of the 10-Q; Jun 30 was $14.15B)
  beta: 1.0,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 9.06,          // FY2026E EPS, consensus ~$9.06 (Dec 2026); FY27E ~$11.60 (+28%, up from ~$10.10 ninety days earlier), high $13.50
  rsRating: 82,           // ESTIMATED 12/21/2026 from IBD-style weighted 12-month performance — replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',    // data-center sales nearly doubled, but it is still a minority of an industrial/auto-driven book

  // Q3 2026 (reported Oct 21, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $6.06B (+28% YoY, +11% QoQ) vs ~$5.93B consensus. Analog $4.91B
  // (+32%), Embedded $858M (+21%), Other $286M (-6%). GM ~64%, operating
  // profit $2.87B (+73%, 47% margin). EPS $2.62 vs ~$2.42-2.44. Q4 GUIDE:
  // revenue $5.8-6.3B (midpoint ~flat QoQ against a seasonal mid-single to
  // 10% decline), EPS $2.45-2.79. Data-center sales nearly doubled; industrial
  // recovering. TTM OCF $9.9B, capex $2.58B (2026 guide $2-3B, high end), TTM
  // FCF $8.42B incl. $1.1B CHIPS Act proceeds. Returned $5.8B TTM ($5.17B
  // dividends, $0.64B buybacks). Stock ~70% up on the year, off its ~$332
  // June high. The capex cycle is ending, which is the FCF story; the analog
  // cycle turning up is the EPS story.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [5, 12, 17],   // Base: FY27 ≈ consensus (+28%) then ~9%/yr ≈ 12% over five years
  exitPE: [18, 24, 28],   // 10-year range roughly 18-30× forward; 24× is the mid-cycle norm for a dividend-grower of this quality
  prob: [25, 50, 25],

  revGrowth: [
    [0.25, 0.06, -0.06, 0.02, 0.04],   // Bear: FY26 locked, a short 2027 upturn, then the analog cycle rolls over
    [0.26, 0.17, 0.08, 0.06, 0.06],    // Base: FY27 ~consensus, then mid-single-digit secular analog growth
    [0.26, 0.22, 0.12, 0.09, 0.08],    // Bull: industrial upcycle runs long, data center and auto content compound
  ],
  fcfMargin: [
    [0.32, 0.30, 0.28, 0.30, 0.31],
    [0.36, 0.38, 0.40, 0.40, 0.40],    // capex falls back toward ~10% of revenue as the 300mm build-out completes
    [0.38, 0.42, 0.44, 0.44, 0.44],
  ],
  exitMultiple: [14, 19, 23],

  desc: [
    'The 2026 upturn proves to be a normal analog cycle rather than a new plateau: orders peak in 2027, industrial and auto customers rebuild and then work down inventory, and pricing pressure from Chinese analog suppliers caps the recovery in margin. ' +
      'EPS compounds at only ~5% from the FY26 base and the multiple settles at a trough-cycle 18×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'The analog recovery follows consensus through 2027 and then reverts to TI\'s long-run mid-single-digit growth. The real change is cash: with the 300mm fab build-out done, capex falls back toward 10% of revenue and free cash flow per share steps up, funding the dividend and a return to buybacks. ' +
      'EPS compounds at ~12% from the FY26 base and the stock holds a 24× mid-cycle multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized — plus a dividend near 2%.',
    'The industrial upcycle runs long and data-center power plus auto content add a structural layer on top. TI\'s internal manufacturing cost advantage widens gross margin toward the high-60s as the new fabs fill, and EPS compounds at ~17%. ' +
      'The market pays a premium 28× for a cycle that looks secular. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  thesis: [
    'Bear mechanics: analog is the most cyclical part of semis after memory, and TI\'s exposure is the industrial and auto book that cycles hardest. The 2023-2025 downturn took revenue from ~$20B to ~$16B; a repeat after a 2027 peak would hit a company carrying the depreciation of a $5B/year capex program. ' +
      'Chinese mature-node analog makers are taking share at the low end. At {spot} the stock already trades above its historical multiple on peak-ish earnings.',
    'TI spent five years building 300mm capacity that rivals cannot match on cost, and 2026 is the first year the payback shows: revenue +26%, operating margin back near 47%, and FCF more than tripling. ' +
      'The question is not whether the business is good — it is one of the best-run in semis — but how much of the recovery {spot} already pays for. On consensus EPS the base case is a fair return with a dividend, not a bargain.',
    'The bull case needs the cycle to look secular: data-center power, factory automation and EV content growing faster than units, with TI\'s fabs letting it take share on price at high margin. ' +
      'Every point of gross margin on a ~$25B revenue base is worth ~$0.25 of EPS; a fab-utilization driven return to the 2022 peak margin structure gets EPS well above $20 by 2031.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  ebitdaProxy: [0.45, 0.52, 0.57],
  bullMaOptVal: false,

  burry: {
    sbc: 360,               // est. — ~$320-350M/yr in 2024-25; 2026 dollar figure not found
    gaapNi: 8200,           // est. FY26: ~$9.06 EPS × ~910M shares
    buyback: 636,           // TTM to Sep 30 2026
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC ~4% of GAAP net income; TI reports GAAP EPS with no adjustments. ~1.5× 3-year amplifier and buybacks below SBC-plus-dividend → ~10% estimated. Pristine.',
  },

  debtSafety: {
    netDebt: 5455,          // Sep 30 2026: $13.56B debt − $8.1B cash & ST investments
    ebitda: 12500,          // est. FY26: operating profit ~$9.9B + D&A ~$2.6B
    fy: 'FY26E',
    note: 'Net debt ~$5.5B against ~$12.5B EBITDA (~0.4×, GREEN). The debt funded the fab build-out while the dividend kept growing; falling capex is what pays it down.',
  },
});
