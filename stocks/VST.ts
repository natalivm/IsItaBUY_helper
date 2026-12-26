import { defineStock } from './defineStock';

export const VST = defineStock({
  ticker: 'VST',
  name: 'Vistra Corp',
  sector: 'Utilities / Power',
  themeColor: '#facc15',
  currentPrice: 148.74,
  fairPriceRange: '$106 - $270',  // stockanalysis.com analyst target range (Dec 7 2026)
  shares0: 339,        // Nov 2 2026 (Q3 release)
  rev25: 17740,        // FY2025A (was 19,600); revGrowth[0] = FY26 (consensus $22.5B, +27% incl. Lotus plants), FY27E $24.1B (+7%)
  fcfMargin25: 0.157,
  taxRate: 0.21,
  cash: 435,           // Jun 2026 (stockanalysis), kept with the matching debt: Sep 30 cash was $2.74B but pre-funded Cogentrix, and the release gives no total debt
  debt: 20510,
  beta: 1.43,
  costDebt: 0.056,
  modelType: 'EPS_PE',
  baseEps: 8.7,        // FY26E adj. EPS consensus (stockanalysis, Dec 7 2026; range $7.68-9.24). Was $8.78 pre-Q3; FY27E $10.42 is from Oct 7 (paywalled since). Prior $10.0 was above the FY26 consensus.
  rsRating: 82,  // estimated by rs_rating.py, 2026-12-24 (IBD 77 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  // Q3 2026 UPDATE (Nov 6, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $6,347M (vs $4,971M), GAAP NI $1,140M (vs $652M; includes a $559M
  // unrealized hedge gain), ongoing ops adj. EBITDA $2,378M (vs $1,581M, +50%).
  // FY26 guide narrowed with a higher midpoint: adj. EBITDA $7.1-7.5B (from
  // $6.8-7.6B), adj. FCFbG $4.3-4.7B (from $3.925-4.725B). 2027 GUIDE INITIATED:
  // adj. EBITDA $7.7-8.5B, adj. FCFbG $4.3-5.1B. Cogentrix (~5,500 MW gas) CLOSED in
  // October. New 20-year, 207 MW PPA at Odessa. Hedged ~100% of 2026, ~98% of 2027,
  // ~78% of 2028. $1.5B more buybacks authorized (~$2.5B left through 2028); ~339M
  // shares, ~30% fewer than Nov 2021.
  // BEAR POINT: 2027 FCFbG midpoint ($4.7B) is only ~4% above 2026's, and Texas: management
  // trimmed its ERCOT load-growth view to 4-6% through 2030 (from at least 5-6%) and conceded
  // slower hookups; data-center moratorium talk and an ERCOT audit weigh on the stock.
  // CALL (full transcript): Cogentrix adds high single digits to FCF/share near term and
  // double digits from 2029. FCF/share ~$14 in 2027 (from ~$10.50 in 2025), then ~70% growth
  // to ~$24 by 2030; the CFO said that uses market curves with no ERCOT price recovery, but
  // ~$2B a year of unallocated cash is modelled as buybacks. Pro forma leverage ~2.8x.
  // Beaver Valley and the second Comanche Peak tranche are still uncontracted. The CEO
  // called a Texas data-center moratorium unlikely; on-site construction at Comanche Peak
  // has started.
  // A recap put the earlier 2027 FCF/share figure at ~$16; near-term ERCOT prices are
  // weaker.
  // MODEL: baseEps 8.78 -> 8.70 (Dec consensus); no scenario change; 2027 EBITDA mid $8.1B is +11% on 2026,
  // in line with the 12% base path.
  // Street (Dec 7): Strong Buy (25), PT $106-270 (median $191, was $211); FY26E EPS $8.70.
  // Sources: Vistra Q3 2026 release; Motley Fool transcript; Earnings Whispers recap;
  // stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 7, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Ongoing ops adj. EBITDA $1,767M (vs $1,349M; higher realized prices +
  // Lotus plants), GAAP NI $305M. FY26 guide REAFFIRMED: adj. EBITDA
  // $6.8-7.6B (tracking at/above midpoint), adj. FCFbG $3.925-4.725B. 2027
  // opportunity range $7.4-7.8B midpoint ex-Cogentrix and ex-Meta PPA
  // (Meta nuclear deal could add ~$700M). FERC approved Cogentrix; updated
  // guidance after close. Hedged ~100% of 2026, ~94% of 2027, ~72% of 2028.
  // Street: Strong Buy (21), PT $106-305 (median $211); FY26E EPS $8.78,
  // FY27E $10.42. Stock $161.48 (~18× FY26E), down ~22% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Strong Buy', targetLow: 106, targetMedian: 191, targetHigh: 270, numAnalysts: 25 },  // stockanalysis.com (Dec 7 2026)
  revGrowth: [
    [0.20, 0.02, 0.03, 0.03, 0.03],   // Bear: FY26 below consensus, power prices soften
    [0.26, 0.07, 0.07, 0.06, 0.06],   // Base: FY26 ≈ $22.4B, FY27 ≈ consensus, then contracted growth
    [0.28, 0.12, 0.10, 0.09, 0.08],   // Bull: Cogentrix + Meta PPA + tight markets
  ],
  fcfMargin: [
    [0.14, 0.14, 0.14, 0.13, 0.13],
    [0.16, 0.17, 0.18, 0.19, 0.20],
    [0.17, 0.19, 0.21, 0.23, 0.24],
  ],
  exitMultiple: [10, 13, 16],
  bbRate: [0.015, 0.022, 0.03],

  epsCagr: [5, 12, 18],
  exitPE: [14, 17, 20],
  prob: [15, 45, 40],

  desc: [
    'Power prices crash, Texas data-center load arrives late and Cogentrix integration disappoints. Contracted nuclear PPAs provide a floor, but ~50% merchant exposure bleeds earnings. ' +
      'Earnings grow at only 5% annually from the FY26E $8.70 and the multiple compresses to 14x. 5yr target {target} ({cagr} annualized).',
    'Power prices normalize in a stable range. Cogentrix, closed in October 2026, delivers the high-single-digit cash-flow accretion management expects and 2027 EBITDA lands inside the $7.7-8.5B guide, with long-term PPAs pushing more of EBITDA into contracted/stable sources. ' +
      'Earnings compound at 12% with a 17x exit on improved visibility; buybacks at ~$1B/yr remain a core per-share driver. 5yr target {target} ({cagr} annualized).',
    'Tight power markets amplify contracted earnings through 2027–28 data center ramp. All remaining PPAs (Beaver Valley, Comanche Peak uprate) get signed. ' +
      'Cogentrix accretion climbs into double digits. Cash deployed to buybacks drives AFCF/share toward $22–25 by 2030 as guided. ' +
      'Market re-rates to 20x on contracted earnings quality. 5yr target {target} ({cagr} annualized).',
  ],

  bullMaOptVal: 158.00 * 339.0 * 0.07,
  debtSafety: {
    netDebt: 20075,        // Jun 2026 (stockanalysis): ~$20.5B debt − ~$0.4B cash (post-Lotus)
    ebitda: 6650,          // TTM EBITDA (FY26 guide $6.8-7.6B)
    capexToOcf: 0.42,
    interestCoverage: 3.5,
    altmanZ: 2.1,
    fy: 'TTM Q2 2026',
    note: 'High leverage is structural for power generation — capital-intensive assets (nuclear, gas) are debt-financed against long-term contracted cash flows. CapEx/OCF fails the asset-light test by design. Monitor whether contracted PPA coverage remains sufficient to service debt through the data center ramp.',
  },
});
