import { defineStock } from './defineStock';

export const INTU = defineStock({
  ticker: 'INTU',
  name: 'Intuit Inc.',
  sector: 'Software / SMB Finance & Tax',
  themeColor: '#0077c5',
  currentPrice: 284.41,
  fairPriceRange: '$384.29 avg',  // MarketBeat consensus, Dec 15 2026 (headline figure), after the latest report
  shares0: 268,        // Q1 FY27 diluted 268M (281M a year earlier)
  rev25: 21400,        // FY26A (Jul 2026) $21.4B (+14%) — base year; revGrowth[0] = FY27 (guide cut Nov 2026 to $23.08-23.37B, +8-9%; still includes Mailchimp)
  fcfMargin25: 0.40,   // FY26 OCF $8.84B − capex $0.22B ≈ $8.6B FCF
  taxRate: 0.22,
  cash: 5300,          // Oct 31 2026: cash + investments, before ~$3.31B cash due from the Mailchimp sale
  debt: 6922,          // Oct 31 2026: $0.50B ST + $6.42B LT
  beta: 1.20,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 20.24,      // FY27E GAAP EPS = guide midpoint $20.12-20.36 (+22-24%; Aug 25 2026, REITERATED Nov 19 2026, excludes the Mailchimp sale). FY27 non-GAAP guide $22.88-23.12 now INCLUDES SBC (~$2.0B). FY26A GAAP $16.46. Prior $15.59 was the FY26 GAAP guide.
  rsRating: 58,         // IBD RS per user, 10/10/2026 (was 3)
  rsTrend: 'rising',
  aiImpact: 'DISRUPTION_RISK',
  ratingOverride: 'BUY',  // Q4 FY26 review: at ~15× FY27 GAAP EPS guidance (+22-24%) the stock prices heavy AI disruption, RS has recovered (3→58, rising) and the bear case now models real disruption (1% EPS CAGR at 11×). The base case lands right at the 16% STRONG BUY line, so pin BUY — disruption risk to TurboTax argues against STRONG BUY.
  updatedOn: '12/25',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',

  // Q1 FY27 UPDATE (Nov 19, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Beat, then a second straight cut to the top line. Revenue $4.354B (+12%, vs
  // $4.30B consensus); non-GAAP EPS $2.91 (now after SBC; vs $2.47); GAAP EPS
  // $2.59 (+63%), helped by ~$0.44 of investment gains. GBS $3.1B (+15%): Online
  // Ecosystem +20%, QuickBooks Online Accounting +19%. Consumer $958M (+7%):
  // Credit Karma $708M (+9%), TurboTax $199M (+1%). Mailchimp $313M (-1%).
  // FY27 GUIDE: revenue CUT to $23.08-23.37B (+8-9%, from +9-10%) — all of it
  // Credit Karma, now +3-7% (was +11-13%). TurboTax +2-3% and GBS +13-14% held;
  // GAAP EPS $20.12-20.36 and non-GAAP $22.88-23.12 REITERATED. Q2: revenue only
  // +6-7%, GAAP EPS $2.55-2.60. MAILCHIMP sold to Bending Spoons for ~$3.68B
  // ($3.31B cash), closing early 2027; cash goes to buybacks. Not in guidance.
  // Bear point: management ties the Credit Karma miss to higher rates AND
  // consumers moving product discovery to AI/LLM tools — the disruption case
  // showing up in a second consumer business. Q1 buyback $1.5B, $6.4B left.
  // CALL (full transcript): the CEO called the rate-driven part of Credit Karma's slowdown cyclical
  // and the AI-discovery part structural, arriving faster than expected. The CFO kept the 3-year
  // consumer growth target of 4-8% and said ALL Mailchimp proceeds go to buybacks in FY27. ~$30M of
  // TurboTax revenue shifts from Q2 to Q3, so the guide needs a stronger second half, which analysts
  // pressed. 83% QuickBooks retention, with most of the churn from businesses closing.
  // Model: FY27 revenue growth 9.5%→8.5%, share count and balance sheet
  // refreshed. baseEps, epsCagr and exitPE HELD: the EPS guide did not move.
  // Sources: Intuit 8-K (Nov 19 2026); TradingKey call transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q4 FY26 UPDATE (Aug 25, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // FY26: revenue $21.4B (+14%): QuickBooks/GBS $12.9B (+16%), Consumer $8.6B
  // (+11%) — TurboTax $5.3B (+7%), Credit Karma $2.6B (+20%), ProTax $647M.
  // GAAP EPS $16.46 (+20%), non-GAAP $24.27. GAAP op margin 27.4%. OCF $8.8B.
  // Buybacks $5.5B (+96%), $7.9B authorization left; dividend +15% to $1.38/
  // qtr. Cash $7.2B vs debt $7.7B. Q4 beat (rev $4.35B vs $4.27B; EPS $4.03
  // vs $3.58). FY27 GUIDE (soft top line): revenue +9-10% — GBS +13-14%,
  // TurboTax only +2-3%, Credit Karma +11-13%, Mailchimp ~flat (new segment);
  // GAAP op income +26-27%; GAAP EPS $20.12-20.36 (+22-24%); non-GAAP
  // $22.88-23.12 now including ~$2.0B SBC. Q1 revenue $4.29-4.31B (below
  // ~$4.36B consensus). Stock dipped ~4%, then ~$339 (Sep 14) → $269 (Sep
  // 29) → $302.75. Street then (Oct): Buy (34), PT $290-732 (median $400); FY27E rev
  // $23.4B, FY28E $25.6B. Net: AI-disruption fears (TurboTax +2-3%) have
  // de-rated a still-compounding franchise to ~15× GAAP earnings.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 290, targetMedian: 400, targetHigh: 732, numAnalysts: 34 },  // stockanalysis.com, Oct 7 2026, before the latest report. After it: average $384.29 (MarketBeat, Dec 15); rating not seen

  revGrowth: [
    [0.07, 0.02, 0.00, 0.00, 0.01],   // Bear: AI disruption — TurboTax shrinks, QuickBooks pricing erodes
    [0.085, 0.09, 0.08, 0.08, 0.07],  // Base: FY27 cut guide mid (+8.5%), FY28 ≈ consensus $25.6B
    [0.09, 0.12, 0.12, 0.11, 0.10],   // Bull: FY27 at the top of the cut guide, then agentic AI expands SMB wallet share
  ],
  fcfMargin: [
    [0.27, 0.27, 0.27, 0.27, 0.27],
    [0.30, 0.31, 0.32, 0.33, 0.33],
    [0.32, 0.34, 0.35, 0.36, 0.37],
  ],
  exitMultiple: [14, 19, 26],

  desc: [
    'Credit Karma\'s guide was cut from low-double-digit to low-to-mid single-digit growth as shoppers move to AI tools, and the pressure spreads. AI-native tax filing tools (ChatGPT-era + free competitors) erode TurboTax pricing power; Block / Xero / Wave chip away at QuickBooks SMB share. Revenue growth fades to almost nothing by FY28 as Agentic AI fails to monetize. ' +
      'EPS barely grows (~1%/yr from the $20.24 FY27E GAAP base) as AI disruption bites; the multiple compresses to 11×. 5yr target {target} ({cagr} annualized).',
    'FY27 EPS guide holds (GAAP ~$20.24, +22-24%) even though Q1 cut revenue growth to 8-9% on Credit Karma; QuickBooks keeps compounding (online ecosystem +20%) while TurboTax stagnates. ' +
      'EPS compounds ~12% from there (well below the FY27 guide, discounting disruption) with heavy buybacks; the multiple settles at ~18×. 5yr target {target} ({cagr} annualized).',
    'Intuit Assist + Agentic AI become the SMB system of record across finance, tax, payments and consumer credit (Credit Karma), with the Mailchimp sale proceeds retiring stock. Cross-sell drives ARPU expansion. ' +
      'EPS compounds ~20% on margin expansion. Multiple re-rates to 26× as the platform thesis validates. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Generative AI commoditizes tax filing and SMB bookkeeping. TurboTax pricing power erodes as AI-first alternatives offer free or near-free filing. ' +
      'QuickBooks SMB moat depends on ecosystem stickiness; AI-native challengers (Pilot, Block, etc.) chip away at the lower end of the market. ' +
      'Mailchimp is being sold for far less than Intuit paid, and Credit Karma growth has slowed sharply as rates rise and product discovery moves to AI tools. ' +
      'High SBC (~$2B/yr = 32% Burry overstatement) inflates non-GAAP optics; real owner economics are weaker than headlines suggest.',
    'Intuit delivered FY26 (revenue +14%, GAAP EPS +20%) and still guides FY27 GAAP EPS +22-24% after a solid Q1. Agentic AI tools defend the moat without dramatic ARPU expansion — they shift from optional to expected. ' +
      'TurboTax retains free-edition share via brand and integration with QuickBooks ecosystem. Credit Karma is the soft spot: its FY27 growth guide was cut to 3-7%. ' +
      'Capital returns accelerate ($5.5B FY26 buyback, $1.5B more in Q1, Mailchimp cash to follow) while revenue growth decelerates to ~8-9%. At a low multiple of guided GAAP earnings, the market already prices substantial disruption. Verdict: BUY — quality franchise at a discounted multiple, sized for the AI risk.',
    'Agentic AI proves transformative — Intuit Assist becomes the autonomous SMB CFO + consumer tax pro, dramatically lowering customer acquisition cost and expanding wallet share. ' +
      'QuickBooks evolves from accounting software to integrated SMB OS (finance + payroll + payments + benefits). ' +
      'TurboTax adds proactive year-round tax optimization, Credit Karma evolves into AI financial advisor for the mass market. ' +
      'Margins expand to 37% on platform leverage. Market re-rates from "mature software" to "AI-native financial platform" at a 26× premium multiple.',
  ],

  termGrowth: [0.020, 0.030, 0.035],
  bbRate: [0.010, 0.018, 0.025],
  ebitdaProxy: [0.32, 0.38, 0.43],
  bullMaOptVal: false,

  epsCagr: [1, 12, 20],   // Q4 FY26: bear 8→1 (real AI disruption), base 14→12 (below the +22-24% FY27 guide), bull 22→20
  exitPE: [11, 18, 26],   // Was [18, 24, 32]: the old bear (8% at 18x) still returned ~12%/yr; base now ≈ today's ~15-18x, no re-rating assumed
  prob: [25, 50, 25],

  debtSafety: {
    netDebt: 1622,         // Oct 31 2026: $6.92B debt − $5.30B cash & investments
    ebitda: 9500,          // FY26: non-GAAP op income $8.9B + D&A — approximate
    fy: 'FY26',
    note: 'GREEN — ~0.2× EBITDA after $1.5B of Q1 FY27 buybacks; about $3.3B of cash is due from the Mailchimp sale in early 2027, earmarked for buybacks.',
  },

  burry: {
    sbc: 1968,
    gaapNi: 4340,
    buyback: 3754,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 32,
    overstatementSource: 'burry-published',
    note: 'Critical per Burry — 32% overstatement. FY25 calendar actuals (TIKR): SBC $1,968M (10.1% of revenue — very heavy), buybacks $3,754M = 2.1× SBC. Despite buybacks consistently exceeding SBC, diluted share count grew 273M → 282M over 5 years (+3.3%) because gross issuance roughly equals gross retirements. Our 4y-MTM formula breaks down here because the stock is flat-to-down over 4 years ($430 → $396, multiplier 0.92×), producing a perverse negative haircut. Burry\'s 32% reflects the absolute SBC burden ($2B/yr is real money) rather than MTM amplification. Trust the published value; do not apply our calculator to flat-stock + high-SBC names like INTU.',
  },
});
