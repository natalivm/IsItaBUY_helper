import { defineStock } from './defineStock';

export const RTX = defineStock({
  ticker: 'RTX',
  name: 'RTX Corporation',
  sector: 'Aerospace & Defense',
  themeColor: '#003087',
  currentPrice: 211.38,
  fairPriceRange: '$230.82 avg',  // 26 analysts, MarketBeat, Dec 18 2026
  shares0: 1350,
  rev25: 88600,        // FY2025A (was 90,400); revGrowth[0] = FY26 (guide $97.0-97.5B, raised again at Q3, ~+10%), FY27E $103.4B (pre-Q3 consensus)
  fcfMargin25: 0.08,
  taxRate: 0.18,
  cash: 9173,          // Sep 30 2026 (8-K)
  debt: 37380,         // Sep 30 2026 (8-K)
  beta: 0.30,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 7.70,       // FY26E adj. EPS = guide midpoint $7.65-7.75 (raised at Q3; includes ~$0.25 of one-off tariff refunds). Only pre-raise consensus found ($7.25; FY27E $7.87). Prior $7.25.
  rsRating: 90,  // estimated by rs_rating.py, 2026-12-24 (IBD 59 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  // ratingOverride 'BUY' removed Oct 2026: it was a cap that "matched the model"; re-based to FY26E EPS (~26× today) the model reads HOLD, consistent with the "capital-preservation compounder" narrative.
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  // Q3 2026 UPDATE (Oct 20, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Sales $25.0B (+11%, organic +12%), adj. EPS $2.26 (+33%, incl. $0.25 of
  // tariff refunds), GAAP $1.89, FCF $2.1B. Raytheon sales +14% at 14.1%
  // margin; Collins +10%, 21.3% (3 pts from refunds); Pratt +10%, 10.5%.
  // Backlog $340B ($164B defense, $176B commercial). FY26 GUIDE RAISED: sales
  // $97.0-97.5B (organic +10-11%), adj. EPS $7.65-7.75, FCF $9.0-9.2B.
  // CALL (transcript): ~$70B of multi-year munitions agreements, output to
  // rise 2-4×; aftermarket +16%; GTF shop output +35%. No 2027 guide until
  // January, but growth and higher FCF expected.
  // BEAR POINT: ~$0.35B of tariff refunds will not recur, Pratt took a $363M
  // customer-bankruptcy charge, and circuit boards/capacitors are tight.
  // Street (Oct 22, pre-revision): Buy (24), PT $200-250 (median $235).
  // MODEL: baseEps 7.25 → 7.70 (guide midpoint), epsCagr 1 pt lower; FY26
  // sales and FCF margin moved to the guide; cash and debt from the 8-K.
  // Sources: SEC 8-K, Webull call transcript, stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Jul 23, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Sales $24.7B (+14%, +16% organic), adj. EPS $1.89 (+21%), GAAP $1.57,
  // FCF $2.9B. Backlog $289B (+22%; $170B commercial / $119B defense). FY26
  // GUIDE RAISED: sales $95-96B (organic +8-9%), adj. EPS $7.10-7.25, FCF
  // $8.50-8.75B. Selling Blue Canyon Technologies for $620M. Street: Buy
  // (24), PT $200-250 (median $237); FY26E rev $96.2B / EPS $7.25, FY27E
  // $103.4B / $7.87. Stock $185.97 (~25.7× FY26E).
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 230.82, numAnalysts: 26, asOf: 'Dec 18, 2026' },  // MarketBeat, 16 Buy / 9 Hold / 1 Sell, after the latest report. Before it: $200-250, median $235

  revGrowth: [
    [0.095, 0.03, 0.02, 0.02, 0.02],  // Bear: FY26 locked by guide; defense budget headwinds, GTF drag, commercial softness
    [0.098, 0.075, 0.06, 0.05, 0.05], // Base: FY26 ≈ $97.3B (guide), FY27 ≈ consensus, steady normalization
    [0.10, 0.09, 0.08, 0.07, 0.06],  // Bull: defense supercycle + full aftermarket recovery + Collins strength
  ],

  fcfMargin: [
    [0.092, 0.08, 0.08, 0.08, 0.08],         // Bear: FY26 ~locked by guide (incl. tariff refunds), then back to 8%
    [0.094, 0.093, 0.095, 0.10, 0.10],        // FY26 guide $9.0-9.2B; Base: gradual margin expansion as GTF headwind fades
    [0.095, 0.10, 0.11, 0.115, 0.12],          // Bull: full aftermarket recovery + defense mix uplift
  ],

  exitMultiple: [10, 13, 16],
  termGrowth: [0.015, 0.025, 0.030],
  bbRate: [0.008, 0.015, 0.022],
  ebitdaProxy: [0.14, 0.18, 0.24],
  bullMaOptVal: false,

  epsCagr: [5, 9, 12],   // From the FY26E $7.70 base; 1 pt lower Dec 2026 because ~$0.25 of the base is one-off tariff refunds and part of FY27's growth has already landed
  exitPE: [17, 22, 26],
  prob: [25, 50, 25],

  desc: [
    'Defense budget sequestration returns, Pratt & Whitney GTF inspections exceed guided scope, and a recession hits high-margin commercial aftermarket. EPS grows only ~5% from the FY26E $7.70 base and the market de-rates to 17x. 5yr target {target} ({cagr} annualized).',
    'Defense spending keeps rising (NATO, Middle East, Ukraine replenishment) and GTF inspections complete on schedule, turning a multi-year headwind into aftermarket recovery; the record $340B backlog converts steadily. Q3 sales rose 11% and 2026 guidance was raised again, helped by one-off tariff refunds. EPS compounds ~9% and the multiple settles at 22x. 5yr target {target} ({cagr} annualized).',
    'A defense super-cycle plus full aftermarket recovery: GTF resolution unlocks Pratt & Whitney margins sooner than guided and Collins gains content on next-gen platforms. EPS compounds ~12% and the market pays a 26x premium for franchise durability. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Bear mechanics: US fiscal pressure creates sequestration risk that markets habitually underestimate; GTF inspection scope creep extends charges and the timeline; ~45% of revenue is commercial-aerospace linked, making RTX more cyclical than its defense pedigree suggests. Merger-era debt (~3× EBITDA) amplifies equity downside on any miss.',
    'Structural defense is the anchor: multi-year missile and munitions programs (Patriot, AMRAAM, Stinger, SM-6) with a $164B defense backlog, up sharply as multi-year munitions agreements were signed. Commercial backlog of $176B plus GTF recovery drives aftermarket growth. Organic growth was raised to 10-11% for 2026 and FCF to $9.0-9.2B. The catch: at a high-20s multiple of 2026 earnings, the market already prices much of this.',
    'Bull mechanics: geopolitical necessity, European rearmament and Indo-Pacific deterrence converge; munitions replenishment drives a decade of backlog; the aging global fleet drives accelerating maintenance demand from every new engine delivered today.',
  ],

  burry: {
    sbc: 600,
    gaapNi: 7300,
    buyback: 2200,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 8,
    overstatementSource: 'estimated',
    note: 'Pristine — SBC $600M vs. GAAP NI $7.3B = 8% naive ratio. Defense contractor compensation is structurally cleaner than software peers. Annual buybacks ~$2.2B (from $10B+ cumulative since merger) = 3.7× SBC, providing meaningful offset. Low stock appreciation (beta 0.30) further suppresses MTM amplification.',
  },

  debtSafety: {
    netDebt: 28210,        // Sep 2026 (8-K): ~$37.4B debt − ~$9.2B cash
    ebitda: 15900,         // TTM EBITDA at Jun 2026 (stockanalysis; not refreshed)
    capexToOcf: 0.19,
    interestCoverage: 5.2,
    fy: 'Q3 2026',
    note: 'Net Debt ~$28.2B / TTM EBITDA ~$15.9B ≈ 1.8× (FY25 basis was ~3.1×) — elevated from the 2020 Raytheon-UTC merger but falling. Step-3 checks: CapEx/OCF ~19% (passes), interest coverage ~5.2× (passes). Altman Z omitted — distorted by $57B merger-era goodwill/intangibles; classic Z-score overstates risk for post-merger defense conglomerates with investment-grade credit. Leverage is declining and FCF trajectory is improving.',
  },
});
