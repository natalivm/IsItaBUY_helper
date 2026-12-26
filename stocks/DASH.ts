import { defineStock } from './defineStock';

export const DASH = defineStock({
  ticker: 'DASH',
  name: 'DoorDash, Inc.',
  sector: 'Internet / Consumer Logistics',
  themeColor: '#ff3008',
  currentPrice: 177.34,
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$185 - $340',  // stockanalysis.com analyst target range, Dec 9 2026
  shares0: 440,        // Q3 2026 diluted weighted average (8-K; was 430M)
  rev25: 13700,        // FY2025; FY26E consensus $17.9B (+31%, incl. Deliveroo), FY27E $21.5B (+21%, Oct 2026)
  fcfMargin25: 0.131,
  taxRate: 0.18,
  cash: 5980,          // Sep 30 2026 cash + short-term investments (8-K); a further $0.8B long-term is excluded
  debt: 2730,          // Sep 30 2026 convertible notes (8-K). Before any Instacart financing
  beta: 1.60,
  costDebt: 0.048,
  rsRating: 75,  // estimated by rs_rating.py, 2026-12-24 (IBD 52 on 2026-10-10)
  rsTrend: 'rising',
  ratingOverride: 'BUY',  // Caps at BUY (kept at Q2 2026): the model reads BUY (~11% base CAGR) without it, but a price dip would push it over the soft STRONG BUY line. SBC (~$1.2B) still exceeds the FY25 GAAP NI in the Burry block. The other original reason (Q2 GAAP profit -30% y/y) lapsed with Q3's +91%.
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // A record quarter plus the biggest deal in its history. Orders 993M (+28%;
  // +17% ex-Deliveroo), Marketplace GOV $33.9B (+36%; +23% ex-Deliveroo),
  // revenue $4.62B (+34%; +23%), net revenue margin 13.6% (13.8%). Adj.
  // EBITDA $1.06B (+41%, 3.1% of GOV, top of the $950M-1.1B guide). GAAP NI
  // $466M (+91%), diluted EPS $1.06. FCF $787M, TTM $2.2B. Agreed to buy
  // INSTACART at $65/share (~$17B equity, at least 75% cash, bridge loan
  // committed); close expected end-2027 to H1 2028, subject to HSR; $500M+
  // net synergies by year three, year-one synergies all reinvested. Q4 GUIDE:
  // GOV $35.4-36.4B, adj. EBITDA $900M-1.1B (flat to down QoQ at the
  // midpoint). FY26 SBC ~$1.2B; merchant-payment timing cuts 2026 FCF by
  // $700-800M. CALL (full transcript): new verticals near gross-profit
  // breakeven and expected positive by year-end; single tech stack due H1
  // 2027; investing in autonomy on land and by drone. BEAR POINT: analysts
  // pressed on antitrust, integration and whether grocers see it as
  // consolidation. Street (Dec 9): Strong Buy (42), PT $185-340 (median
  // $250); FY26E rev $17.9B, EPS $5.88. MODEL: growth and margin paths
  // unchanged (FY26 still ~+30%); cash, debt and diluted shares refreshed.
  // Instacart is not in the model. Sources: 8-K press release, webull/Motley
  // Fool transcript, stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 5, 2026) — first data review since Q1
  // ─────────────────────────────────────────────────────────────────────────
  // Orders 970M (+27%); Marketplace GOV $33.1B (+36%, incl. Deliveroo).
  // Adj. EBITDA $914M (+40%; 2.8% of GOV) vs $770-870M guide — better unit
  // economics + Deliveroo contribution. GAAP NI to common $200M (-30% y/y).
  // Q3 GUIDE: GOV $33.0-34.0B, adj. EBITDA $950M-1.1B. Q4 take rate to dip
  // on higher Dasher costs. FY26 SBC $1.2-1.3B, D&A $1.1-1.2B. Street: Buy
  // (45), PT $172-350 (median $260); FY26E EPS $5.87 / rev $17.8B, FY27E
  // $8.25 / $21.5B.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Strong Buy', targetLow: 185, targetMedian: 250, targetHigh: 340, numAnalysts: 42 },  // stockanalysis.com, Dec 9 2026
  revGrowth: [
    [0.27, 0.12, 0.12, 0.11, 0.10],   // Bear: FY26 ~locked (incl. Deliveroo); competition + consumer slowdown after
    [0.30, 0.21, 0.18, 0.16, 0.14],   // Base: FY26/FY27 ≈ consensus $17.9B / $21.5B, then decelerating
    [0.31, 0.23, 0.22, 0.21, 0.19],   // Bull (+1%/yr revPrem): ads + new verticals + international scale
  ],
  fcfMargin: [
    [0.045, 0.055, 0.065, 0.075, 0.087],
    [0.055, 0.075, 0.095, 0.110, 0.125],
    [0.065, 0.085, 0.105, 0.125, 0.145],
  ],
  exitMultiple: [18, 25, 30],
  desc: [
    'Revenue growth slows to ~11-12% after the Deliveroo step-up, margin stalls ~12% EBIT, and Instacart brings integration cost or a long antitrust fight. The multiple compresses. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 orders grew 28% and adj. EBITDA 41%. Consensus path: revenue +30% in 2026 (incl. Deliveroo) and ~21% in 2027, then mid-teens; margin ramps toward ~20% EBIT by 2030. The pending Instacart deal is not included. 5yr target {target} ({cagr} annualized).',
    'All three levers fire: new-vertical margins ≥8%, ads ≥6% of revenue, tech-stack savings. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.025, 0.035, 0.04],
  waccAdj: [0.015, 0, -0.01],
  bbRate: [0.005, 0.015, 0.01],
  ebitdaProxy: [0.15, 0.20, 0.25],
  bullMaOptVal: 180 * 430 * 0.05,

  driverOverrides: [
    {},
    {},
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.01, 0.01, 0.01],
    },
  ],

  debtSafety: {
    netDebt: -3250,
    ebitda: 2100,
    fy: 'Q3 2026',
    note: 'Net cash — $6.0B cash and short-term investments vs $2.7B of convertible notes at Sep 30 2026. This changes if Instacart closes (expected end-2027 to H1 2028): ~$17B, at least 75% in cash and largely debt-funded.',
  },

  burry: {
    sbc: 1200,          // FY26 SBC guide ~$1.2B (Q3 2026)
    gaapNi: 925,
    buyback: 400,
    epsBasis: 'GAAP',
    fy: 'FY25 / Q1 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC ~$1.2B (2026 guidance) exceeds FY25-era GAAP NI of ~$925M (~130% naive ratio) — reported earnings are effectively zero once stock compensation is treated as a real cash cost. MTM amplifier modest (~1.5×) but the ratio caps at 100%. Buybacks ($400M) are only ~0.33× SBC — insufficient offset. Tragic tier: a Burry-framework investor sees no real earnings here.',
  },
});
