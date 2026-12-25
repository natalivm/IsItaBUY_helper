import { defineStock } from './defineStock';

export const TLN = defineStock({
  ticker: 'TLN',
  name: 'Talen Energy',
  sector: 'Power',
  themeColor: '#3b82f6',
  updatedOn: '12/25',
  currentPrice: 439.32,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$458.14 avg',  // MarketBeat consensus, Dec 5 2026
  shares0: 43.5,   // 47.32M at Sep 30 2026 less ~3.8M received Oct 1 under the $1.5B accelerated buyback
  rev25: 2630,     // FY2025A (was 2,430); revGrowth[0] = FY26 (consensus $4.53B, +72% with ECP + Cornerstone plants), FY27E $5.24B
  fcfMargin25: 0.20,
  taxRate: 0.21,
  cash: 335,       // Sep 30 2026
  debt: 9569,      // Sep 30 2026 ($9,540M long-term + $29M current); pre-acquisition debt + ECP and Cornerstone financing
  beta: 1.0,       // Elevated post-acquisition leverage raises equity beta from 0.85
  costDebt: 0.07,
  modelType: 'EPS_PE',
  baseEps: 26.6,    // FY26 adj. FCF/share: guide $1.225-1.325B (midpoint unchanged at Q3) / ~47.9M shares, i.e. before the Oct 2026 accelerated buyback. 2027 guide $1.50-1.75B is ~$37 on ~43.5M shares. Mgmt targets ~$37 (FY27) and ~$48 (FY28) FCF/share. Street FY26E adj. EPS $22.26. Prior $10.50 was pre-ECP/Cornerstone. GAAP is distorted by hedging marks.
  rsRating: 52,     // IBD RS per user, 10/11/2026 (was 72)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Nov 3, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1,327M (vs $812M), adj. EBITDA $669M, adj. FCF $433M, GAAP NI $138M.
  // FY26: adj. EBITDA $2,050-2,200M, adj. FCF $1,225-1,325M (midpoints unchanged).
  // 2027 GUIDE INTRODUCED: adj. EBITDA $2,500-2,850M, adj. FCF $1,500-1,750M (~$37
  // a share on ~43.5M shares, our arithmetic, matching the earlier ~$37 target).
  // Sold rights to ~$1.5B of 2027/28 and 2028/29 PJM capacity revenue for $1.3B net
  // (Oct 1) to fund a $1.5B accelerated buyback; ~3.8M shares received so far. Buyback
  // program upsized to $3.0B through 2028 (~$1.5B left); $204M bought in Q3.
  // Hedged ~80% of Q4 2026, ~70% of 2027, ~35% of 2028. Leverage target 3.5x.
  // BEAR POINT: the buyback was paid for with future capacity revenue, on a balance
  // sheet with ~$9.2B of net debt, and 2028 is mostly unhedged.
  // CALL (full transcript): management's 2027 FCF/share is ~$38 on ~42.9M shares after the
  // buyback. $48 midpoint for 2028 (raised ~20% in a quarter) and $46-50 for 2029, or ~$53
  // and $56-60 with capital returns, so 2029 is flat without repurchases. None of it needs
  // new data-center contracts. Amazon's minimum reaches 840 MW in 2029; speeding it up a
  // year adds ~$2 a share. ~70% of FCF goes to holders. Leverage is back at 3.5x in 2H 2027.
  // On non-nuclear data-center deals the CEO said only "they're coming".
  // Analysts pressed on the widening price gap in its PPL zone (each $5/MWh is ~$5 a share).
  // MODEL: shares0 47.91 -> 43.5; cash / debt to Sep 30. baseEps stays on FY26 until
  // the year is reported; epsCagr held as a deliberate haircut to the 2027 guide.
  // Average target refreshed Dec 5; the range below predates Q3. Sources: Talen 8-K (Nov 3); Motley Fool transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $747M (vs $630M), adj. EBITDA $374M, adj. FCF $212M; GAAP net
  // loss $92M (derivative marks + interest). FY26 GUIDE RAISED: adj. EBITDA
  // $2,025-2,225M, adj. FCF $1,200-1,350M (Cornerstone acquisition — three
  // plants closed June 2026 — plus stronger markets). Mgmt: FCF/share ~$37
  // (2027) and ~$48 (2028), ≥70% returned via buybacks; $200M repurchased in
  // Q2, $1.7B capacity left through 2028. Street: Buy (17), PT $307-560
  // (median $470); FY26E EPS $22.26, FY27E $30.75. Stock $378.57 (~14×
  // FY26E FCF/share, ~10× mgmt's FY27 target).
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [4, 13, 18],   // FCF/share CAGR from the FY26 $26.6 base — base is a deliberate haircut to mgmt's FY27-28 targets (~$37/$48) for leverage + merchant risk
  exitPE: [10, 14, 18],   // P/FCF exits for a levered IPP (was [13,18,24] on a lower base)
  prob: [25, 50, 25],

  analystConsensus: { rating: 'Buy', targetLow: 307, targetMedian: 470, targetHigh: 560, numAnalysts: 17, asOf: 'Sep 30, 2026' },  // before the latest report. After it: average $458.14 (MarketBeat, Dec 5), rating not found
  revGrowth: [
    [0.55, 0.05, 0.03, 0.03, 0.03],  // Bear: acquisitions consolidate, then PJM reform headwinds + soft power prices
    [0.70, 0.15, 0.08, 0.07, 0.06],  // Base: FY26 ≈ $4.5B with ECP + Cornerstone, FY27 ≈ consensus
    [0.80, 0.22, 0.15, 0.12, 0.10],  // Bull: AI power surge + nuclear co-location premium + hyperscaler deals
  ],
  fcfMargin: [0.16, 0.21, 0.26],
  exitMultiple: [11, 16, 22],
  desc: [
    'Regulatory setback on nuclear co-location and PJM capacity market reforms pressure revenues; gas plant integration disappoints and elevated leverage absorbs cash. The 2027 guide is missed, FCF/share barely grows from the FY26 ~$26.6 and the stock trades at 10x FCF. 5yr target {target} ({cagr} annualized).',
    'ECP and Cornerstone integrate on schedule and the $1.5B accelerated buyback shrinks the share count, but after a strong 2027 (guided adj. FCF $1.50-1.75B) FCF/share lands well short of management\'s FY28 target; growth averages ~13% and the market pays 14x FCF. 5yr target {target} ({cagr} annualized).',
    'AI-driven electricity demand lifts PJM capacity prices and the Susquehanna co-location model expands to more hyperscaler deals; management\'s FCF/share targets are met and exceeded and the stock re-rates to 18x. 5yr target {target} ({cagr} annualized).',
  ],
  debtSafety: {
    netDebt: 9234,         // Sep 30 2026: $9.57B debt − $0.34B cash
    ebitda: 2125,          // FY26 adj. EBITDA guide midpoint ($2,050-2,200M, incl. acquired plants)
    capexToOcf: 0.44,
    interestCoverage: 2.6,  // est. EBIT ~$1.7B / ~$650M interest — approximate
    altmanZ: 1.6,
    fy: 'FY26E',
    note: '~4.3× FY26E EBITDA (was ~9.6× on the pre-acquisition FY25 base) with thin interest coverage → RED. Leverage should fall as acquired EBITDA comes in (management targets 3.5×), but the thesis still depends on sustained PJM pricing; if capacity prices disappoint, this balance sheet is the weak point.',
  },
});
