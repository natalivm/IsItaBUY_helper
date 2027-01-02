import { defineStock } from './defineStock';

export const ETN = defineStock({
  ticker: 'ETN',
  name: 'Eaton Corporation plc',
  sector: 'Electrical Equipment / Electrification & Data Center Power',
  themeColor: '#0072ce',
  currentPrice: 324.49,
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$463.91 avg',  // 22 analysts, MarketBeat, Dec 23 2026; the last full range was $333-534 in Oct, before Q3
  shares0: 388.4,
  rev25: 27448,        // FY2025A; revGrowth[0] = FY26 (organic +13-15%, raised at Q3, + Boyd: ~$33.5B, +22%); pre-Q3 FY27E consensus $36.8B
  fcfMargin25: 0.13,
  taxRate: 0.17,
  cash: 818,           // Sep 30 2026: $528M cash + $290M short-term investments
  debt: 20106,         // Sep 30 2026 ($1,594M short-term + $710M current + $17,802M long-term); up sharply with the Boyd Thermal acquisition
  beta: 1.16,
  costDebt: 0.045,
  rsRating: 57,  // estimated by rs_rating.py, 2026-12-31 (IBD 88 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  ratingOverride: 'HOLD',  // Floors ETN at HOLD: base DCF reads below spot on a high-multiple electrical name, but OVERVALUED overstates a quality compounder. Matches the TAILWIND-boosted model today.
  // Q3 2026 UPDATE (Nov 3, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Record sales $8,947M (+28%; organic +19%, acquisitions +8%, FX +1%), record
  // segment margin 25.3% (+30bps), adj. EPS $3.68 (+20%) vs a $3.46-3.56 guide;
  // GAAP $2.77. FCF $1,034M. Electrical Americas organic +22%, margin 29.8%, orders
  // +39%, backlog +33%; Electrical Global organic +27% (Boyd adds 31 pts), margin
  // 21.1%, orders +51%, backlog +121%; Aerospace +6% organic, margin -100bps;
  // Mobility +9%. Electrical book-to-bill 1.2.
  // FY26 GUIDE RAISED: organic +13-15% (from +11-13%), segment margin 24.1-24.5%,
  // adj. EPS $13.70-13.80 (from $13.40-13.60). Q4 adj. EPS $4.05-4.15.
  // Mobility combines with Dana via Reverse Morris Trust (~$1.1B cash to Eaton, close
  // in the first four months of 2027). Buying COL Group (EUR810M, close Q1 2027).
  // BEAR POINT: adj. EPS excludes $0.91 of deal costs and amortization; 9M GAAP EPS
  // is DOWN ($7.10 vs $7.54) and net debt is still ~$19.3B.
  // CALL (transcript): no 2027 guide until February, but management sees its end markets
  // growing ~11% in 2027 with none declining, expects to outgrow them, and plans Boyd at $2.7B
  // (2026: $1.9B). Data-center sales +65%, orders +101%; Electrical backlog above $20B (+46%).
  // Price rises take effect Jan 2; no more large deals planned near term. Bear point: "very high"
  // cost inflation, a new transformer plant ramping in 2027, and lumpy orders.
  // MODEL: FY26 revGrowth [16,19,21] -> [21,22,23]% (9M sales already $24.9B); cash /
  // debt to Sep 30. Street after the print (Dec 23): Moderate Buy (22), average target
  // $463.91, FY26E EPS $13.80; Wolfe downgraded Dec 8, Erste FY27E $16.35. FY27E consensus is still from Oct.
  // Sources: Eaton 8-K (Nov 3); Benzinga call transcript via Webull.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 31, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Sales ~$8.5B (+21%; organic +14%, acquisitions +7%), segment margin
  // 23.1%, adj. EPS $3.15 (beat $3.08) — all above the high end of guide.
  // Electrical Americas organic +18% with data-center revenue ~+65%;
  // book-to-bill 1.2 (Americas 1.3); rolling orders +41% Americas / +33%
  // Global. FY26 GUIDE RAISED: organic +11-13%, adj. EPS $13.40-13.60;
  // Q3 $3.46-3.56. Mobility to be separated via Reverse Morris Trust (close
  // ~Q1 2027); Boyd revenue outlook raised to $1.8B. Street: Buy (28), PT
  // $333-534 (median $490); FY26E rev $32.9B / EPS $13.58, FY27E $36.8B /
  // $16.25. Stock $429.65 (~32× FY26E, ~26× FY27E).
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetAvg: 463.91, numAnalysts: 22, asOf: 'Dec 23, 2026' },  // MarketBeat, after the latest report. Before it: $333-534, median $490
  revGrowth: [
    [0.21, 0.04, 0.03, 0.03, 0.03],   // Bear: FY26 incl. Boyd, then data-center digestion + industrial down-cycle
    [0.22, 0.11, 0.08, 0.07, 0.06],   // Base: FY26 ≈ $33.5B, FY27 ≈ consensus, then HSD
    [0.23, 0.14, 0.11, 0.10, 0.09],   // Bull: AI power demand proves durable
  ],
  fcfMargin: [
    [0.13, 0.13, 0.14, 0.14, 0.14],
    [0.13, 0.14, 0.15, 0.15, 0.16],
    [0.14, 0.15, 0.16, 0.17, 0.18],
  ],
  exitMultiple: [14, 17, 20],
  desc: [
    'Data center capex digestion and an industrial down-cycle slow organic growth to low-single digits after FY26. Margin expansion stalls as mix and pricing normalize. Multiple compression toward 14× EBITDA dominates returns — the premium unwinds even as the business stays healthy. 5yr target {target} ({cagr} annualized).',
    'Electrification + AI data center power + reshoring sustain high-single-digit organic growth as the record backlog converts (Q3 2026 organic sales rose 19% and Electrical orders grew far faster); Boyd adds liquid-cooling content. FCF margin expands toward 16% on operating leverage. A still-premium 17× EBITDA holds for a quality compounder. 5yr target {target} ({cagr} annualized).',
    'AI data center power demand proves structural and durable, grid/utility capex accelerates, and Eaton captures share with content gains per rack. Revenue compounds low-teens, FCF margin pushes toward 18%, and the market keeps paying 20× EBITDA for the cleanest electrification pure-play. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.22, 0.24, 0.26],
  burry: {
    sbc: 155,
    gaapNi: 4087,
    buyback: 1900,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'Low SBC for a large-cap industrial — naive SBC/NI only ~4% on FY25 GAAP NI of $4,087M (SBC ~$155M est.; total disclosed only in 10-K notes). FY25 buybacks of $1.9B (10-K, $7.6B left on a $9.0B authorization) dwarf dilution. Pristine tier — owner profit closely tracks GAAP.',
  },
  debtSafety: {
    netDebt: 19288,        // Sep 30 2026: $20.1B debt − $0.8B cash & ST investments, post-Boyd
    ebitda: 7700,          // FY26E EBITDA approx. (~$32.9B × ~23.5%); TTM $6.64B
    capexToOcf: 0.15,      // approximate
    interestCoverage: 8,   // approximate (EBIT ~$6.5B / interest ~$0.8B)
    altmanZ: 3.8,          // approximate — large market cap vs liabilities
    fy: 'FY26E',
    note: 'Net debt/EBITDA ~2.5× after the debt-funded Boyd deal (was ~1.5×) → step 3; asset-light, well-covered interest and a strong Z-score → YELLOW. Step-3 inputs are estimates; leverage should fall quickly on FCF.',
  },
});
