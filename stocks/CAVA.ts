import { defineStock } from './defineStock';

export const CAVA = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-02-23',  // estimated (unusualwhales); not company-confirmed
  ticker: 'CAVA',
  name: 'CAVA Group, Inc.',
  sector: 'Restaurants · Fast-Casual · Mediterranean',
  themeColor: '#c8553d',
  currentPrice: 54.37,
  fairPriceRange: '$18 - $110',  // stockanalysis.com analyst target range, Oct 8 2026
  shares0: 118,
  rev25: 1180,         // FY2025 revenue $1.18B (was mis-set to $1.08B); FY26E consensus $1.50B (+27%), FY27E $1.82B (+21%)
  fcfMargin25: 0.022,  // FY25 FCF $26M
  taxRate: 0.27,
  cash: 428,           // Oct 4 2026 cash + investments (8-K)
  debt: 0,
  beta: 1.50,
  costDebt: 0,
  modelType: 'EPS_PE',
  baseEps: 0.52,       // FY2026E EPS — S&P consensus via Simply Wall St (Dec 16 2026, 27 analysts, range $0.50-0.56; FY27E $0.71, +37%); MarketBeat has $0.53. Was $0.55 (Oct 8) before the Q3 miss. FY25 EPS $0.54 (flattered by a low tax rate; FY26 absorbs tax normalization).
  rsRating: 16,         // IBD RS per user, 10/10/2026 (was 76) — ~$73 (Aug 19) → $53.64
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  // ratingOverride 'OVERVALUED' removed at Q2 2026 review: its premise ("spot ~30% above base case") no longer holds —
  // after the slide to ~$54 the base case sits above spot. RS 16 already disables the quality boost, so the model rates honestly.

  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // A narrow miss and a slowdown; the stock fell ~11% on it. Revenue $356.4M
  // ($358.4M consensus; CAVA revenue +22.1%), same-restaurant sales +3.1% (Q2
  // was +9.0%), all price and mix with traffic only slightly positive.
  // Produce-safety worries (cyclospora) cost ~150bps. Restaurant-level margin
  // 23.4% vs 24.6% on wages, the added assistant-manager role and delivery
  // mix. Adj. EBITDA $42.3M (+5.7%), net income $13.2M (vs $14.7M), EPS $0.11
  // vs $0.12 expected. 24 net new units: 500 restaurants (+20.5%). Cash and
  // investments $428M, no debt. FY26 GUIDE: SRS raised to +6-7% (from
  // 4.5-6.5%), openings 76-78, adj. EBITDA narrowed to $184-189M, restaurant
  // margin top end cut to 24.0%, pre-opening cost up to $28.5-29.5M. CALL
  // (transcript read to partway through the Q&A): comps strengthened exiting
  // the quarter and into Q4, but no figure given; 2027 unit growth of at
  // least 16%; labor investment continues into 2027. BEAR POINT: the raised
  // SRS guide still implies roughly +1.5-6% in Q4, and profit is growing far
  // slower than units. Street: MarketBeat Moderate Buy, average PT ~$83 (Dec
  // 24); FY26E EPS $0.52, FY27E $0.71 / rev $1.8B (S&P via Simply Wall St,
  // Dec 16). MODEL: baseEps $0.55 to $0.52; growth and multiples unchanged.
  // Sources: 8-K press release, bullfincher transcript, Simply Wall St,
  // MarketBeat, stockstory.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 11, 2026) — first data review since Q4 FY25
  // ─────────────────────────────────────────────────────────────────────────
  // Beat. Revenue $365.4M (+31.3%) vs $360.5M consensus. Same-restaurant
  // sales +9.0% (vs 7.6% consensus) incl. traffic +5.3%. Restaurant-level
  // margin 25.7%. Adj. EBITDA $54.7M (+30%); net income $23.0M (vs $18.4M).
  // 17 net new units → 476 (+19.6%). July cyclospora scare (Taylor Farms
  // iceberg lettuce — CAVA doesn't use it or the supplier) still dented
  // sales; comps dipped to ~flat then recovered to mid-single digits by
  // quarter-end. FY26 GUIDE HELD: SRS +4.5-6.5% (low end implies slightly
  // negative H2 comps), 75-77 openings, adj. EBITDA $181-191M. Stock
  // ~$73 (Aug 19) → $53.64 (Oct 9); cause of the Sep-Oct slide not
  // confirmed here. Street: Buy (28), PT $18-110 (median $85); FY26E EPS
  // $0.55 / rev $1.50B, FY27E $0.75 / $1.82B. ~98× FY26E / ~72× FY27E.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [13, 27, 37],
  exitPE: [25, 35, 50],
  prob: [30, 40, 30],


  analystConsensus: { rating: 'Buy', targetLow: 18, targetMedian: 85, targetHigh: 110, numAnalysts: 28 },  // stockanalysis.com, Oct 8 2026 — pre-Q3; post-print range not found (MarketBeat average $83, Dec 24)
  revGrowth: [
    [0.24, 0.12, 0.10, 0.08, 0.06],   // Bear: FY26 ~locked by H1; comps turn negative, unit growth slows
    [0.26, 0.20, 0.15, 0.12, 0.10],   // Base (+1%/yr revPrem): FY26/FY27 ≈ consensus $1.50B / $1.82B
    [0.27, 0.24, 0.20, 0.18, 0.16],   // Bull (+2%/yr revPrem): unit growth accelerates, catering adds
  ],
  fcfMargin: [
    [0.025, 0.025, 0.03, 0.03, 0.03],
    [0.027, 0.035, 0.045, 0.055, 0.07],
    [0.03, 0.045, 0.06, 0.08, 0.10],
  ],
  exitMultiple: [15, 25, 35],
  desc: [
    'The Q3 2026 slowdown (comps +3.1%, traffic barely positive) persists as the younger demo pulls back and food-safety scares linger. ' +
      'New-market productivity slips, tax normalization caps EPS, and salmon/AGM investments add cost without payback. EPS compounds only ~13% from the $0.52 FY26E base and the multiple compresses to 25x. ' +
      '5yr target {target} ({cagr} annualized). A good business at a price that still assumes too much.',
    'Unit expansion continues at 75+/yr (500 units at Q3 2026, at least 16% unit growth planned for 2027), driving ~20%+ revenue growth; comps settle in the low-to-mid single digits after the cyclospora dip. ' +
      'Restaurant-level margins hold near 24%. EPS compounds ~27% from $0.52 as tax normalization laps, while the multiple falls to ~35x. ' +
      '5yr target {target} ({cagr} annualized) — a good business, but the price already pays for much of the growth.',
    'Comps re-accelerate above 5%, catering launches successfully, unit growth heads toward 100+/yr on the path to 1,000 restaurants by 2032, and brand awareness climbs. ' +
      'EPS compounds ~37% and the market re-rates CAVA as a proven restaurant compounder at 50x. 5yr target {target} ({cagr} annualized).',
  ],
  thesis: [
    'Bear mechanics: CAVA still trades at a very high multiple of FY26E EPS that is itself depressed by tax normalization. Q3 comps slowed to +3.1% with traffic barely positive, restaurant margins fell on labor cost, and FCF is consumed by expansion capex. ' +
      'If comps stay soft and the multiple compresses toward 25x, {target} from {spot} is a steep loss.',
    'The concept still travels: units +20%, zero debt and over $400M of cash and investments. But Q3 showed the cost of growth, with revenue up ~22% and adj. EBITDA up only ~6%. ' +
      'At {spot} against $0.52 of FY26E EPS there is little room for another soft quarter. Watch Q4 comps, traffic and labor leverage.',
    'Bull: salmon, catering and loyalty drive comps above 5%, unit growth sustains 75-100/yr and margins expand on leverage. ' +
      'Requires macro normalization, no further food-safety shocks and sustained new-market success — then {target} is reachable from {spot}.',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  waccAdj: [0.015, 0, -0.01],
  bbRate: [0, 0.002, 0.005],
  ebitdaProxy: [0.06, 0.10, 0.14],

  debtSafety: {
    netDebt: -428,         // zero debt; cash + investments at Oct 4 2026
    ebitda: 186.5,         // FY26 adj. EBITDA guide midpoint ($184-189M)
    fy: 'FY26E',
    note: 'GREEN by Step 1 — no debt, net cash. Lease obligations not included.',
  },
  bullMaOptVal: false,

  driverOverrides: [
    {
      bbRate: 0,
    },
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.01, 0.01, 0.01],
      bbRate: 0.002,
    },
    {
      revPrem: [0.02, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.02],
      bbRate: 0.005,
    },
  ],
});
