import { defineStock } from './defineStock';

export const DUOL = defineStock({
  ticker: 'DUOL',
  name: 'Duolingo',
  sector: 'EdTech · Language Learning · AI Platform',
  themeColor: '#58cc02',
  currentPrice: 173.78,
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$108 - $210',  // stockanalysis.com analyst target range (Nov 9 2026)
  shares0: 47.1,       // Sep 30 2026 shares outstanding (50.8M fully diluted)
  rev25: 1040,         // FY2025A; revGrowth[0] = FY26 (guide raised to $1,221M, +18%), FY27E $1.39B (Nov 2026 consensus)
  fcfMargin25: 0.35,
  taxRate: 0.24,       // company guide 23-25%
  cash: 1484,          // Sep 30 2026: $1,240M cash + $134M short-term + $110M long-term investments
  debt: 86,
  beta: 0.85,
  costDebt: 0,
  modelType: 'EPS_PE',
  baseEps: 2.65,       // FY26E GAAP-equivalent EPS, DERIVED from the Q3 2026 guide: $323M adj. EBITDA − ~$171M SBC (14% of revenue) − ~$17M D&A + ~$40M interest income (Q3 run-rate, est.) = ~$175M pre-tax, 24% tax, ~50.5M diluted shares. Q3 actual was $0.54. Prior $3.40 assumed ~$150M SBC and a lower tax rate. Cross-check: consensus FY26E net income $137M / ~50.5M = ~$2.72 (Nov 9). Street non-GAAP FY26E $6.68 adds back SBC; FY25 GAAP $11.77 was inflated by a one-time tax benefit.
  rsRating: 96,  // estimated by rs_rating.py, 2026-12-30 (IBD 69 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'DISRUPTION_RISK',
  // Q3 2026 UPDATE (Nov 3, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Users re-accelerated hard: DAU 64.9M (+29%, from +23%), MAU 153.1M (+13%), paid
  // subs 13.1M (+14%). Revenue $309.0M (+14%; guide ~$302M), bookings $316.1M (+12%;
  // guide ~$307M), subscription bookings +16%. Adj. EBITDA $78.7M (25.5%, down from
  // 29.5%), FCF $75.3M. Net income $27.2M, GAAP EPS $0.54 — an EPS miss; the
  // $5.95 a year ago held a $222.7M one-time tax benefit. Stock jumped ~25%.
  // GUIDE RAISED: FY26 bookings $1,296M (+12%, top of the old +10-12%), revenue
  // $1,221M (+18%), adj. EBITDA $323M (26.5%), SBC ~14% of revenue, tax 23-25%. Q4
  // bookings $382M (+13%), revenue $322M (+14%). 2027 outlook comes in February.
  // Bear point: users grow twice as fast as revenue, and margins fell 4 points.
  // $82M spent so far of the $400M buyback; ~$1.5B cash and investments.
  // Model: FY26 growth now locked near +17-18% in every case; baseEps 3.40→2.65
  // because the guide's own SBC and tax rate do not support the old figure.
  // epsCagr / exitPE HELD until the 2027 margin outlook.
  // CALL (transcript): Q4 daily-user growth should be similar to Q3. 2027 leans harder on
  // monetization (longer trials, in-app purchases, better ads). A Video Call now costs under $0.01
  // to run, from ~$0.30. The Max tier is being phased out into Super Family. Bear point: the CFO
  // sees paid-subscriber growth bottoming only in a couple of quarters; Q4 EBITDA is ~flat y/y.
  // Post-print Street (Nov 9): Hold (24), PT $108-210 (median $155). FY26E net income $137M is
  // ~$2.72 a share on ~50.5M diluted, which supports the derived 2.65. The published EPS
  // consensus ($6.68; FY27E $7.81) adds back stock pay. FY27E revenue $1.39B.
  // Sources: Duolingo 8-K letter (Q3 2026); TradingKey transcript; stockanalysis.com; Zacks.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // DAUs +23% (accelerating 2pts q/q), revenue $298.5M (+18%), bookings
  // $289.1M (+8%, +6% cc), adj. EBITDA ~$77M (~26%). FY26 guide HELD:
  // bookings +10-12%, revenue +15-18%; adj. EBITDA margin raised to 26.5%;
  // FCF >$375M. Q3 guide: bookings ~$307M (+9%), revenue ~$302M (+11%).
  // Stock fell ~11% on the cautious bookings outlook. Street: Hold (24; 16
  // Hold), PT $80-210 (median $137.50 — BELOW spot); FY26E rev $1.21B,
  // FY27E $1.37B. Stock $149.92, down ~57% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [5, 15, 25],
  exitPE: [12, 22, 30],
  prob: [35, 40, 25],

  analystConsensus: { rating: 'Hold', targetLow: 108, targetMedian: 155, targetHigh: 210, numAnalysts: 24 },  // stockanalysis.com (Nov 9 2026)
  revGrowth: [
    [0.17, 0.08, 0.05, 0.04, 0.02],   // Bear: bookings slowdown flows into revenue; AI tutors substitute
    [0.174, 0.14, 0.15, 0.14, 0.12],   // Base: FY26 ≈ $1.22B guide, FY27 ≈ consensus, DAU gains monetize from FY28
    [0.18, 0.20, 0.22, 0.20, 0.18],   // Bull: 100M DAUs, ARPU recovers, new subjects scale
  ],
  fcfMargin: [
    [0.22, 0.20, 0.18, 0.16, 0.14],
    [0.22, 0.26, 0.30, 0.33, 0.35],
    [0.24, 0.28, 0.33, 0.37, 0.40],
  ],
  exitMultiple: [8, 18, 25],
  desc: [
    'The user surge does not pay: daily users grew 29% in Q3 2026 but revenue only 14%, and the gap never closes as free users fail to convert. ' +
      'AI-native tutors from ChatGPT, Apple, and Meta accelerate substitution of casual learners. ' +
      'Bookings growth slides again and revenue growth stalls at mid-single digits. ' +
      'Margins stay compressed with no payoff, and the stock re-rates to 12x on deteriorating earnings power. 5yr target {target} ({cagr} annualized).',
    'The deliberate 2026 slowdown proves temporary: DAU growth re-accelerated to 29% in Q3 and bookings to 12%, with more to follow in 2027-2028 as conversion improves on the larger base. ' +
      'Earnings compound at 15% annually from the recurring ~$2.65 GAAP base and the stock settles at 22x. 5yr target {target} ({cagr} annualized).',
    'Duolingo hits 100M DAUs ahead of schedule, unlocking a massive monetization base as ARPU recovers post-friction-removal. ' +
      'Subject expansion into math, test prep, and corporate training adds premium revenue streams, while Video Call, now cheap enough to offer widely, proves AI is a tailwind not a threat. ' +
      'Platform re-rating as a dominant AI-native education company drives 30x earnings multiples and 25% EPS compounding. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.01, 0.025, 0.035],
  waccAdj: [0.015, 0, -0.01],
  ebitdaProxy: [0.10, 0.25, 0.35],
  bullMaOptVal: 91.63 * 46.23 * 0.10,

  driverOverrides: [
    {
      bbRate: 0.005,
    },
    {
      revPrem: [0.02, 0.02, 0.02, 0.01, 0.01],
      fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.02],
      bbRate: 0.015,
    },
    {
      revPrem: [0.03, 0.03, 0.03, 0.03, 0.03],
      fcfUplift: [0.015, 0.02, 0.02, 0.025, 0.025],
      bbRate: 0.02,
    },
  ],

  debtSafety: {
    netDebt: -1398,        // Sep 30 2026: ~$1.48B cash and investments − ~$0.09B leases/debt (Jun 2026)
    ebitda: 323,           // FY26E adj. EBITDA (26.5% margin guide)
    fy: 'FY26E',
    note: 'Net cash ~$1.4B, essentially debt-free. Step 1 GREEN.',
  },

  burry: {
    sbc: 137,
    gaapNi: 120,
    buyback: 42,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 45,
    overstatementSource: 'estimated',
    note: 'Critical (downgraded from original Tragic 75% estimate after TIKR refresh). FY25 actuals: SBC $137M (just 12.8% of revenue — much lower than my $300M estimate; in NOW/PLTR territory rather than DDOG/ZS), buybacks $42M (covers 31% of SBC — partial offset). FCF margin 37.9% is genuinely elite — cash generation is real, not just SBC addback (SBC = 32.6% of CFO vs DDOG 70%, ZS 66%). The dilution story is post-IPO normalization: 23M (FY21) → 48M shares (LTM) = +107% but mostly from IPO + 2022 follow-ons. Post-IPO from FY22→LTM = +22.7% / +7.1%/yr (still elevated). GAAP just turned profitable (operating margin 14.8% LTM). Elite consumer-subscription economics + improving capital allocation = reclassified out of broken-SaaS cohort.',
  },
});
