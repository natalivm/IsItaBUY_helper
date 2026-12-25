import { defineStock } from './defineStock';

export const NOW = defineStock({
  ticker: 'NOW',
  name: 'ServiceNow',
  sector: 'Enterprise SaaS / Workflow Platform',
  themeColor: '#62D84E',
  currentPrice: 80.26,
  fairPriceRange: '$148.31 avg',  // 40 analysts, MarketBeat, Dec 24 2026
  shares0: 1043,         // Q3 2026 diluted
  rev25: 13240,          // FY2025 total revenue ≈ $13.2B (approx.; was set to a $14.0B LTM figure); FY26 ≈ $16.2B at the Q4 guide
  fcfMargin25: 0.35,    // FY2026 FCF margin guide 36%
  taxRate: 0.20,
  cash: 6961,            // Sep 30 2026: $2.39B cash + $2.21B current + $2.35B LT securities (excl. $2.05B strategic stakes)
  debt: 7524,            // Sep 30 2026: $2.09B short-term + $5.44B long-term, raised to fund $9.2B of 2026 acquisitions
  beta: 0.82,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 3.95,         // FY2026E non-GAAP EPS — Yahoo consensus Dec 4 2026, 45 analysts (FY27E $4.79, +21%), matching TIKR's $3.95 of Oct 30. Was $4.07 before the Q3 miss. Prior $4.85 overstated the base (split-adjusted FY26 consensus is ~$4.07).
  rsRating: 97,          // IBD RS per user, 10/10/2026 (was 12) — rebounded ~+40% from the ~$95 AI-fear low
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',

  // Q3 2026 UPDATE (Oct 28, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Stock fell ~17-19% the next day. Subscription revenue $3.988B (+21%, +20.5% cc),
  // just above the $3.975-3.980B guide; total $4.106B (+20.5%). cRPO $13.65B (+20.5%),
  // RPO $29.7B (+22%). Non-GAAP op margin 32.5%, EPS $1.00 (vs $1.02
  // consensus, a miss). GAAP op margin 9.5%, down from 17%; GAAP EPS $0.27. SBC $633M, 15.5%
  // of revenue. FCF $822M (20%). No buyback in the quarter ($2.2B over 9M).
  // BALANCE SHEET: $9.2B of acquisitions in 9M took debt from $1.5B to $7.5B; net cash
  // is gone (~$0.6B net debt before strategic stakes).
  // GUIDE: FY26 subscription $15.78-15.79B (+22.5%), op margin 31.5%, FCF margin 36%.
  // Q4 subscription $4.245-4.255B, cRPO growth 18.5% (20.5% in Q3) — the bear point.
  // AI net new ACV target for the year raised to $1.7B (from $1B).
  // Model: baseEps 4.07 → 3.95 (post-print consensus); shares, cash and debt refreshed.
  // Growth path unchanged: 15% base is below consensus (+21% FY27, +23% FY28). Base exit
  // P/E 22× is a little ABOVE the ~20× the market pays, so it assumes a mild re-rating.
  // CALL (full transcript; it cuts off inside the last question): the CFO put the Q4 cRPO
  // slowdown on early renewals pulled into Q3, ~50 bps of backlog excluded from cRPO and a
  // ~25 bps on-prem headwind, and called cRPO an imperfect indicator. Deployment help in
  // large AI deals moves ~50 bps of Q4 subscription revenue into services, which she does
  // not expect to last. The CEO expects the "true acceleration" in 2027 and an AI target
  // above $1.7B; no 2027 number was given. AI net new ACV +65%.
  // From call summaries (not in the transcript we read): Armis adds ~125 bps to FY26
  // subscription growth and costs ~200 bps of FCF margin.
  // Bear point: analysts asked twice when AI bookings reach reported growth, and the answer
  // was a promise for 2027. UBS sees 2027 growth estimates as too high.
  // Post-print consensus: FY26E $3.95 (was $4.07), FY27E $4.79 (was $5.01), FY28E $5.89. Average
  // target ~$156 (TIKR, Nov 13); cuts since the print include Morgan Stanley $160, Wells Fargo $150,
  // UBS $140. The average below is MarketBeat, Dec 24; no post-print low / median / high was found.
  // Sources: NOW 8-K press release (sec.gov, Oct 28 2026); Benzinga transcript; Quartr,
  // Finviz, TIKR (Nov 3, Nov 13), Yahoo analysis page (Dec 4).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 22, 2026) — first data review since Q1
  // ─────────────────────────────────────────────────────────────────────────
  // Beat the top of guidance. Subscription revenue $3,877M (+24.5%, +23% cc);
  // total revenue $3,987M; cRPO $13.20B. ServiceNow AI crossed $1B ACV.
  // Beat helped by U.S. federal on-prem mix pulled from Q3 into Q2. FY26
  // subscription guide nudged up to $15.76-15.78B (+22.5%, +21% cc). Q3
  // subscription guide $3.975-3.980B (+20.5%, pull-forward headwind).
  // Street: Strong Buy (49), PT $72-248 (median $150); FY26E EPS $4.07 /
  // rev $16.22B, FY27E $5.01 / $19.26B. Stock ~$95 low → $140.86 (~35×
  // FY26E) as AI-disruption fears eased.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 148.31, numAnalysts: 40, asOf: 'Dec 24, 2026' },  // MarketBeat, 36 Buy / 2 Hold / 2 Sell. Before the latest report: $72-248, median $150

  revGrowth: [
    [0.21, 0.12, 0.11, 0.10, 0.09], // Bear: FY26 ~locked at guide; enterprise SaaS consolidation, growth halves after
    [0.215, 0.18, 0.15, 0.13, 0.12], // Base (+1%/yr revPrem): FY26 ≈ guide (+22.5%), then normalizes
    [0.225, 0.21, 0.18, 0.16, 0.14], // Bull: Now Assist / agentic AI accelerates platform expansion
  ],

  fcfMargin: [
    [0.32, 0.32, 0.33, 0.33, 0.33], // Bear: margins hold at current
    [0.34, 0.36, 0.37, 0.38, 0.39], // Base: gradual operating leverage from scale + GenAI efficiency
    [0.36, 0.39, 0.42, 0.44, 0.46], // Bull: GenAI-driven productivity + premium pricing
  ],

  exitMultiple: [22, 32, 42],

  desc: [
    'Enterprise SaaS consolidation pressures NOW pricing power as Microsoft Power Platform + Salesforce + SAP all bundle workflow/automation capabilities. Now Assist gets commoditized by hyperscaler-native GenAI — the live AI-disruption risk that has crushed the stock, again after Q3 2026. Growth halves to high-single-digits. ' +
      'GAAP operating margin expansion stalls. SBC stays elevated at ~14% of revenue. Buybacks continue but slow on cash-flow pressure. ' +
      'Multiple compresses to ~15×. EPS grows only ~6% from the $3.95 FY26E base. 5yr target {target} ({cagr} annualized).',
    'NOW continues executing as enterprise platform of choice for IT + employee + customer workflow. Now Assist drives meaningful ARPU expansion. Industry Cloud adds verticals — but AI commoditization caps the upside vs the pre-crash thesis. ' +
      'Revenue compounds mid-teens. Operating margins expand gradually. Q3 2026 subscription revenue grew 21%, but the company guided contracted backlog growth to slow in Q4, partly on early renewals, and borrowed to fund acquisitions. ' +
      'EPS compounds ~15% from $3.95 at a ~22× exit, slightly above the ~20× FY26E the stock trades on. 5yr target {target} ({cagr} annualized) — the return depends on the market regaining confidence in growth.',
    'Now Assist + Workforce + Industry Cloud + Customer Service combine into the dominant enterprise AI workflow platform; the May 2026 Analyst Day vision ($30–32B 2030 subscription, Rule of 60+) plays out. GenAI-native agents drive new pricing tiers. ' +
      'Operating leverage compounds; buyback program accelerates and share count shrinks. ' +
      'EPS compounds ~20% at a ~26× exit (tempered for AI risk vs the old 42× framing). 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Enterprise SaaS spending consolidates as Microsoft pushes Power Platform + Copilot integration with M365, and Salesforce Agentforce/Data Cloud expands into ITSM territory. NOW\'s premium pricing model gets attacked from above (MSFT bundles) and below (ServiceTitan-style verticals). ' +
      'Now Assist faces commoditization as every SaaS vendor adds GenAI features at minimal cost. Net retention drifts from 120% to 110%. ' +
      'Growth halves to high-single-digits and the market keeps NOW de-rated as a mature SaaS rather than a premium platform. ~30% probability — weighted above consensus because AI commoditization is unresolved.',
    'NOW remains the de-facto enterprise workflow platform. Now Assist drives 5-7% net incremental ARR per customer. Industry Cloud expansion to financial services, healthcare, public sector adds another growth vector. ' +
      'Operating margin expansion compounds. Buybacks have paused while the 2026 acquisitions are digested. ' +
      'Quality enterprise compounder — ~15% EPS CAGR at a ~22× exit gives {cagr} annualized from {spot}.',
    'AI workflow super-cycle for the enterprise — the May 2026 Analyst Day vision. NOW becomes the orchestration layer for Fortune 500 autonomous IT/employee/customer workflows. ' +
      'Now Assist evolves from co-pilot to agents that complete entire workflows autonomously, each commanding its own pricing tier. ' +
      'Operating leverage compounds; buybacks accelerate and share count shrinks. ' +
      'EPS compounds ~20% at a tempered ~26× exit — {target}, {cagr} annualized from {spot}.',
  ],

  termGrowth: [0.025, 0.035, 0.040],
  bbRate: [0.005, 0.010, 0.015],
  ebitdaProxy: [0.30, 0.38, 0.46],
  bullMaOptVal: false,

  epsCagr: [6, 15, 20],   // Q2 2026: base 12→15, bull 18→20 (FY27E EPS +23%)
  exitPE: [15, 22, 26],   // Was [13, 17, 18], set at the ~$95 AI-fear low (~20× P/E); market then paid ~35×. After the Q3 2026 sell-off it pays ~20×, so 22× is now a mild re-rating, not compression
  prob: [30, 45, 25],

  driverOverrides: [
    {},
    {
      revPrem: [0.01, 0.01, 0.005, 0.005, 0.005],
      fcfUplift: [0.005, 0.01, 0.015, 0.015, 0.02],
    },
    {
      revPrem: [0.015, 0.015, 0.01, 0.01, 0.01],
      fcfUplift: [0.01, 0.015, 0.02, 0.025, 0.025],
    },
  ],

  debtSafety: {
    netDebt: 563,          // Sep 30 2026: $7.52B debt − $6.96B cash & securities (excl. $2.05B strategic investments)
    ebitda: 5500,          // FY26E: non-GAAP op margin ~31.5% × $16.2B + D&A — approximate
    fy: 'FY26E',
    note: 'GREEN by Step 2 — about 0.1× EBITDA. Net cash was spent on $9.2B of 2026 acquisitions, part-funded with ~$6B of new debt.',
  },

  burry: {
    sbc: 1976,
    gaapNi: 1748,
    buyback: 4500,
    epsBasis: 'NON_GAAP',
    fy: "LTM Q1'26",
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: "Critical per Burry — explicitly cited in Cassandra Unchained list. But uniquely among Burry-cited names, NOW has a GENUINE and now-stronger buyback offset: LTM Q1'26 SBC ~$1,976M (Q1'26 $494M annualized, ~14.2% of revenue) vs LTM gross buybacks ~$4,500M (FY25 $2,610M + Q1'26 ~$2B ASR + Q4'25 $597M, less Q1'25) = ~2.3× coverage, up from FY25's 1.3×. Q3 2026 update: SBC jumped to $633M in the quarter (15.5% of revenue) with no repurchases, so the coverage below is weakening. Board added a fresh $5B authorization in Jan 2026. Diluted share count essentially flat: 1,015.84M (FY21) → 1,044.95M (LTM) = +2.9% over 5 years (~+0.6%/yr) vs +24-34% for PLTR/AXON. GAAP NI ~$1,748M LTM (GAAP suppressed by SBC; non-GAAP economics far higher). The 35% estimate already credits the buyback offset; with coverage now ~2.3× and dilution still ~nil, an OK-tier (sub-30%) read is defensible — revisit if the $5B authorization is exercised as expected. NOW deserves to be ranked separately from the broken-SBC-cohort cybersecurity names.",
  },
});
