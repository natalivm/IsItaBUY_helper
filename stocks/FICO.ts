import { defineStock } from './defineStock';

export const FICO = defineStock({
  ticker: 'FICO',
  name: 'Fair Isaac Corp',
  sector: 'Analytics',
  themeColor: '#2979ff',
  currentPrice: 635.17,
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$490 - $1,750',  // stockanalysis.com analyst target range, Oct 7 2026 (post-FHFA cuts still filtering in; BofA $700)
  shares0: 21.56,       // Q4 FY26 diluted (FY26 average 22.99M)
  rev25: 2535,         // FY26A (Sep 2026) $2,534.9M (+27%) — base year; revGrowth[0] = FY27. Was FY25A $1,990M
  fcfMargin25: 0.408,  // FY26 FCF $1,034M
  taxRate: 0.22,
  cash: 218,           // Sep 30 2026
  debt: 5259,          // Sep 30 2026: $337.5M current + $4,921.6M long-term — up from $3.64B, borrowed for $3.0B of FY26 buybacks
  beta: 1.24,
  costDebt: 0.055,
  rsRating: 40,         // IBD RS per user, 10/10/2026 (was 27)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q4 FY26 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $657.0M (+27%, vs ~$652M consensus): Scores $413.8M (+33%), Software
  // $243.2M (+19%). Non-GAAP EPS $11.10, GAAP $8.12 — after a $65M proposed
  // litigation accrual and $27M of restructuring. FY26: revenue $2,535M (+27%),
  // non-GAAP EPS $42.99, GAAP $36.32, FCF $1,034M. Platform ARR $453M (+72%;
  // mid-40s % excluding migrations), 53% of software ARR; platform NRR 156%,
  // non-platform 82%. NO FY27 GUIDANCE: withheld while FICO negotiates custom
  // mortgage pricing for calendar 2027. The FICO Preferred Program offers
  // participating lenders NO wholesale mortgage score price increase for 2027,
  // Score 10T bundled in. Asked whether average price goes up or down, the CEO
  // declined to say. Direct licensing covers ~73% of reseller volume.
  // Balance sheet: $3.0B of FY26 buybacks took debt to $5.26B, net leverage
  // 3.29x EBITDA; buybacks PAUSED in Q4 to pay debt down, resuming later.
  // CALL (full transcript): guidance comes once 2027 pricing is settled. FICO will stop disclosing
  // program terms, prices and adoption. The CEO sees no share loss outside conforming mortgages and
  // had "no update" on GSE approval of 10T; FHA uses 10T from Jan 1 2027. Platform growth should be
  // "very high" in FY27 while services revenue falls. He called debt paydown a "1- or 2-quarter
  // thing" before buybacks return; the CFO would not commit to a date.
  // Bear point: years of price increases have stopped, and disclosure on pricing
  // will shrink: three analysts asked about blended price and got no answer. Model: FY26 is reported, so rev25 and every path roll forward
  // one year (FY27+ growth and margins unchanged, last year repeated); debt and
  // share count are now the real figures. A price freeze fits the stored path.
  // Sources: FICO release (Business Wire, Nov 4 2026); TradingKey call transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // MONOPOLY BREAK — FHFA, SEPTEMBER 2026 (the thesis-changing event)
  // ─────────────────────────────────────────────────────────────────────────
  // • Sep 4 2026: FHFA directive lets ALL approved mortgage lenders use
  //   VantageScore 4.0 for GSE loans (Pulte: Fannie/Freddie can use FICO,
  //   VantageScore, or both; VantageScore ~13% of the scoring market; FICO
  //   asked for "competitive pricing" on 10T).
  // • Sep 28-29 2026: Fannie and Freddie move to ONE pricing grid that
  //   includes VantageScore — removing the LLPA penalty that had forced
  //   lenders to price VantageScore loans worse. FICO -26% in a day (worst
  //   since 1989); ~-65% from the ATH ($1,859).
  // • Rocket Mortgage (largest US originator) names VantageScore its
  //   preferred model; TransUnion holds VantageScore 4.0 at $0.99/score
  //   through Dec 2028 — vs FICO, which roughly doubled mortgage score
  //   prices in recent years. BofA downgraded to Neutral (PT $700).
  // • Implication: FICO's mortgage-origination pricing power — the engine of
  //   FY24-26 Scores growth (Q3 FY26 B2B +49% on unit price) — is now
  //   contestable. The question is no longer IF but HOW MUCH price and share
  //   FICO gives up. Non-mortgage scores (cards/auto/personal), B2C and the
  //   Platform software business are not directly affected.
  // ─────────────────────────────────────────────────────────────────────────

  // Q3 FY26 (Jul 29, 2026): revenue $674M (+26%); Scores $459M (+41%; B2B
  // +49% on higher mortgage unit price, B2C +5%); non-GAAP EPS $12.18 (vs
  // $8.57), GAAP $10.45. Platform ARR $413M (+62%), now above non-platform;
  // NRR 148%. Repurchased ~$1.96B (1.75M shares at ~$1,149). FY26 guide
  // raised (~$2.53B revenue, ~$42.4 non-GAAP EPS per call summaries). Mgmt
  // then: no meaningful volume loss to VantageScore yet; mortgage Direct
  // Licensing Program awaiting one GSE's certification. Street (Oct 7): Buy
  // (21), PT $490-1,750 (median $1,100); FY26E EPS $42.85 / rev $2.54B,
  // FY27E $50.20 / $2.80B (likely not yet fully cut for Sep 29).



  analystConsensus: { rating: 'Buy', targetLow: 490, targetMedian: 1100, targetHigh: 1750, numAnalysts: 21 },  // stockanalysis.com, Oct 7 2026 — several PTs not yet reset after Sep 29
  // Rebuilt Oct 2026 for the FHFA monopoly break; rolled forward Dec 2026 so year 1 = FY27 (FY26A $2.535B is the base).
  // FY27+ reflects mortgage-score price cuts / share loss to VantageScore.
  revGrowth: [
    [-0.10, -0.05, 0.02, 0.02, 0.02], // Bear: forced deep mortgage-score price cuts + major lender defections; Scores shrinks
    [0.04, 0.03, 0.06, 0.06, 0.06],   // Base: FICO cuts mortgage pricing to defend share; non-mortgage + Platform carry growth
    [0.09, 0.08, 0.08, 0.08, 0.08],   // Bull: lender inertia/GSE frictions slow VantageScore; modest price concessions
  ],
  // Mortgage scores are the highest-margin revenue — price cuts hit margin disproportionately.
  fcfMargin: [
    [0.30, 0.27, 0.27, 0.27, 0.27],
    [0.36, 0.35, 0.36, 0.36, 0.36],
    [0.40, 0.40, 0.41, 0.41, 0.41],
  ],
  exitMultiple: [10, 15, 20],         // Was [17, 25, 30]: a contestable franchise no longer earns monopoly multiples
  bbRate: [0, 0.04, 0.02],

  termGrowth: [0.01, 0.025, 0.03],
  ebitdaProxy: [0.42, 0.50, 0.56],
  prob: [40, 45, 15],  // Bear weight held at 40%; bull trimmed — the policy direction is clearly against FICO

  desc: [
    'The FHFA single pricing grid plus $0.99 VantageScore pricing triggers a price war in mortgage scores: large originators follow Rocket, and FICO must cut mortgage score prices deeply to keep share. ' +
      'Scores revenue shrinks for two years before non-mortgage and Platform growth stabilize it. Margins compress as the highest-margin revenue erodes, and more than $5B of debt, run up for buybacks far above today\'s price, leaves the balance sheet stretched. ' +
      'Market treats FICO as a contested scoring vendor at ~10x EBITDA. 5yr target {target} ({cagr} annualized).',
    'FY26 closed strong (revenue +27%), but FICO gave no FY27 guidance and is offering lenders a price freeze for 2027. It keeps most mortgage share but gives back a meaningful slice of recent price increases; VantageScore takes share at the margin. Non-mortgage scores, B2C and Platform software (ARR +72%) carry low-to-mid single-digit growth. ' +
      'FCF margin settles mid-30s; buybacks, paused in late FY26 to pay down debt, resume at a slower pace. The market prices a still-dominant but no-longer-monopoly franchise at ~15x EBITDA. 5yr target {target} ({cagr} annualized).',
    'Lender inertia, GSE implementation frictions and FICO\'s brand/data quality keep VantageScore adoption slow; FICO makes modest price concessions (the Direct License Program now covers about 73% of reseller volume) and pricing power partly survives. ' +
      'Platform ARR keeps compounding. FCF margins hold ~40% and the multiple recovers toward 20x EBITDA as the worst case fails to materialize. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Bear mechanics: the September 2026 FHFA actions removed the two structural supports of FICO\'s mortgage monopoly — exclusivity and pricing-grid preference. With VantageScore at $0.99 and Rocket already switched, FICO\'s recent mortgage price hikes become the target. Price cuts land on the highest-margin revenue, and the company levered to over 3x EBITDA to buy back stock at much higher prices.',
    'The franchise is damaged, not destroyed: FICO remains the default in cards, auto and personal lending, lenders face switching costs (models, investors, MBS buyers), and Platform software is growing fast. But the mortgage pricing engine that drove FY24-26 earnings is now contestable, so the old monopoly multiple is gone. FY27 guidance was withheld, so nobody outside can yet size the cut. Verdict: HOLD — cheap on trailing EPS, but trailing EPS overstates the forward earnings power.',
    'The bull case: VantageScore adoption proves slow in practice (dual-score requirements, investor preference, data-quality concerns), FICO defends share with targeted price concessions, and Platform software becomes a real second engine. If mortgage pricing power largely survives, today\'s price embeds far too much damage.',
  ],

  ratingOverride: 'HOLD',  // Oct 2026: thesis broken by the FHFA single pricing grid + VantageScore at $0.99. The DCF still screens BUY off historically strong cash flows, but trailing EPS overstates forward earnings power while the extent of mortgage price cuts/share loss is unknown. HOLD until the pricing response is visible in results.

  debtSafety: {
    netDebt: 5042,         // Sep 30 2026: $5,259M debt − $218M cash
    ebitda: 1532,          // implied by the company's 3.29x net leverage
    capexToOcf: 0.04,      // FY26: $37.7M / $1,072M
    interestCoverage: 7.6, // FY26 GAAP op income $1,266M / $165.6M other expense, net (proxy: interest is not split out)
    fy: 'FY26',
    note: 'Net leverage 3.3× after $3.0B of largely debt-funded FY26 buybacks, now paused to pay debt down. Interest is well covered and capex is tiny, but the EBITDA underneath is the mortgage pricing now under regulatory and competitive attack. Altman Z not sourced, so the last Step-3 check is unverified.',
  },

  burry: {
    sbc: 186,
    gaapNi: 835,
    buyback: 3046,
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 18,
    overstatementSource: 'estimated',
    note: 'FY26 actuals: SBC $186M (7% of revenue), GAAP NI $835M, buybacks $3.0B, largely debt-funded and well above today\'s price — excellent SBC coverage, poor timing; paused in Q4. Estimate held at 18%. Ok (downgraded from original 22% after TIKR refresh confirms even cleaner profile). FY25 TIKR actuals: SBC $157M (7.3% of revenue — excellent), buybacks $1,619M (LTM $1,923M = **12× SBC coverage** — best ratio in our entire coverage). Diluted shares 29.26M (FY21) → 24.11M (LTM) = **−17.6% over 5 years** at −3.8%/yr. This is the strongest net buyback profile in our 70-stock universe. SBC = 18% of CFO (elite); SBC = 18% of FCF — far cleaner than DDOG/ZS/AXON (66-3,222%). Model behaves like Moody\'s/SPGI/VeriSign-style monopoly compounder rather than dilution-dependent SaaS. Risk note: FICO funds buybacks partly with debt issuance, which adds modest financial risk but is manageable given 50%+ operating margins.',
  },
});
