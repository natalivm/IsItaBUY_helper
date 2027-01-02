import { defineStock } from './defineStock';

export const SIMO = defineStock({
  ticker: 'SIMO',
  name: 'Silicon Motion Technology',
  sector: 'Semiconductors / NAND Flash Controllers',
  themeColor: '#005bac',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 153.52,   // very volatile; 52wk ~$70-$355
  fairPriceRange: '$328.75 avg',  // 9 analysts, MarketBeat, Dec 13 2026
  shares0: 34,            // ~33.7M ADS; mkt cap ~$10.4B
  rev25: 886,             // FY2025 revenue $885.6M (+10.2%); nine months of 2026 $1.353B + Q4 guide $588-616M = ~$1.96B (+121%)
  fcfMargin25: 0.08,      // FY25 FCF margin just 0.7% ($6.3M) and operating cash flow is -$351M for the first nine months of 2026 on the inventory build; normalizes ~12-15%
  taxRate: 0.14,          // ~12-15% effective
  cash: 846,             // Sep 30 2026 cash & equivalents ($954M incl. restricted)
  debt: 1150,            // 0% convertible notes due Aug 2031, issued in Q3 2026 (carried at $1,126.5M)
  beta: 1.4,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 13.63,         // FY2026E non-GAAP EPS — Yahoo Finance consensus (Nov 18 2026, 10 analysts, range $13.06-14.52; FY27E $21.55). Nine months $8.36 + Q4 guide at a 20% tax rate gives ~$13.5. Prior $11.14 (Sep). Base 8% CAGR leaves FY31E at ~$20, below FY27E: a surge, then a roll-over.
  rsRating: 48,  // estimated by rs_rating.py, 2026-12-31 (IBD 92 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // ratingOverride removed at the Q2 2026 review; the rating is the model's own.

  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $560.2M (+131% y/y, +24% q/q), above the $519-541M guide. SSD
  // controllers +20-25% q/q, eMMC/UFS -10-15% q/q, Ferri & boot drives +75-80%
  // q/q. Non-GAAP GM 53.7%, op margin 32.1%, EPS $4.35/ADS (GAAP $1.91). Dividend
  // raised 15% to $2.30/yr. Q4 GUIDE: revenue $588-616M, GM 54-55%, op margin
  // 36-37%. BEAR POINT: operating cash flow was -$256M in Q3 (-$351M for nine
  // months), inventory reached $871M, and the ramp was funded with $1.15B of 0%
  // convertibles due 2031 — the net-cash balance sheet is gone.
  // CALL (transcript read): 2027 revenue growth of at least 40% with gross margin
  // in the low-to-mid 50s; solutions (Ferri + boot drives) over 40% of revenue,
  // heading toward half; SSD controllers flat to slightly down in Q4; the notes
  // should cover working capital for a couple of years, with inventory still
  // growing in Q4. Singapore arbitration result pending. Analysts pressed on NAND
  // price exposure, consumer weakness and inventory funding.
  // MODEL: baseEps $11.14 -> $13.63 (same fiscal year); epsCagr cut 2 pts in
  // each case; exit multiples unchanged. Post-print consensus (Yahoo, Nov 18):
  // FY26E $13.63, FY27E $21.55 / rev $2.75B. Analyst target below is MarketBeat's
  // December average.
  // Sources: Silicon Motion 6-K press release (SEC); Webull transcript; Yahoo Finance.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 30, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Third straight record quarter. Revenue ~$451M (+127% y/y), well above the
  // $393-411M guide. Gross margin 50.2% (hit the 50% target). Non-GAAP NI
  // $83.1M, $2.43/ADS. Q3 GUIDE: revenue $519-541M (+15-20% q/q, +114-124%
  // y/y), non-GAAP gross margin 50-51%, op margin 27.5-28.5%. FY26 revenue
  // to more than double; op margin targeted >30% exiting the year. Street
  // revisions huge: FY26E EPS $11.14 / FY27E $15.87 (vs TIKR $8.71 / $10.22
  // in June); revenue $1.87B / $2.43B. Strong Buy (12), PT $325-450, median
  // $352.5 — stock $263.90 now BELOW the low target, ~24x FY26E / ~17x
  // FY27E. Net: the "above the Street target" argument is gone; what remains
  // is peak-cycle risk in NAND — model and narrative both HOLD, no override.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 328.75, numAnalysts: 9, asOf: 'Dec 13, 2026' },  // MarketBeat, after the latest report. 9 Buy. Before it: $325-450, median $352.50 (Sep 30)

  epsCagr: [2, 8, 16],    // each cut 2 pts at Q3 2026: the FY26 base rose 22%, so part of the old growth is now in the base
  exitPE: [12, 16, 22],
  prob: [35, 45, 20],

  revGrowth: [
    [1.19, -0.05, -0.10, -0.05, 0.00], // Bear: FY26 = 9M actuals + low end of the Q4 guide (was 1.00), then the NAND cycle rolls over hard
    [1.21, 0.36, 0.03, -0.05, 0.02],   // Base: FY26 = 9M actuals + Q4 guide midpoint, ~$1.96B (was 1.10); FY27 +36% (was +25%) vs management's 'at least 40%', then cyclical flattening
    [1.21, 0.42, 0.12, 0.06, 0.05],    // Bull: FY27 above management's 'at least 40%'; AI-storage controller demand compounds
  ],
  fcfMargin: [
    [-0.20, 0.08, 0.10, 0.11, 0.12],   // 2026: nine-month FCF is about -$400M on working capital
    [-0.20, 0.10, 0.13, 0.14, 0.15],   // FCF recovers as the inventory/WC build normalizes
    [-0.20, 0.13, 0.16, 0.18, 0.20],
  ],
  exitMultiple: [10, 15, 20],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.02],
  ebitdaProxy: [0.16, 0.22, 0.26],
  bullMaOptVal: false,

  desc: [
    'The NAND cycle rolls over after the surge; controller orders normalize and pricing softens. EPS compounds only ~2% from the FY2026E $13.63 base and the market reprices SIMO as a cyclical small-cap at ~12x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 35%.',
    'Enterprise and AI SSD-controller demand sustains growth off the elevated base for a few years before normalizing, and SIMO holds its design-win franchise. Q3 2026 revenue rose 131% to $560M and Q4 is guided to $588-616M. EPS compounds ~8% from the $13.63 base (a 2027 surge, then a cyclical roll-over) at a ~16x exit multiple. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. A high-quality fabless franchise on peak-cycle earnings, with the ramp currently consuming cash.',
    'AI-storage controllers turn the surge structural, enterprise SSD scales, and SIMO compounds revenue and margins off a fabless cost base. EPS compounds ~16% from the $13.63 base and the market sustains a premium ~22x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 20%.',
  ],

  thesis: [
    'Bear mechanics: SIMO is a small-cap fabless semi whose earnings swing violently with the NAND pricing cycle. The current revenue surge is cycle-driven, not structural — TIKR estimates already model a roll-over after FY28 — and customer concentration amplifies order volatility. ' +
      'On peak-cycle earnings, any NAND rollover or AI-capex digestion compresses both earnings and the multiple at {spot}.',
    'The franchise is genuinely good — and the story is more than just the cycle: NAND makers are structurally outsourcing controllers and exiting consumer/edge, handing Silicon Motion durable share, while MonTitan enterprise/AI (CMX/KV-cache) scales from 2 to ~7 CSP customers and boot drives ramp into NVIDIA AI-GPU platforms, all backed by a rare multi-NAND-maker sourcing moat. Record revenue, sequential growth all year, and gross margin already past the old 50% target. ' +
      'Q3 beat again (revenue +131%, a gross margin near 54%) and Q4 is guided higher, while the share price has fallen sharply to {spot}. These are still peak-cycle earnings in a notoriously cyclical NAND market, and the ramp is consuming cash: operating cash flow is negative this year and inventory was funded with a $1.15B convertible note. The pullback has improved the entry; size it for the cycle.',
    'The bull case: enterprise and AI SSD-controller demand turns the surge structural, SIMO compounds revenue and margins off a fabless cost base, and the market sustains a premium multiple. ' +
      '{target} is achievable if the cycle stays strong for years. Probability 20% — high reward, but cyclical and concentrated at a rich entry.',
  ],

  burry: {
    sbc: 26,
    gaapNi: 123,
    buyback: 24,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 45,
    overstatementSource: 'estimated',
    note: 'Critical. FY25 SBC ~$26M vs GAAP NI ~$123M = ~21% naive (TIKR); the ~4-5x stock run off the trough adds a large MTM amplifier on options granted at far lower prices, partly offset by a ~$24M buyback (~= SBC). Absolute comp stays small thanks to the capital-light fabless model, but the parabolic re-rating inflates true owner-earnings cost.',
  },

  debtSafety: {
    netDebt: 304,          // Sep 30 2026: $1,150M convertible notes − $846M cash
    ebitda: 720,           // Q3 2026 non-GAAP op income $180M annualized — approximate, before D&A
    fy: 'Q3 2026',
    note: 'GREEN at ~0.4×, but no longer net cash: Silicon Motion issued $1.15B of 0% convertible notes due 2031 in Q3 2026, against $846M of cash. The money is funding inventory ($871M, up from $673M a quarter earlier) while operating cash flow is negative. The risk is an inventory write-down if the NAND cycle turns, plus dilution from the notes.',
  },
});
