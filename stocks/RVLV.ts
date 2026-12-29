import { defineStock } from './defineStock';

export const RVLV = defineStock({
  ticker: 'RVLV',
  name: 'Revolve Group, Inc.',
  sector: 'Consumer Discretionary · Fashion E-Commerce',
  themeColor: '#c2185b',
  currentPrice: 18.69,
  fairPriceRange: '$22 - $37',  // stockanalysis.com analyst target range (Nov 5 2026)
  shares0: 71.1,       // 71.1M Class A + B outstanding (8-K, Q3 2026)
  rev25: 1230,         // FY2025A; revGrowth[0] = FY26 (consensus $1.41B, +15%), FY27E $1.54B (+9%)
  fcfMargin25: 0.037,
  taxRate: 0.25,
  cash: 284.6,         // Sep 30 2026 (8-K)
  debt: 30.9,          // leases; no funded debt
  beta: 1.60,
  modelType: 'EPS_PE',
  baseEps: 0.70,       // FY26E underlying EPS: consensus $0.76 (stockanalysis, Nov 2026) less ~$0.06 one-time IEEPA tariff refund (Q2). FY27E $1.03. Prior: $0.85 ($0.91 consensus, FY27E $1.14).
  rsRating: 58,  // estimated by rs_rating.py, 2026-12-28 (IBD 70 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',


  updatedOn: '12/29',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  // Q3 2026 UPDATE (Nov 3, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Sales accelerated, profit fell. Net sales $356.0M (+20%; REVOLVE and FWRD
  // both +20%, international +22%), active customers +18%, AOV $292 (-5%, on
  // lower-priced GrowGood orders). Gross margin 53.9% (-75bps) on more
  // markdowns and inventory valuation charges; inventory +23%. EPS $0.20 vs
  // $0.29 (the prior year had a $4.5M insurance recovery), adj. EBITDA $23.5M
  // (-7%, 6.6% margin). FCF was -$27.0M; $7.0M over 9M vs $59.0M. Cash
  // $284.6M, debt free. GUIDE: Q4 gross margin 52.3-52.8%, marketing 16.9% of
  // sales; FY26 gross margin 53.9-54.0%, G&A raised to $178M (from
  // $170-172M), selling and distribution to 17.5% on fuel. CALL (full
  // transcript): October sales up mid-teens, but Q4 will be slower against
  // much harder comparisons; adj. EBITDA margin expansion to resume in 2027,
  // with marketing back to ~15-16% of sales. BEAR POINT: 20% growth is being
  // bought with lower margin, more inventory and more overhead. Street (page
  // checked Dec 17): Buy (15), PT $22-37 (median $26); FY26E rev $1.41B, EPS
  // $0.76 (was $0.91); FY27E $1.54B / $1.03. MODEL: baseEps $0.85 to $0.70
  // ($0.76 less the ~$0.06 Q2 tariff refund); base epsCagr 14 to 16 so that
  // growth after FY27E stays at ~9%, as before; FY26 sales growth raised and
  // FCF margin cut to match nine months. Sources: 8-K press release, webull
  // transcript, stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 4, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales $347.4M (+12%), GM 56.6% (+254bp, of which ~162bp one-time
  // IEEPA tariff refunds), diluted EPS $0.26 (vs $0.14; refunds +$0.06),
  // adj. EBITDA $26.8M (+17%, 7.7%). July sales +~18%. FY26 GM guide held at
  // 53.5-54.0% (no further refunds assumed); marketing raised to 15.8-16.0%
  // of sales, G&A to $170-172M. Street: Buy (15), PT $24-37 (median $30);
  // FY26E rev $1.39B / EPS $0.91, FY27E $1.51B / $1.14. Stock $21.69 (~25×
  // underlying FY26E, ~19× FY27E); net cash ~$4/share.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [5, 16, 22],   // Base 14→16 at Q3 2026: FY27E $1.03 is +47% on the lower $0.70 base, then ~9%/yr — the same later-year growth the old 14% implied
  exitPE: [13, 18, 22],
  prob: [20, 50, 30],

  revGrowth: [
    [0.14, 0.05, 0.05, 0.04, 0.04], // Bear: FY26 ~locked by 9M (11→14% at Q3), then tariffs/macro bite and trend misses
    [0.15, 0.10, 0.10, 0.09, 0.09], // Base: FY26 ≈ $1.41B (13→15% at Q3), FY27 ≈ consensus, then high-single digits
    [0.16, 0.15, 0.14, 0.13, 0.12], // Bull: all levers fire — owned brands, FWRD, China, physical
  ],

  fcfMargin: [
    [0.005, 0.030, 0.028, 0.025, 0.022], // Bear: marketing spend doesn't pay off, margins erode
    [0.015, 0.058, 0.068, 0.076, 0.082], // Base: FY26 cut (9M FCF $7M, inventory build); margin recovery continues toward 7-8%
    [0.020, 0.078, 0.092, 0.102, 0.112], // Bull: owned brand mix + AI efficiency → 10%+ FCF
  ],

  exitMultiple: [8, 12, 16],

  desc: [
    'Marketing investment fails to drive incremental demand; trend misses amplify inventory markdowns and tariffs return as a gross-margin headwind. ' +
      'EPS compounds only ~5% from the underlying FY26E $0.70 base and the P/E compresses to 13x as growth disappoints. 5yr target {target} ({cagr} annualized).',
    'Growth of ~15% in 2026 (Q3 +20%) moderates to around 10% but sustains. Profit fell in Q3 on markdowns, freight and overhead; margins recover from 2027 as marketing eases. Owned-brand penetration rises; FWRD keeps growing in luxury. ' +
      'EPS compounds ~16% from $0.70 (front-loaded by the FY27 rebound) and the P/E settles at 18x. 5yr target {target} ({cagr} annualized).',
    'Owned brands hit 30%+ penetration, FWRD becomes the dominant luxury multi-brand platform post-Farfetch, and international plus physical retail scale. ' +
      'EPS compounds ~22% and the market re-rates to 22x. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Marketing spend doesn\'t convert and Gen Z shifts further to TikTok Shop, Shein and resale. Markdowns and freight keep eating gross margin. ' +
      'Q3 2026 already showed the pattern: sales up 20%, adjusted EBITDA down 7%, inventory up 23%.',
    'Sales growth reached 20% in Q3 2026 with October up in the mid-teens, though comparisons harden from November. Net cash of ~$3.6 per share gives downside protection and buyback optionality. ' +
      'The question is operating leverage: EPS is falling this year on higher G&A, freight and markdowns, and management expects margins to expand again in 2027.',
    'AI-powered personalization and agentic shopping become a conversion moat, owned-brand launches resonate, physical retail scales and FWRD captures luxury share left by Farfetch — all at once.',
  ],

  analystConsensus: { rating: 'Buy', targetLow: 22, targetMedian: 26, targetHigh: 37, numAnalysts: 15 },  // stockanalysis.com (Nov 5 2026)

  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0, 0.005, 0.01],
  ebitdaProxy: [0.07, 0.11, 0.15],
  bullMaOptVal: false,

  debtSafety: {
    netDebt: -254,         // Sep 30 2026 cash $284.6M − ~$30.9M lease debt (leases as of Jun 2026)
    ebitda: 87,            // TTM EBITDA
    fy: 'Q3 2026',
    note: 'Net cash ~$254M (~$3.6/share), no funded debt. Step 1 GREEN.',
  },
});
