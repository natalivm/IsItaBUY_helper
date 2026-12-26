import { defineStock } from './defineStock';

export const EME = defineStock({
  ticker: 'EME',
  name: 'EMCOR Group, Inc.',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  sector: 'Facilities Services · Data Center Infrastructure',
  themeColor: '#22d3ee',
  currentPrice: 690.09,
  fairPriceRange: '$690 - $1,200',  // stockanalysis.com analyst target range (Nov 17 2026)
  shares0: 44.11,
  rev25: 16990,             // FY2025A; revGrowth[0] = FY26 (guide $20.6-21.0B raised at Q3, +22%); pre-Q3 FY27E consensus $22.3B
  fcfMargin25: 0.058,       // ~5.8% FCF margin; OCF $1.3B / $16.99B rev
  taxRate: 0.245,
  cash: 775,                // Sep 30 2026 (8-K)
  debt: 548,                // Jun 2026 (stockanalysis, likely leases): the Q3 balance sheet shows no borrowings, revolver repaid
  beta: 1.08,
  costDebt: 0.052,
  baseEps: 35.00,           // FY26E non-GAAP EPS = guide midpoint $34.50-35.50 (raised at Q3 from $32.00-33.25); post-print consensus $34.94 (Nov 17). FY25A $25.87. FY27E $41.29 (Zacks, Dec 22; $36.75 before the raise)
  modelType: 'EPS_PE',
  rsRating: 72,  // estimated by rs_rating.py, 2026-12-24 (IBD 88 on 2026-10-11)
  rsTrend: 'rising',
  // ratingOverride 'HOLD' dropped per user 10/11/2026 — RS 88 rising met the upgrade trigger; the model's BUY (~9% base CAGR, quality-boosted) stands.
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $5.54B (+28.8%, organic +25.5%); GAAP EPS $9.04 (+37.6%),
  // non-GAAP $9.60 (+46.1%); op margin 9.8%, non-GAAP 10.5% (9.4%). US Electrical
  // +44%, margin 13.3% (11.3%); US Mechanical +43%, margin 12.1% (12.9%); Building
  // Services +4.7%, 7.8%; Industrial flat, 1.8%. RPO $18.57B (+47%). 9M OCF $1.09B,
  // $797M of acquisitions, $457M of buybacks; authorization +$500M. Cash $775M.
  // FY26 GUIDE RAISED: revenue $20.6-21.0B (from $20.0-20.5B), non-GAAP margin ~10%
  // (from 9.5-9.8%), non-GAAP EPS $34.50-35.50 (from $32.00-33.25).
  // BEAR POINT: Mechanical margin fell 80bps while its revenue rose 43%, and all the
  // growth is in the two data-center-exposed construction segments.
  // CALL (full transcript): data-center RPO is $8.74B (+13% q/q), data centers are about a
  // third of year-to-date revenue, and the CEO says they "keep growing", if unevenly, with
  // no schedule pushouts from moratorium talk. Mechanical margin pressure (more cost-plus
  // and guaranteed-maximum work) should last ~12 months, inside a 12-12.5% band; Electrical
  // 12-13%. FY26 operating cash flow ~$1.5-1.7B. He declined to guide 2027 beyond outgrowing
  // non-residential construction by ~6 points. ~$128M of deal amortization lands in 2027.
  // Bear point: customer prepayments would reverse out of cash if growth slows.
  // MODEL: baseEps 32.86 -> 35.00 (guide mid, same fiscal year). epsCagr held at
  // [5,11,16]: RPO is growing faster than the path assumes. FY26 revGrowth to guide.
  // Post-print Street (Nov 17): Buy (13), PT $690-1,200, median $863.50 (was $1,047): targets
  // came DOWN after the raise. FY26E EPS $34.94. FY27E $41.29 (Zacks consensus, Dec 22), +18%
  // on the new base, so the 11% path is not double-counting the raise.
  // Sources: EMCOR 8-K (Oct 29); Motley Fool transcript; stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 30, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $5.15B (+19.8%; organic +19.6%), diluted EPS $9.06
  // (+34.8%; beat ~$7.23), op margin 10.6%. Record RPO $17.14B (+$5.2B y/y).
  // FY26 GUIDE RAISED: revenue $20.0-20.5B (from $18.5-19.25B), EPS
  // $32.00-33.25 (from $28.25-29.75). Buying five union electrical
  // contractors (~$625M trailing revenue). Street: Buy (10), PT $885-1,200
  // (median $1,047); FY26E rev $20.3B / EPS $32.86, FY27E $22.3B / $36.75.
  // Stock $789.45 (~24× FY26E) — below the lowest analyst target.
  // ─────────────────────────────────────────────────────────────────────────



  // ── Scenarios ──
  epsCagr: [5, 11, 16],        // From the FY26E $35.00 base (Q3 2026; the notes below were written on $32.86; was [7,13,17] off
                               // FY25A $25.87). Cut to 9 on Oct 27 and put back the same day — the
                               // cut rested on the target clearing the $1,200 analyst high, and a
                               // 12-month price target is not a ceiling on a 5-year model (see
                               // RULEBOOK.md). The other argument was that 11% to FY31 outruns this
                               // scenario's own revenue tapering to 7-8%, which is not evidence
                               // either: revGrowth is inert for EPS_PE — projectionService computes
                               // it and no component reads it. On the one data-vs-data test, 11% is
                               // the better fit: $32.86 x 1.11 = $36.47 against FY27E consensus
                               // $36.75, where 9% gives $35.82. A higher target is also what a 27%
                               // guidance raise at Q2 ($32.00-33.25 from $28.25-29.75) should
                               // produce.
                               // THE TERMINAL RATE WAS THE OPEN QUESTION AND IT CHECKS OUT (Oct 27
                               // research): 11% sits almost exactly between the two published
                               // long-term estimates — Chartmill 8.17%, Simply Wall St 12.77%/yr —
                               // and in line with consensus for FY27 (~+11%) and FY28 (~+12.7%). It
                               // is far below what the company has actually done, ~31-40%/yr over
                               // the past five years. Conservative against history, middling against
                               // forecasts; not aggressive on any reading.
                               // The limit on that evidence: nobody publishes guidance past 2026 and
                               // consensus thins after FY28, so years 4-5 are corroborated by
                               // nothing. The risk named in the coverage is margins rather than
                               // demand — mechanical margins already fell YoY on project mix, plus
                               // labour availability, tariffs, supply chain and amortisation from
                               // the five electrical contractors being acquired.
  exitPE: [16, 22, 27],        // bear: ordinary industrial; base: quality cyclical; bull: premium for DC visibility
  prob: [20, 50, 30],       // nudged bull after DC RPO +60% YoY and AI mechanical multiplier confirmed


  analystConsensus: { rating: 'Buy', targetLow: 690, targetMedian: 863.5, targetHigh: 1200, numAnalysts: 13 },  // stockanalysis.com (Nov 17 2026)
  revGrowth: [
    [0.21, 0.02, 0.00, -0.02, 0.03],  // Bear: FY26 near guide, then data-center digestion
    [0.22, 0.10, 0.08, 0.08, 0.07],   // Base: FY26 ≈ $20.8B, FY27 ≈ consensus, then HSD
    [0.235, 0.14, 0.12, 0.10, 0.10],   // Bull: AI data-center supercycle + M&A
  ],
  fcfMargin: [
    [0.048, 0.045, 0.042, 0.040, 0.042],
    [0.058, 0.058, 0.060, 0.060, 0.060],
    [0.060, 0.062, 0.065, 0.068, 0.070],
  ],
  termGrowth: [0.02, 0.03, 0.035],
  exitMultiple: [12, 16, 20],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.08, 0.10, 0.12],
  bullMaOptVal: 706 * 44.7 * 0.04,

  desc: [
    'Data center demand drops sharply after the 2026 surge, and margins drift back toward the 8-8.5% range as variable union labor absorbs only part of the pain. ' +
      'The market re-rates EMCOR as an ordinary industrial at 16x; earnings grow only ~5% annually from the FY26E $35.00. The downside is a valuation reset, not bankruptcy risk. 5yr target {target} ({cagr} annualized).',
    'Data center demand normalizes but holds at healthy levels; the record $18.6B RPO (up 47% at Q3 2026) converts and organic growth runs high-single digits, supported by tuck-in M&A and buybacks. ' +
      'Earnings compound ~11% from $35.00 and the market values EMCOR as a quality cyclical at 22x. 5yr target {target} ({cagr} annualized).',
    'The AI data center supercycle extends through 2031; the larger mechanical/electrical scope on AI builds drives disproportionate growth, prefab/VDC productivity pushes margins higher, and acquisitions execute well. ' +
      'Earnings compound ~16% and the market pays a 27x premium for execution and visibility. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: -227,         // Sep 2026 cash $775M − ~$548M debt (Jun 2026, stockanalysis)
    ebitda: 1990,          // TTM EBITDA
    fy: 'Q3 2026',
    note: 'Net cash ~$0.2B after ~$0.8B of acquisitions in nine months. Strong FCF supports the M&A pipeline and ongoing buybacks.',
  },

  burry: {
    sbc: 60,
    gaapNi: 1100,
    buyback: 580,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'Pristine — SBC $60M is 5.5% of GAAP NI ~$1.1B. Construction companies structurally have minimal SBC vs. tech peers. Buybacks ($580M) are ~10× SBC — exceptional offset.',
  },

  driverOverrides: [
    {
      revPrem: [0, 0, 0, 0, 0],
      fcfUplift: [0, 0, 0, 0, 0],
    },
    {
      revPrem: [0.005, 0.005, 0.005, 0.005, 0.005],
      fcfUplift: [0.003, 0.003, 0.005, 0.005, 0.005],
    },
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.005, 0.005, 0.005],
    },
  ],
});
