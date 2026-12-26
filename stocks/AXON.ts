import { defineStock } from './defineStock';

export const AXON = defineStock({
  ticker: 'AXON',
  name: 'Axon Enterprise',
  sector: 'Public Safety Tech / Government Platform',
  themeColor: '#FFC72C',
  currentPrice: 440.53,
  fairPriceRange: '$380 - $700',  // stockanalysis.com analyst target range (Dec 14 2026)
  shares0: 81.24,        // stockanalysis (Oct 2026)
  rev25: 3620,           // FY2026E base year: guide CUT at Q3 to $3.61-3.63B (~+30%); revGrowth[0] = FY27 (consensus $4.61B, +27%)
  fcfMargin25: 0.104,    // FCF guide cut to $350-400M / ~$3.62B revenue
  taxRate: 0.18,
  cash: 1700,            // Sep 30 2026 (8-K), before the $1.2B Skydio commitment is fully reflected (timing not stated)
  debt: 2900,            // convertible + senior notes, Sep 30 2026 (8-K)
  beta: 1.30,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 7.09,         // FY2026E adj. EPS consensus (stockanalysis, Dec 14 2026; range $6.35-7.62; FY27E $9.33 +32%). Prior: $7.65.
  rsRating: 78,  // estimated by rs_rating.py, 2026-12-24 (IBD 45 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  ratingOverride: 'HOLD',  // RS collapsed to 13 (from 92), now recovering (45, Oct 2026) but not yet strong; the stock is down ~42% in a year. Model STRONG BUY (~17% base CAGR) rests on 25% EPS compounding for a Burry-Tragic SBC name (~16% of rev, thin GAAP NI) at ~55× FY26E with no margin for error; HOLD until momentum confirms (RS 70+). (Street median +65%.)
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  // Q3 2026 UPDATE (Nov 5, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $909M (+28%; consensus ~$936M, a miss), adj. EPS $1.72 (vs ~$1.89),
  // adj. EBITDA $236M (25.9%). Software & services $437M (+43%), devices $472M
  // (+16%). ARR $1.75B (+40%), NRR 126%, contracted bookings $15.8B (+39%).
  // Adj. GM 59.2% (62.7% a year ago); FCF −$19M. FY26 GUIDE CUT: revenue
  // $3.61-3.63B (~+30%, from +32-34%), FCF $350-400M (from ~$450M); EBITDA
  // margin ~25.6%. Q4 revenue $0.99-1.01B vs $1.07B expected.
  // CALL (full transcript): ~$130M of federal Dedrone revenue slipped ($30M out of Q3,
  // ~$100M out of Q4) and is now out of guidance; management blames election and procurement
  // timing. The CFO put memory costs at ~50 bps of margin in 2026 and MORE THAN FOUR TIMES
  // that in 2027, continuing into 2028. Inventory reaches target in Q1 or early Q2 2027;
  // ~60% FCF conversion by 2028, "not a firm guide". Formal 2027 outlook comes in February.
  // BEAR POINT: the 2027 memory hit (200+ bps) is larger than anything in the FY26 numbers.
  // SKYDIO: additional $1.2B (~60% cash, ~40% stock) for a 37% stake and exclusive US/Canada public-
  // safety distribution. The stock fell ~18% on the print.
  // Street (Dec 14): Buy (22), PT $380-700 (median $503.50, was $700); FY26E
  // rev $3.63B / EPS $7.09, FY27E $4.61B / $9.33.
  // MODEL: baseEps 7.65 → 7.09; FY26 base revenue and FCF margin to the cut
  // guide; FY27 growth 27% → 25%. epsCagr unchanged (FY27E is +32%).
  // Sources: SEC 8-K, Motley Fool transcript, stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $904M (+35%; software & services $398M +36%, devices $507M
  // +35%), ARR $1.6B (+39%), NRR 126%. GAAP op income $47M / NI $29M
  // (down y/y). FY26 revenue growth guide RAISED to +32-34%; adj. EBITDA
  // margin ~25.5% and FCF ~$450M held; component-cost margin pressure
  // flagged. Street: Buy (21), PT $440-830 (median $700); FY26E rev $3.70B
  // / EPS $7.65, FY27E $4.79B / $10.54. Stock $422.89 (~55× FY26E, ~40×
  // FY27E), down ~42% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 380, targetMedian: 503.5, targetHigh: 700, numAnalysts: 22 },  // stockanalysis.com (Dec 14 2026)

  revGrowth: [
    [0.18, 0.14, 0.11, 0.09, 0.08], // Bear: FY27 deceleration as AI tools commoditize, gov budget pressure
    [0.25, 0.21, 0.17, 0.14, 0.12], // Base: FY27 slight haircut vs +27% consensus, then natural deceleration
    [0.29, 0.26, 0.22, 0.18, 0.15], // Bull: international + software + defense (Dedrone) all accelerate
  ],

  fcfMargin: [
    [0.10, 0.13, 0.16, 0.18, 0.20],   // Bear: modest improvement from FY26 ~10% base, SBC drag persists
    [0.12, 0.17, 0.22, 0.25, 0.27],   // Base (FY27 trimmed: inventory build runs into early 2027, memory costs into 2028): software mix drives operating leverage, FCF inflects
    [0.17, 0.22, 0.27, 0.31, 0.34],   // Bull: full SaaS-like economics emerge by FY29-30
  ],

  exitMultiple: [22, 35, 50],

  desc: [
    'Government budgets tighten, international expansion hits regulatory friction in Europe, and Microsoft and Google AI tools chip away at Draft One and Assistant. The $15.8B backlog converts to revenue slower than hoped, and Axon keeps paying up in stock to retain AI talent — SBC stays stubborn at 15–17% of revenue and the <2.5% dilution target slips. FCF improves but never makes the leap investors expected. The market loses patience with the premium multiple and re-rates Axon as a normal govtech vendor at 25×. EPS compounds at 12% from the FY26E $7.09. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 broke the 30%-plus streak: revenue rose 28% and missed as federal counter-drone deals slipped, and full-year guidance was cut. Software (+43%) and ARR (+40%) kept accelerating. Growth holds in the mid-20s in FY27 and fades to the low-teens as the base gets bigger. Dedrone and enterprise wins keep opening new adjacencies beyond law enforcement. Management hits the <2.5% dilution target — for the first time, buybacks actually absorb SBC. FCF margin walks from ~10% to 25%+ by FY30. The market normalizes the multiple to 40× as Axon graduates from "premium growth" to "premium compounder." EPS compounds ~25%. 5yr target {target} ({cagr} annualized).',
    'The $15.8B backlog turns out to be the engine, and the AI Era Plan upgrades (+140% bookings) prove customers will pay up for new modules without being pushed. International reaches 35% of revenue. Dedrone\'s 500% bookings growth becomes a real defense business. AI product revenue keeps compounding — Vision, Guardian, Assistant become the operating system for modern policing and corrections, and switching costs harden. SBC ratio drops below 12% as revenue outruns it and buybacks scale aggressively. FCF margin reaches 34% by FY30. The market refuses to compress the multiple — Axon isn\'t "govtech" anymore, it\'s critical AI infrastructure. EPS compounds ~35%. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Government budgets tighten and AI commoditization risk rises — Draft One, BriefOne, Assistant all face Microsoft/Google competition. SBC <2.5% dilution target gets missed. ' +
      'International regulatory friction (EU data privacy, local procurement rules) slows the 100%+ growth rate. ' +
      'The backlog ($15.8B) is real but slow-converting — recognition lags booking velocity, and large federal deals already slipped in Q3 2026. At a premium forward P/E, any growth scare triggers severe multiple compression.',
    'Software and services grew 43% in Q3 2026; NRR of 126% and ARR of $1.75B confirm the moat even as hardware timing hurt the quarter. The FCF guide was cut to $350-400M on an inventory build that should ease in early 2027. ' +
      'International +100%+ and Dedrone +500% bookings open structural new TAMs. AI Era Plan bookings +140% — existing customers upgrading voluntarily. ' +
      '<2.5% dilution target is achievable: implies $600M+ buybacks against $600M SBC, which needs free cash flow to recover first.',
    'The $15.8B future contracted bookings (+39% YoY) is a multi-year revenue lock-in unlike anything in govtech. International + defense (Dedrone) + enterprise double the addressable market. ' +
      'AI product revenue +700% YoY proves the monetization cycle is early, not late. Axon Vision, Guardian, Assistant are platform extensions that increase switching costs further. ' +
      'The $1.2B Skydio investment (37% stake, exclusive US and Canada public-safety distribution) makes Axon the default drone supplier to police. If margins reach 25%+ by FY29, SBC ratio becomes manageable.',
  ],

  termGrowth: [0.025, 0.035, 0.040],
  bbRate: [0.003, 0.008, 0.015],
  ebitdaProxy: [0.10, 0.20, 0.30],
  bullMaOptVal: false,

  epsCagr: [12, 25, 35],
  exitPE: [25, 40, 55],
  prob: [20, 45, 35],

  driverOverrides: [
    {},
    {
      revPrem: [0.015, 0.015, 0.01, 0.01, 0.01],
      fcfUplift: [0.01, 0.015, 0.02, 0.025, 0.025],
    },
    {
      revPrem: [0.025, 0.025, 0.02, 0.015, 0.015],
      fcfUplift: [0.015, 0.02, 0.025, 0.03, 0.03],
    },
  ],

  debtSafety: {
    netDebt: 1200,         // Sep 2026 (8-K): ~$2.9B notes − ~$1.7B cash and investments
    ebitda: 927,           // FY26E adj. EBITDA (~25.6% × ~$3.62B); GAAP TTM EBITDA only ~$165M (SBC-heavy)
    fy: 'FY26E',
    note: 'GREEN on adj. EBITDA (~1.3×). Debt is convertible and senior notes, and the $1.2B Skydio commitment adds to funding needs; on GAAP EBITDA (SBC-burdened) leverage would look far higher.',
  },

  burry: {
    sbc: 585,
    gaapNi: 150,
    buyback: 450,
    epsBasis: 'NON_GAAP',
    fy: 'FY26 est',
    overstatementPct: 85,
    overstatementSource: 'estimated',
    note: 'Tragic — Burry explicitly cites AXON. FY26 estimates: SBC $570-600M guide (mid $585M) = ~16% of revenue. GAAP NI ~$150M → naive SBC/NI = 390%, caps at 100% even before MTM amplifier — math supports moving to 100% but 85% pin retained since Burry published it (tier unchanged). FCF guide was cut to $350-400M at Q3, so SBC runs ~156% of FCF. Management targets <2.5% dilution (was +4.5%/yr FY25), implying buybacks scale to cover SBC. Still structurally Tragic, with the improvement now slower than guided at mid-year.',
  },
});
