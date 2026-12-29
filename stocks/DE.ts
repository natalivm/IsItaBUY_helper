import { defineStock } from './defineStock';

export const DE = defineStock({
  ticker: 'DE',
  name: 'Deere & Company',
  sector: 'Machinery',
  themeColor: '#10b981',
  currentPrice: 639.28,
  updatedOn: '12/29',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$703.11 avg',  // 20 analysts, MarketBeat, Dec 24 2026; the last full range was $500-813 on Oct 22, before the Q4 print
  shares0: 270.0,
  rev25: 41300,         // FY26A (Oct 2026) equipment operations sales (+6%) — base year rolled Dec 2026; revGrowth[0] = FY27
  fcfMargin25: 0.155,   // not refreshed for FY26
  taxRate: 0.22,
  cash: 7210,           // Oct 2026
  debt: 65953,          // not refreshed at Q4 FY26; incl. ~$45B+ John Deere Financial debt funding receivables (operational) — why the model is EPS_PE, not DCF
  beta: 0.78,
  costDebt: 0.0497,
  rsRating: 81,  // estimated by rs_rating.py, 2026-12-28 (IBD 64 on 2026-10-10)
  rsTrend: 'falling',
  // Switched DCF → EPS_PE at the Q3 FY26 review (decision tree rule 2: debt is operational). The DCF netted
  // ~$60B of captive-finance debt against equipment-business cash flows, producing a meaningless ~$49 bear case.
  modelType: 'EPS_PE',
  baseEps: 18.00,       // FY27E (Oct 2027) = net income guide midpoint $4.875B ($4.5-5.25B) / ~270.8M diluted shares. GAAP, after a $250-400M one-time pension settlement charge. FY26A $17.95. Consensus fell from $22.78 (Oct 22) to $20.74 (MarketBeat, Dec 24), still above the guide's top end (~$19.4), so the guide is used; Erste is at $19.42. Prior $18.10 (FY26E).
  epsCagr: [3, 12, 16],  // Unchanged on the rolled base: FY27 is guided about flat, so the same recovery starts a year later
  exitPE: [14, 20, 24],  // Mid-cycle-ish multiples on FY31 earnings
  prob: [25, 50, 25],

  // Q4 FY26 UPDATE (Nov 25, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 net income $1.05B ($3.89/sh, −1%), net sales and revenues $12.1B (−2%).
  // Large ag −15% at 10.1% margin; small ag/turf +10%; construction +12%, 8.9%.
  // FY26: revenue $47.7B (+4%), equipment sales $41.3B (+6%), net income $4.86B
  // ($17.95/sh). FY27 GUIDE: net income $4.5-5.25B, incl. ~$500M of higher
  // pension impacts and a $250-400M one-time settlement charge in Q2; operating
  // cash flow $4.5-5.5B; large ag sales +5-15%, small ag flat, construction
  // flat to +10%.
  // CALL (transcript): US/Canada large ag industry +5-15%; combine and spring
  // early orders up double digits; used inventory falling; Brazil weak until a
  // possible H2 recovery. Tariffs ~$1B, a ~$300M net headwind as refunds end.
  // BEAR POINT: the rebound the Street had in FY27 is not in the guide, and
  // the UAW contract expires at fiscal year-end.
  // Street after the print (Dec 24): Moderate Buy (20), average target $703.11;
  // FY27E EPS $20.74; Erste $19.42, and $25.00 for FY28.
  // MODEL: base rolled to FY27 at $18.00 (guide midpoint); base year and paths
  // shifted to FY26A; FY27 cash margin cut to the guide. Debt not refreshed.
  // Sources: Nasdaq/Motley Fool call transcript, stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q3 FY26 UPDATE (Aug 20, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Net income $1.379B ($5.10/sh, vs $4.75), beat ($4.79 consensus). Revenue
  // $12.6B (+5%). Tariff recoveries $110M in Q3 ($382M 9M). FY26 net income
  // guide raised to $4.75-5.00B. Mgmt still sees 2026 as the BOTTOM of the
  // ag equipment cycle. Street: Buy (25), PT $500-813 (median $728); FY26E
  // EPS $18.10 / rev $41.1B, FY27E $22.77 / $44.6B. ~34× trough FY26E,
  // ~27× FY27E.
  // ─────────────────────────────────────────────────────────────────────────
  aiImpact: 'TAILWIND',


  analystConsensus: { rating: 'Buy', targetAvg: 703.11, numAnalysts: 20, asOf: 'Dec 24, 2026' },  // MarketBeat, after the latest report. Before it: $500-813.18, median $728
  revGrowth: [
    [0.02, 0.03, 0.03, 0.03, 0.03],   // Bear: FY27 at the low end of segment guides; recovery stalls
    [0.055, 0.08, 0.07, 0.07, 0.07],  // Base: FY27 ≈ segment guide midpoints (large ag +10%, small ag flat, construction +5%)
    [0.09, 0.11, 0.10, 0.09, 0.09],   // Bull: agro upcycle + precision-ag monetization
  ],
  fcfMargin: [
    [0.09, 0.10, 0.10, 0.10, 0.10],
    [0.10, 0.15, 0.15, 0.15, 0.15],   // FY27 cut: operating cash flow guide $4.5-5.5B is only ~11.5% of sales before capex
    [0.11, 0.17, 0.18, 0.18, 0.18],
  ],
  exitMultiple: [12, 16, 17.5],
  desc: [
    'The trough extends past 2027: commodity price weakness and farm-credit stress delay the rebound. EPS compounds only ~3% from the $18.00 FY27 guide midpoint and the multiple compresses to ~14x. 5yr target {target} ({cagr} annualized).',
    'FY26 earned $17.95 a share and FY27 is guided to only about the same: large ag sales recover 5-15%, but pension costs and the end of tariff refunds absorb the gain. The real rebound comes later; EPS compounds ~12% from $18.00 with the multiple normalizing to ~20x. 5yr target {target} ({cagr} annualized) — the recovery is largely priced.',
    'Strong agro supercycle return with precision ag / autonomy monetization driving margin expansion; EPS ~16% CAGR at a ~24x exit. 5yr target {target} ({cagr} annualized).',
  ],

  bbRate: [0.005, 0.015, 0.02],
  ebitdaProxy: [0.15, 0.22, 0.28],
  debtSafety: {
    netDebt: 60753,
    ebitda: 8500,
    capexToOcf: 0.27,
    interestCoverage: 3.4,
    altmanZ: 2.5,
    fy: 'FY25',
    note: '~$45B of gross debt sits in John Deere Financial (equipment financing arm), inflating the ratio vs pure machinery operations. Even adjusted, equipment-only leverage is elevated in a down-cycle. High leverage on a commodity-cycle business amplifies downside risk.',
  },
});
