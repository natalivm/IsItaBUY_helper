import { defineStock } from './defineStock';

export const MLM = defineStock({
  updatedOn: '12/25',
  ticker: 'MLM',
  name: 'Martin Marietta Materials',
  sector: 'Building Materials · Aggregates & Heavy Construction Materials',
  themeColor: '#5b7f3b',
  currentPrice: 566.03,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$623.60 avg',  // 21 analysts, MarketBeat, Dec 17 2026; the last full range was $496-800 on Oct 19, before Q3
  shares0: 71.02,              // stockanalysis (Oct 2026) — up from ~60.3M after ~$5.9B of stock issued for Lhoist North America
  rev25: 6150,                 // Revenue 2025A ($M); revGrowth[0] = FY26 (guide $7.75-7.85B incl. LNA), FY27E $9.6B (Oct 2026)
  fcfMargin25: 0.08,           // ~$490M est. FCF / $6.15B rev (trough year, high CAPEX)
  taxRate: 0.22,
  cash: 140,                   // Sep 30 2026 (8-K)
  debt: 12823,                 // Sep 30 2026 (8-K), after funding the Lhoist North America deal
  beta: 0.90,
  costDebt: 0.045,

  modelType: 'EPS_PE',
  baseEps: 15.27,              // FY26E adj. EPS consensus after the Q3 miss (MarketBeat, Dec 17 2026; was $16.96). 9M is $12.48, so it implies ~$2.79 for Q4 with a full quarter of LNA interest and shares — depressed by acquired-inventory step-up charges and energy costs; FY25A $18.77; FY27E $21.61 is from Oct, before the miss

  rsRating: 86,  // estimated by rs_rating.py, 2026-12-24 (IBD 21 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2,369M (+28%), adj. EBITDA $808M (+21%), adj. EPS $5.47 (-11%,
  // missed by $0.52), GAAP $3.94 (-34%). Aggregates shipments 67.1M tons
  // (+16%) but ORGANIC shipments slipped, ending the run of organic gains;
  // organic mix-adjusted pricing +2.7%, gross profit/ton $7.62 (vs $9.17).
  // The Lhoist North America (LNA) deal closed in the quarter: $7.0B cash plus
  // $5.9B stock. Total debt $12.8B (vs $5.3B at year-end), cash $140M.
  // FY26 GUIDE raised for LNA: revenue $7.75-7.85B, adj. EBITDA $2.45-2.50B,
  // interest ~$403M. Call: 2027 mix-adjusted pricing up mid-to-high single
  // digits, positive price-cost, LNA EBITDA ~$820M; diesel is a ~$25M/quarter
  // headwind through Q1 2027; residential and light nonresidential softened in
  // Sep-Oct; data-center tons more than doubled; ~$500M debt paydown in Q4,
  // target 2.0-2.5x. The bear point is leverage plus soft organic volume.
  // Street after the print (Dec 17): Moderate Buy (21), average target $623.60.
  // Model: baseEps cut $16.96 -> $15.27, the post-print FY26 consensus. 9M adj. is
  // $12.48, so $16.96 needed $4.48 in Q4 against $5.47 in Q3. EPS growth and
  // multiples unchanged; no FY27 consensus found after the print. FY26 growth,
  // cash, debt and leverage updated.
  // Sources: SEC 8-K; Motley Fool transcript (Webull); stockanalysis; MarketBeat.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Jul 30, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $1,947M (+21%), adj. EPS $5.00 (+3%; beat ~$4.76), GAAP
  // $4.26 (−12%). Aggregates shipments 61.6M tons (+17%; organic +2.3%,
  // 4th straight organic gain); reported ASP −2% on acquisition mix,
  // organic mix-adjusted +3.7%. Gross profit/ton $6.78 (vs $8.15) incl.
  // $0.84/ton acquired-inventory charge + energy costs. FY26 revenue guide
  // RAISED to $7.2-7.4B; adj. EBITDA held at $2.36-2.50B. Stock fell on
  // margins. Street: Buy (24), PT $496-800 (median $639.50); FY26E EPS
  // $16.96, FY27E $21.61. Stock $478.35 (~28× FY26E, ~22× FY27E), down
  // ~25% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  // ── EPS/PE Scenarios (updated post-earnings call) ──
  epsCagr: [6, 12, 15],        // From the depressed FY26E $15.27 base (a rebound follows as acquisition charges roll off); was [5,10,14] off FY25A $18.77
  exitPE: [18, 22, 26],        // bear: historical trough; base: quality cyclical; bull: premium for infra visibility
  prob: [30, 45, 25],          // ~25-30% prob of 15%+ CAGR (bull only, and barely)

  // ── DCF backup scenarios ──

  analystConsensus: { rating: 'Buy', targetAvg: 623.6, numAnalysts: 21, asOf: 'Dec 17, 2026' },  // MarketBeat, after the latest report. Before it: $496-800, median $639.5
  revGrowth: [
    [0.26, 0.05, 0.03, 0.03, 0.03],        // Bear: FY26 at guide low end (LNA), then housing drag persists
    [0.27, 0.15, 0.06, 0.06, 0.05],        // Base: FY26 ≈ $7.8B guide, FY27 full-year acquisitions (haircut vs consensus), then normalizes
    [0.28, 0.20, 0.08, 0.07, 0.07],        // Bull: IIJA runway + DC/energy demand sustains above-consensus growth
  ],
  fcfMargin: [
    [0.10, 0.10, 0.10, 0.09, 0.09],         // Bear: some capex relief but margin normalization offsets
    [0.16, 0.18, 0.19, 0.20, 0.20],         // Base: capex -29% drives FCF uplift, margins stabilize
    [0.18, 0.20, 0.21, 0.22, 0.22],         // Bull: capex discipline + network optimization + pricing power
  ],
  termGrowth: [0.015, 0.020, 0.025],
  exitMultiple: [10, 14, 17],               // EV/EBITDA: aggregates trade 10-17x
  bbRate: [0.005, 0.01, 0.015],             // Modest: deleveraging comes first after the LNA deal
  ebitdaProxy: [0.32, 0.36, 0.37],          // EBITDA margin: 2026 guide ~$2.49B / ~$6.81B ≈ 36.6%
  bullMaOptVal: false,                       // Not an M&A-driven story at this stage

  desc: [
    'The construction cycle turns down despite infrastructure tailwinds: housing stays weak, organic volume keeps slipping as it did in Q3 2026 and energy costs keep squeezing margins while the debt taken on for Lhoist North America limits flexibility. ' +
      'Earnings grow only ~6% from the depressed FY26E $15.27 and the multiple compresses toward its trough (~18x). 5yr target {target} ({cagr} annualized).',
    'Q3 2026 adjusted EPS fell and organic volume dipped, but guided mid-to-high single-digit pricing for 2027, a full year of Lhoist North America and the end of acquisition accounting charges bring an earnings rebound; infrastructure funding and data-center/energy projects add demand. ' +
      'Earnings compound ~12% and the market values MLM as a quality cyclical at 22x. 5yr target {target} ({cagr} annualized).',
    'An infrastructure supercycle plays out as government spending extends and data-center and energy construction keep scaling; acquisition synergies and network optimization drive margins higher. ' +
      'Earnings compound ~15% and the market pays a 26x premium for visibility. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Cyclical downturn materializes despite infrastructure funding: housing recovery fails, energy costs stay high and acquisitions dilute returns. ' +
      'Data center + energy demand is still too small a share of volume to offset broad cyclical weakness, and debt more than doubled in 2026 to fund Lhoist North America.',
    'Solid aggregates operator with genuine barriers (permits, quarries, logistics). Q3 2026: revenue up 28% on acquisitions, but organic tons slipped, unit profit fell and adjusted EPS missed. ' +
      'Diesel and acquired-inventory charges are part of the squeeze; management guides to stronger pricing and positive price-cost in 2027, and to paying debt down.',
    'Best-in-class aggregates franchise with acquisitions adding scale: if infrastructure funding, data centers and energy all deliver alongside a housing recovery, MLM approaches compounder territory — but even then EPS growth is low-to-mid teens, not a secular engine.',
  ],

  driverOverrides: [
    {
      revPrem: [0, 0, 0, 0, 0],
      fcfUplift: [0, 0, 0, 0, 0],
    },
    {
      revPrem: [0.005, 0.005, 0.005, 0.005, 0.005],
      fcfUplift: [0.005, 0.005, 0.008, 0.008, 0.008],  // Upgraded for capex -29% + network optimization
    },
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.008, 0.008, 0.010, 0.010, 0.010],  // DC/energy + network optimization upside
    },
  ],

  debtSafety: {
    netDebt: 12683,        // Sep 30 2026 (8-K): $12,823M debt − $140M cash
    ebitda: 2475,          // FY26 adj. EBITDA guide midpoint ($2.45-2.50B); only a part-year of LNA
    capexToOcf: 0.50,      // 9M 2026: $445M / $896M
    interestCoverage: 3.5, // FY26 guide: pre-tax ~$1.01B + interest ~$0.40B, over interest
    altmanZ: 2.6,          // approximate, not refreshed for the LNA debt
    fy: 'FY26E',
    note: '~5× FY26 guided EBITDA after the Lhoist North America deal, which overstates it: that EBITDA has only a part-year of the business (~$820M expected in 2027), and leverage is nearer 4× on a full year. RED: capital-intensive and coverage is below 5×. Management plans ~$500M of repayment in Q4 and targets 2.0-2.5×.',
  },
});
