import { defineStock } from './defineStock';

export const GXO = defineStock({
  ticker: 'GXO',
  name: 'GXO Logistics',
  sector: 'Contract Logistics · Supply Chain',
  themeColor: '#10b981',
  currentPrice: 58.55,
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$72.57 avg',  // MarketBeat, Dec 19 2026
  shares0: 113.0,       // outstanding, Sep 30 2026 (8-K)
  rev25: 13180,        // FY2025A; revGrowth[0] = FY26 (organic +4-5%; consensus $13.95B, +5.9%), FY27E $14.68B (+5%)
  fcfMargin25: 0.020,
  taxRate: 0.23,
  cash: 340,           // Sep 30 2026 (8-K)
  debt: 2818,          // Sep 30 2026, company total debt (operating leases excluded)
  beta: 1.15,
  costDebt: 0.055,
  modelType: 'EPS_PE',
  baseEps: 3.05,       // 2026E EPS = FY26 guide midpoint (narrowed at Q2 to $2.95-3.15, reaffirmed at Q3; consensus $3.02, FY27E $3.54 +17%).
  rsRating: 94,  // estimated by rs_rating.py, 2026-12-24 (IBD 48 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  ratingOverride: 'HOLD',  // Model STRONG BUY (~14% base CAGR from a ~15× P/E) overstates a thin-margin, levered (~2.5× net debt, Altman Z ~1.9) contract logistician with only middling RS (48, recovering from 37) and an Amazon sentiment overhang. Street is Strong Buy (+40% median) — revisit after the Nov 16 Investor Day or if momentum/quality turns.
  // Q3 2026 UPDATE (Nov 3, 2026; Investor Day Nov 16)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $3.59B (+5.7%; organic +6.4%, the fastest in over three years),
  // adj. EPS $0.89 (vs $0.79, helped by tax and share count), GAAP $0.56. Adj.
  // EBITDA FLAT at $251M, margin 7.0% (vs 7.4%) on start-up costs and
  // investment. FCF $85M (vs $187M). Net debt $2.48B, 2.7x. $84M of buybacks.
  // FY26 GUIDE REAFFIRMED: organic +4-5%, adj. EBITDA $945-965M, adj. EPS
  // $2.95-3.15. New wins $375M (+34%); record $3.1B pipeline.
  // Call: Q4 organic slightly above 5% on flat volumes. 2027 secured revenue is
  // $630M, BEHIND last year (NHS comparison), expected above $850M by year-end;
  // ~95% retention; Amazon not seen in bids; Wincanton integration
  // substantially complete with $60M run-rate synergies.
  // Investor Day: 2027 organic above 5.5% and adj. EBITDA margin above 7.1%;
  // 2030 targets of organic CAGR above 7% (FY27-30), adj. EBITA margin above
  // 6.5% and FCF conversion of 40-50%.
  // Model: baseEps stays at the reaffirmed $3.05 midpoint, and the stored paths
  // already sit at or below the new targets, so none were raised. Cash, debt
  // and shares updated. Post-print average target $72.57 (Dec 19); the EPS
  // consensus on file (Oct 14) predates the print.
  // Sources: SEC 8-Ks (Q3, Investor Day); TradingKey transcript; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 4, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $3.4B (+4.3%; organic +3.4%), adj. EBITDA $219M (vs $212M),
  // adj. EPS $0.59 (vs $0.57), GAAP $0.22; FCF +$12M. FY26 guide NARROWED
  // with midpoints held: organic +4-5%, adj. EBITDA $945-965M, adj. EPS
  // $2.95-3.15, FCF conversion 30-40%. New wins $410M (+34%), ~$1B 2026
  // incremental revenue secured (+29%). Net debt $2.4B. Investor Day Nov 16
  // 2026. Street: Strong Buy (17), PT $55-90 (median $65); FY26E $3.02,
  // FY27E $3.54. Stock $46.56 (~15× FY26E).
  // ─────────────────────────────────────────────────────────────────────────
  // Q1 2026 CALL UPDATE (May 6, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $3.3B (+10.8% YoY; organic +4.1%, every region positive). Adj
  // EBITDA $200M (+22.7%), margin 6.1% (+60bps). GAAP NI just $5M (Wincanton
  // integration/amortization noise) — adj NI $58M (+70.6%), adj diluted EPS
  // $0.50 (+72.4%). Part of the Q1 beat = contract-termination costs that
  // were expected in Q1 now shifting into the rest of the year (timing).
  // OCF $31M; FCF -$31M (normal Q1 seasonality). Cash $794M, liquidity
  // $1.6B, leverage 2.5x. New wins $227M; record pipeline $2.7B (+20% QoQ;
  // NA pipeline +35% QoQ); $870M 2026 incremental revenue secured (+19% YoY);
  // 2027 wins $168M so far (timing). Wincanton $60M run-rate synergies on
  // track end-2026. Churn <5%. RAISED FY26 guide: adj EBITDA $935-975M, adj
  // EPS $2.90-$3.20 (+22% mid), organic 4-5% maintained (existing-customer
  // volume assumed ~flat — conservative), FCF conversion 30-40%. H1 organic
  // ~4% (low end), accelerating to high end in H2 on signed-but-not-yet-
  // implemented wins. Amazon's expanded supply-chain offering hit the stock
  // (~$66 → ~$50): mgmt frames clear differentiation — Amazon sells access
  // to its own SC vs GXO's bespoke, data-secure, vendor-agnostic contract
  // solutions; only GXO Direct (~6% of revenue) directly overlaps; ~$0.5T
  // market still ~70% insourced. GXO IQ scaling (target >50 sites by YE);
  // GXO Way operating framework rolling out. Investor Day after Q3 (3-yr
  // strategy + SG&A glide path). Net: thesis tracking slightly ahead; the
  // de-rating restored the favorable risk/reward the prior thesis flagged.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [5, 11, 16],
  exitPE: [16, 19, 22],
  prob: [22, 45, 33],     // Modest nudge post-Q1 2026: guidance raise + record $2.7B pipeline + $870M secured strengthen base/bull; bear trimmed (25→22) because the ~24% Amazon-driven de-rating already priced much of the downside. Not a re-tune — execution still the swing factor.


  analystConsensus: { rating: 'Buy', targetAvg: 72.57, asOf: 'Dec 19, 2026' },  // MarketBeat; 13 Buy / 2 Hold on Dec 2. Before the latest report: $55-90, median $65
  revGrowth: [
    [0.045, 0.025, 0.02, 0.02, 0.02],
    [0.059, 0.05, 0.05, 0.05, 0.05],
    [0.065, 0.07, 0.07, 0.06, 0.06],
  ],
  fcfMargin: [
    [0.018, 0.018, 0.018, 0.018, 0.018],
    [0.024, 0.026, 0.028, 0.030, 0.030],
    [0.028, 0.030, 0.032, 0.035, 0.035],
  ],
  exitMultiple: [12, 16, 19],
  desc: [
    'Volume pressure persists with a slow new-business ramp and retention challenges, while start-up costs keep eating the benefit of growth, as in Q3 2026 when EBITDA was flat on higher revenue. Margins stay stuck near 4% EBIT. ' +
      'Earnings grow only ~5% annually from the FY26 ~$3.05 and the multiple settles at 16x, its historical stress zone. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 organic growth was the fastest in over three years and FY26 guidance (adj. EPS ~$3.05) was reaffirmed. The 2027 outlook of 5.5%+ organic growth and wider margins is met, though the 2030 targets are only partly delivered. ' +
      'Earnings compound ~11% annually at a 19x exit multiple. 5yr target {target} ({cagr} annualized) — the pipeline conversion is the main upside swing factor.',
    'Full execution across the board: the 2030 Investor Day targets are met (organic growth above 7% a year, EBITA margin above 6.5%), helped by strong pipeline conversion and a cyclical recovery. ' +
      'Earnings compound at 16% annually with the market maintaining a 22x multiple on improved profitability. ' +
      '5yr target {target} ({cagr} annualized) — requires strong execution and a normal macro environment.',
  ],

  ebitdaProxy: [0.08, 0.12, 0.15],
  bullMaOptVal: 55.50 * 114.3 * 0.07,

  driverOverrides: [
    {
      bbRate: 0.005,
    },
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.01, 0.01, 0.01],
      bbRate: 0.01,
    },
    {
      revPrem: [0.015, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.01, 0.01, 0.015, 0.015],
      bbRate: 0.015,
    },
  ],

  debtSafety: {
    netDebt: 2480,         // Sep 30 2026 (company), excluding operating leases
    ebitda: 955,           // FY26 adj. EBITDA guide midpoint ($945-965M)
    capexToOcf: 0.28,
    interestCoverage: 3.8,
    altmanZ: 1.9,
    fy: 'FY26E',
    note: 'Net debt ~2.6× FY26E EBITDA (company: 2.7× trailing) — elevated but typical for asset-light logistics after the XPO spinoff; up slightly on buybacks and weaker free cash flow. Long-term customer contracts (avg 3-5yr) provide cash flow visibility. Red on Altman Z but not a distress signal for contract logistics.',
  },
});
