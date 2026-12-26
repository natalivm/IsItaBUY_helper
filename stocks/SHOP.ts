import { defineStock } from './defineStock';

export const SHOP = defineStock({
  ticker: 'SHOP',
  name: 'Shopify',
  sector: 'E-commerce Infrastructure / Payments',
  themeColor: '#95BF47',
  currentPrice: 179.99,
  fairPriceRange: '$120 - $220',  // stockanalysis.com analyst target range, Nov 5 2026
  shares0: 1291,       // Q3 2026 diluted weighted average (was 1,307M)
  rev25: 11600,
  fcfMargin25: 0.17,
  taxRate: 0.18,
  cash: 4727,          // Sep 30 2026 cash + marketable securities (8-K); the old $8.5B was stale
  debt: 0,             // no convertible notes or borrowings shown in the Q3 2026 release (was $1.1B)
  beta: 2.10,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 1.91,       // FY2026E non-GAAP EPS — stockanalysis.com consensus (Nov 5 2026, range $1.76-2.06; unchanged by the Q3 print). FY27E was $2.45 on Oct 8, not re-checked. Raised from $1.82 after Q2 2026 beat. Prior: ~$1.82 on 06/26 spot-check. Q1 2026 (qtr end Mar 31): rev $3.17B +34% YoY, adj EPS $0.36 (beat), GMV $101B +35%, FCF ~15% margin. Base CAGR (28%) + exit P/E (45) unchanged — already aligned with consensus.
  rsRating: 97,  // estimated by rs_rating.py, 2026-12-24 (IBD 99 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',

  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Growth held, gross margin did not move, and the stock fell ~15% on the
  // day. Revenue $3.742B (+32%, in line), GMV $119.1B (+29%, +30% cc), MRR
  // $230M (+19%). Merchant Solutions revenue +35%, Subscription +20%. Gross
  // profit $1.781B (+28%; 47.6% margin vs 48.9%), operating income $568M (vs
  // $343M, 15.2%), non-GAAP EPS $0.49 (vs $0.34), GAAP $0.36. FCF $816M, a
  // 22% margin (18% a year ago); mgmt says only ~150bps of the gain is
  // structural, the rest being a marketing pause, tax timing and an
  // accounting change on merchant cash advances. Opex 32% of revenue (37%).
  // Buybacks $562M in the quarter. Q4 GUIDE: revenue growth low-30s, gross
  // profit high-20s, opex 29-30% of revenue, FCF margin in line with Q4 2025.
  // CALL (full transcript): B2B GMV +74%, international +32%, offline +30%,
  // Payments penetration above 68%, Shop Pay GMV +50%; AI-channel orders
  // +3.3x and converting better than organic search, but delegated agent
  // purchasing still tiny. No 2027 guide. BEAR POINT: subscription gross
  // profit is growing slower than its revenue on Sidekick AI cost, and
  // analysts pressed on Q4 FCF not improving. Street (Nov 5): Buy, 55
  // analysts, PT $120-220 (median $180); FY26E rev $15.3B, EPS $1.91, both
  // unchanged. MODEL: no growth, margin or multiple change; cash, debt and
  // share count refreshed. Sources: 8-K press release, singjupost transcript,
  // stockanalysis, stockstory.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 5, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // "Monster quarter" — 30%+ growth in GMV, revenue, gross profit AND FCF.
  // GMV ~$115.6B (+32%, 5th straight quarter >30%). Revenue $3.58B (+34%,
  // +33% cc). Gross profit $1.71B (+31%). Operating income $488M (vs $291M,
  // ~13.6% margin). FCF $654M (vs $422M), 18% margin (16% y/y).
  // Q3 GUIDE: revenue growth low-30s %, gross profit $ growth mid-to-high
  // 20s, opex 33-34% of revenue, FCF margin high-teens to low-twenties.
  // Mgmt leaning further into agentic-commerce infrastructure (UCP, selling
  // inside ChatGPT/Copilot/Google). Stock ~$117 (Jul 31) → ~$149 post-print →
  // ~$138 (Sep 21) → $170.85 (Oct 9), now at the analyst mean target. Street:
  // Buy, 54 analysts, PT $120-220 (median $177.5); FY26E rev $15.25B (+31%),
  // FY27E $19.2B (+26%). ~89× FY26E non-GAAP EPS. Net: growth sustaining
  // well above the old base path; valuation is the only real debate.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 120, targetMedian: 180, targetHigh: 220, numAnalysts: 55 },  // stockanalysis.com, Nov 5 2026

  revGrowth: [
    [0.28, 0.14, 0.10, 0.09, 0.08], // Bear: FY26 ~locked by H1 +34%; decelerates sharply from 2027
    [0.30, 0.24, 0.17, 0.14, 0.12], // Base: FY26/FY27 ≈ consensus $15.25B / $19.2B (incl. revPrem), normalizes 2028+
    [0.34, 0.28, 0.21, 0.17, 0.14], // Bull: agentic + B2B + international sustain acceleration
  ],

  fcfMargin: [
    [0.17, 0.17, 0.18, 0.18, 0.19], // Bear: margins hold but don't expand
    [0.18, 0.20, 0.22, 0.23, 0.24], // Base: gradual operating leverage continues
    [0.20, 0.23, 0.26, 0.28, 0.30], // Bull: payments + AI productivity drive margin expansion
  ],

  exitMultiple: [25, 40, 55],

  desc: [
    '2026 momentum fades as macro headwinds dampen SMB formation and Amazon intensifies competition. ' +
      'GenAI agents commoditize Shopify\'s AI edge as competing platforms close the gap. GMV growth slows to low teens; Shopify Payments take-rate compresses. ' +
      'Revenue decelerates sharply from 2027; the multiple compresses to ~25× as market reprices SHOP toward mature-platform status. EPS growth ~14% from $1.91 base. 5yr target {target} ({cagr} annualized).',
    'Shopify sustains the 2026 trajectory (Q1 +34%, Q2 +34%, Q3 +32%, Q4 guided to the low 30s): FY2026 revenue grows ~32%, followed by gradual normalization. B2B (GMV +74% in Q3), offline and international each add durable growth vectors. ' +
      'UCP becomes the de-facto agentic commerce standard; Shopify Payments penetration climbs past 70% (68% in Q3). Operating margins expand from the mid-to-high teens toward 24% by FY30. ' +
      'EPS compounds at ~25% from the $1.91 FY2026 base (revenue plus margin expansion). The multiple de-rates to 40× through earnings growth. 5yr target {target}, {cagr} annualized — the business compounds but the price already discounts most of it.',
    'Agentic commerce inflects growth above 30% for multiple years. UCP network effects lock in merchants across ChatGPT, Copilot and Google surfaces. ' +
      'B2B scales to $2B+ revenue, Shop Pay becomes the Internet\'s default checkout outside the US, international sustains 45%+ GMV growth. ' +
      'FCF margin reaches 30%+ by FY30. EPS compounds at ~32% from $1.91 base. Multiple holds 50× given platform position. 5yr target {target}, {cagr} annualized.',
  ],

  thesis: [
    'E-commerce TAM saturates. Amazon Multi-Channel Fulfillment + Walmart Marketplace + TikTok Shop erode SMB acquisition. 2026 momentum proves transitory. ' +
      'Merchant solutions take-rate compresses as Stripe, Adyen and Meta-native checkout compete. Operating leverage stalls. ' +
      'At {spot} against $1.91 of FY2026E EPS, even modest deceleration from 32% triggers severe multiple compression. Growth is the entire valuation justification.',
    'SHOP\'s flywheel keeps spinning off the 2026 base. UCP becomes the agentic commerce standard; Shopify is embedded in ChatGPT/Copilot/Google as the de-facto checkout. ' +
      'Shop Pay approaches 70%+ GMV penetration. Operating leverage delivers 200-300 bps/yr of margin expansion. Buybacks scale as FCF compounds. ' +
      'Quality commerce-infrastructure compounder — returns of {cagr} annualized from {spot} if ~25% EPS growth materializes.',
    'AI-driven entrepreneurship inflection: Sidekick + agentic tools make starting a commerce business radically easier, expanding the addressable merchant base. ' +
      'UCP network effects lock in Shopify at the center of all AI-native commerce. International + B2B cross the compound threshold simultaneously. ' +
      'Operating margins reach 28%+ by FY30. EPS compounds at ~32% from the $1.91 base. The multiple holds 50×. {cagr} annualized from current entry.',
  ],

  termGrowth: [0.025, 0.035, 0.040],
  bbRate: [0.005, 0.010, 0.015],
  ebitdaProxy: [0.18, 0.25, 0.32],
  bullMaOptVal: false,

  // Recalibrated 10/11/2026 (targets too high): was [14,28,35] / [28,45,60] / prob [20,45,35] → base $295, above the highest
  // analyst target ($220). EPS can outgrow ~19% revenue on margin expansion, but not by 9pts for five years; and a 45×
  // (bull 60×) exit five years out assumes growth is still ~25%+ then.
  epsCagr: [14, 25, 32],
  exitPE: [25, 40, 50],
  prob: [25, 50, 25],

  driverOverrides: [
    {},
    {
      revPrem: [0.015, 0.015, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.01, 0.015, 0.02, 0.02],
    },
    {
      revPrem: [0.025, 0.02, 0.015, 0.015, 0.01],
      fcfUplift: [0.01, 0.015, 0.02, 0.025, 0.025],
    },
  ],

  debtSafety: {
    netDebt: -4727,
    ebitda: 2200,
    fy: 'Q3 2026',
    note: 'Net cash — $4.7B of cash and marketable securities at Sep 30 2026 and no borrowings in the release. Buybacks are drawing the balance down; no leverage concern.',
  },

  burry: {
    sbc: 449,
    gaapNi: 1500,
    buyback: 491,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 25,
    overstatementSource: 'estimated',
    note: 'OK boundary — Burry cited SHOP in his Cassandra Unchained piece, but the reputation was earned in 2021-2022 era when SBC peaked at $615M (FY23) and the company was GAAP loss-making. TIKR FY25 actuals show a transformed profile: SBC just $449M (3.8% of revenue — the lowest of any Burry-cited name and lower than many Pristine industrials in our coverage). Buybacks $491M LTM just initiated, already > SBC issuance. Diluted shares 1,274M (FY21) → 1,307M (LTM) = +2.6% over 5y (+0.5%/yr) — minimal net dilution. GAAP operating margin 17%, up from -8.5% in FY22. SHOP deserves to be reclassified out of the deeply-Tragic Burry-cited cohort (DDOG/ZS/AXON/CRWD) and into the reformed-compounder cohort with NOW and META.',
  },
});
