import { defineStock } from './defineStock';

export const FTNT = defineStock({
  ticker: 'FTNT',
  name: 'Fortinet',
  sector: 'Cybersecurity',
  themeColor: '#06b6d4',
  currentPrice: 202.14,
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$161.44 avg',  // 38 analysts, MarketBeat, Dec 24 2026
  shares0: 743,        // Q3 2026 diluted 742.6M
  rev25: 6800,         // FY2025; FY26 guide $8.125-8.215B (+20%), FY27E consensus $9.04B (+11%)
  fcfMargin25: 0.34,
  taxRate: 0.18,
  cash: 5318,          // Sep 30 2026: $3.75B cash + $1.05B ST + $0.52B LT investments
  debt: 497,           // Sep 30 2026 ($500M of senior notes repaid in 2026)
  beta: 0.96,
  costDebt: 0.048,
  rsRating: 98,  // estimated by rs_rating.py, 2026-12-24 (IBD 99 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Oct 28, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2.078B (+20%): product $765M (+37%), service $1.313B (+13%). Billings
  // $2.336B (+29%). Non-GAAP op margin 38.2% (36.9% y/y); non-GAAP EPS $0.91 (from
  // $0.74), above the $0.83-0.87 guide. GAAP EPS $0.86. FCF $865M (42%); 9M FCF
  // $2.85B (48% of revenue). 9M buybacks $973M; authorization +$1.2B, $2B left.
  // FY26 GUIDE RAISED: revenue $8.125-8.215B (+20%), billings $9.57-9.72B, EPS
  // $3.54-3.58 (from $3.41-3.47). Q4: revenue $2.155-2.245B, billings $2.775-2.925B,
  // EPS $0.93-0.95. Bear point: product growth slowed from +52% to +37% and the
  // service line, 63% of revenue, still grows in the low teens.
  // Model: FY26 growth moved to the new guide; FY26 FCF margin raised to ~42% (9M is
  // already 48%), later years unchanged; shares, cash and debt refreshed.
  // CALL (full transcript): price increases supplied ~10 points of the 29% billings growth.
  // The CEO tied the Q3 slowdown partly to a first-half benefit from inventory on hand that
  // has now faded, plus longer component lead times; he sees no weakening in early Q4.
  // Service billings +26%; the CFO calls Q1 2026 the trough for service revenue growth and
  // expects 2027 billings and revenue to outgrow the market, but gave no formal 2027 guide.
  // Bear point: large enterprise deals are activating services late and attaching fewer of
  // them, product gross margin is falling as costs rise, and a third of billings growth is
  // price, which laps. The average target below is post-print (Dec 24).
  // Sources: FTNT 8-K press release (sec.gov, Oct 28 2026); Motley Fool transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 29, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Beat on every line. Revenue $2.05B (+26%) vs ~$1.89B; product revenue
  // +52% (firewall refresh + AI infrastructure); billings $2.37B (+33%); OT
  // billings +55%. Non-GAAP op margin 38%; non-GAAP EPS $0.90 vs ~$0.75. Q2
  // FCF $966M. FY26 GUIDE RAISED: billings $9.35-9.55B, revenue $8.02-8.18B,
  // non-GAAP EPS $3.41-3.47. Q3: revenue $2.01-2.10B, EPS $0.83-0.87.
  // Stock ~$153 pre-print → ~$162 (Jul 31) → $194.75. Street: Hold (44), PT
  // $104-220 (median $165) — stock is ABOVE the median; FY26E EPS $3.45 /
  // rev $8.12B, FY27E $3.78 / $9.04B (growth slows as refresh laps). ~56×
  // FY26E. (No split — the old $80-135 PTs were simply stale.)
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Hold', targetAvg: 161.44, numAnalysts: 38, asOf: 'Dec 24, 2026' },  // MarketBeat, 10 Buy / 22 Hold / 6 Sell. Before the latest report: $104-220, median $165
  revGrowth: [
    [0.195, 0.05, 0.05, 0.04, 0.04],  // Bear: FY26 at the guide low end; refresh cycle ends abruptly, SASE share losses
    [0.20, 0.11, 0.10, 0.09, 0.08],   // Base: FY26 ≈ $8.17B guide, FY27 ≈ consensus $9.0B (+11%)
    [0.21, 0.15, 0.14, 0.13, 0.12],   // Bull: SASE + OT + AI-security convergence
  ],
  fcfMargin: [
    [0.40, 0.27625, 0.27625, 0.27625, 0.27625], // Year 1 = FY26: 9M actual FCF margin 48%
    [0.42, 0.325, 0.325, 0.325, 0.325],
    [0.44, 0.37375, 0.37375, 0.37375, 0.37375],
  ],
  exitMultiple: [15, 28, 35],
  bullMaOptVal: 80 * 743.6 * 0.07,
  ebitdaProxy: [0.18, 0.26, 0.38],

  desc: [
    'SASE adoption stalls as cloud-native competitors (Zscaler, Palo Alto) win enterprise consolidation deals. The firewall refresh that lifted product revenue 37% in Q3 2026 ends abruptly and revenue growth decelerates to mid-single digits. ' +
      'FCF margins compress to ~28% as R&D spend fails to translate into share gains. Multiple compresses to 15x as market treats Fortinet as a legacy security vendor once the refresh cycle laps. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 extended the run (revenue +20%, billings +29% with roughly a third of that from price increases, full-year guide raised). The firewall refresh drives near-term demand while SASE convergence sustains high-single to low-double-digit growth. ASIC cost/performance advantage defends share but doesn\'t expand it meaningfully. ' +
      'FCF margins settle at ~32.5% after an unusually strong 2026 on proprietary silicon leverage. Multiple compresses from ~56× FY26E P/E through earnings growth; net-cash balance sheet funds steady buybacks. 5yr target {target} ({cagr} annualized).',
    'SASE inflection — ASIC-driven performance edge wins enterprise platform consolidation over cloud-native peers. Revenue sustains low-teens growth as firewall + SASE converge into a single budget line. ' +
      'FCF margins expand to ~37% on operating leverage and software attach. Net cash funds aggressive buybacks. Market holds ~35x EBITDA as a cybersecurity compounder with structural margin advantage. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: -4821,        // Sep 30 2026: $0.50B notes − $5.32B cash & investments
    ebitda: 3100,          // FY26E: non-GAAP op margin ~37% × ~$8.17B + D&A — approximate
    fy: 'FY26E',
    note: 'GREEN by Step 1 — net cash. Fortinet\'s balance sheet is a non-issue.',
  },

  burry: {
    sbc: 286,
    gaapNi: 1955,
    buyback: 3223,
    epsBasis: 'GAAP',
    fy: 'FY25 LTM',
    overstatementPct: 20,
    overstatementSource: 'estimated',
    note: 'Ok — FTNT is actually one of the cleanest profiles in our entire coverage, despite being in the cybersec sector that\'s otherwise dominated by Tragic-tier names (CRWD/ZS/DDOG/AXON). TIKR LTM actuals: SBC just $286M (**4.0% of revenue** — lowest among all verified cybersec, only AMZN/MELI/SHOP are lower), buybacks **$3,222M = 11.3× SBC** (similar to FICO 12× and NFLX 25×). Diluted shares 835M (FY21) → 756M (LTM) = **−9.5% over 5 years** (comparable to META −10.2%). SBC = 12% of FCF. GAAP genuinely profitable: 27.5% net margin, 31% operating margin, $1.95B GAAP NI. Adjusted FCF after SBC: $2.15B = 30.2% margin (still elite). FTNT belongs in the reformed-compounder cohort with META/FICO/SHOP/APP/AMAT — not the broken-SaaS cohort with the rest of cybersec.',
  },
});
