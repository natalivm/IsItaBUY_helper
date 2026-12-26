import { defineStock } from './defineStock';

export const AZO = defineStock({
  ticker: 'AZO',
  name: 'AutoZone',
  sector: 'Specialty Retail',
  themeColor: '#e74c3c',
  updatedOn: '12/25',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 3055.06,
  fairPriceRange: '$3,000 - $4,450',  // stockanalysis.com analyst target range, Nov 3 2026
  shares0: 16.4,       // Q1 FY27 diluted weighted average (15.93M outstanding at quarter end)
  rev25: 20340,        // FY26A (Aug 2026) $20.3B (+7.4%) — base year; revGrowth[0] = FY27 (consensus $21.84B, FY28E $23.40B)
  fcfMargin25: 0.10,
  taxRate: 0.23,
  cash: 293,           // Nov 2026 quarter end (8-K)
  debt: 9283,          // Nov 2026 quarter end (8-K)
  beta: 0.80,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 170.13,     // FY27E (Aug 2027) EPS — stockanalysis consensus (Nov 3 2026, range $164.05-182.14; was $170.78 on Oct 9). Pre-dates the Dec 8 print; post-print Zacks $161.94, MarketBeat $167.66. FY28E was $192.37. FY26A $152.55 (Q4 $56.05, helped ~145bps of GM by tariff refunds + 105bps LIFO). Prior $144.9 was an FY26 estimate.
  rsRating: 80,  // estimated by rs_rating.py, 2026-12-24 (IBD 44 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  // Q1 FY27 UPDATE (Dec 8, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // A beat, mostly LIFO. Net sales $4.96B (+7.2%; $4.94B consensus), EPS
  // $37.51 (+21%; $35.11 consensus) but only +8.8% excluding LIFO (a $22M
  // charge vs $98M a year ago). EBIT $899M (+14.7%, +4.4% ex-LIFO). Same-
  // store sales +3.7% cc: domestic +3.5%, international +5.1% cc. Gross
  // margin 52.7% (+170bps, 167 of it LIFO); opex 34.6% of sales vs 34.0% on
  // store growth. 50 net new stores (8,081). Buybacks $877M at ~$3,136; debt
  // $9.28B, leverage 2.5x. CALL (full transcript): DIY comps +2.5% with
  // traffic down ~3% (was ~-5%), commercial +8.4%; ticket growth should fade
  // as inflation laps; ~400 openings in FY27 and ~440 in FY28; capex ~$1.65B;
  // LIFO ~$72M for the year vs $192M; Q2 peso headwind ~$0.80 a share.
  // Management stopped giving detailed annual guidance. BEAR POINT: opex
  // keeps outgrowing sales until openings peak in 2028, and gross margin
  // loses ~20bps a quarter to commercial mix. Street: FY27E EPS $170.13 (S&P,
  // Nov 3, pre-print); post-print Zacks cut FY27 to $161.94 and MarketBeat
  // shows $167.66. PT $3,000-4,450 (median $3,648, Nov 3); Raymond James and
  // Stifel trimmed since. MODEL: baseEps $170.78 to $170.13; growth and
  // multiples unchanged; balance sheet and shares refreshed. Sources: 8-K
  // press release, singjupost transcript, stockanalysis, MarketBeat.
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 FY26 UPDATE (Sep 22, 2026) — first data review since Q2
  // ─────────────────────────────────────────────────────────────────────────
  // EPS $56.05 (+15%; vs ~$54.3-54.5 consensus) but flattered by tariff
  // refunds (~145bps of gross margin) and a 105bps non-cash LIFO benefit.
  // Net sales $6.6B (+5.6%) missed ~$6.71B. Same-store sales +1.5% cc
  // (domestic +1.6%, international +1.3% cc); weak first 8 weeks, stronger
  // last 8. FY26: sales $20.3B (+7.4%), EPS $152.55. Q4 buyback $698M.
  // Street: Strong Buy (27), PT $3,000-4,800 (median $3,648); FY27E EPS
  // $170.78 / rev $21.84B, FY28E $192.37 / $23.40B. Stock $2,940 — ~17×
  // FY27E, below the low PT (historical median ~22×).
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [4, 12, 15],   // Bear 7→4: the old bear (7% at 18x) still returned ~5%/yr
  exitPE: [14, 20, 23],   // Q4 FY26: trimmed from [18, 22, 24] — the stock now trades ~17× FY27E, so the base no longer assumes a full re-rate to the 22× historical median

  analystConsensus: { rating: 'Strong Buy', targetLow: 3000, targetMedian: 3648, targetHigh: 4450, numAnalysts: 27 },  // stockanalysis.com, Nov 3 2026
  prob: [20, 45, 35],

  revGrowth: [
    [0.05, 0.04, 0.035, 0.03, 0.03],   // Bear: traffic stays weak, commercial share gains slow
    [0.074, 0.071, 0.065, 0.06, 0.06], // Base: FY27/FY28 ≈ consensus $21.8B / $23.4B
    [0.085, 0.08, 0.075, 0.07, 0.07],  // Bull: Mega-Hub productivity + commercial acceleration
  ],
  fcfMargin: [
    [0.07, 0.075, 0.08, 0.08, 0.08],
    [0.08, 0.09, 0.10, 0.11, 0.115],
    [0.09, 0.10, 0.115, 0.125, 0.13],
  ],
  exitMultiple: [12, 15, 18],
  desc: [
    'Investment cycle fails to generate expected returns. Over-expansion dilutes ROIC, commercial mix compresses margins structurally. ' +
      'Traffic declines persist, macro pressure stalls SSS. The LIFO tailwind laps and openings keep opex growing faster than sales. EPS compounds at only ~4% from the $170.13 FY27E base; P/E compresses to ~14x. 5yr target {target} ({cagr} annualized).',
    'Q1 FY27 showed demand improving (same-store sales +3.7%, DIY traffic decline easing) while store growth held EBIT to ~4% growth before LIFO. Mega-Hub density brings operating leverage as openings peak in FY28. ' +
      'Commercial keeps gaining share at an 8–10% pace. EPS compounds ~12% from $170.13. The P/E settles at ~20x (below the ~22x historical median). 5yr target {target} ({cagr} annualized).',
    'Mega-Hub strategy beats expectations — store productivity ramps faster than modeled. Commercial accelerates to +12–15%, international gains traction. ' +
      'FY27 EBIT inflection becomes visible to the market; RS re-rates sharply. 15% EPS CAGR sustained. Market assigns ~23x on proven execution. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.03, 0.04, 0.05],
  ebitdaProxy: [0.20, 0.22, 0.24],
  bullMaOptVal: false,
  debtSafety: {
    netDebt: 8990,         // Nov 2026 (8-K): debt $9.28B − cash $0.29B
    ebitda: 3500,          // FY25-era, not refreshed
    capexToOcf: 0.34,      // Q1 FY27: capex $326M / OCF $971M (was 0.18, which the filing does not support)
    interestCoverage: 8.0, // Q1 FY27: EBIT $899M / interest $113M
    altmanZ: 3.6,
    fy: 'Q1 FY27',
    note: 'Intentional leverage — AZO has systematically borrowed to fund buybacks for 25+ years, retiring 90%+ of shares outstanding. Management runs at 2.5× adjusted debt/EBITDAR. Interest coverage is strong, but the store build-out now takes about a third of operating cash flow, which fails the capex test here. A capital allocation choice, not distress.',
  },
});
