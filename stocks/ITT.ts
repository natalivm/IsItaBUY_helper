import { defineStock } from './defineStock';

export const ITT = defineStock({
  ticker: 'ITT',
  name: 'ITT Inc.',
  sector: 'Diversified Industrials',
  themeColor: '#3b82f6',
  currentPrice: 231.73,
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$258.60 avg',  // MarketBeat, Dec 6 2026
  shares0: 89.2,       // outstanding, Oct 3 2026 (8-K) — up after shares issued for SPX FLOW
  rev25: 3940,         // FY2025A; revGrowth[0] = FY26 (guide +41-43%: SPX FLOW + organic +7-9%), FY27E $6.02B (+9%)
  fcfMargin25: 0.141,
  taxRate: 0.21,
  cash: 558,           // Oct 3 2026 (8-K)
  debt: 3513,          // Oct 3 2026 (8-K): $707M short-term + $2,806M long-term
  beta: 1.35,
  costDebt: 0.045,
  rsRating: 93,  // estimated by rs_rating.py, 2026-12-24 (IBD 89 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1,441M (+44%; organic +7.6%, slower than Q2's +13%), orders
  // $1,563M (+58%; organic +20.5%), book-to-bill 1.08x. Adj. EPS $2.26 (+20%),
  // GAAP $1.38 (-15%) on deal costs. Adj. op margin 21.0%, a company first.
  // Flow +6.0% organic, 22.4% adj. margin; Motion +1.8%; Connect & Control
  // +18.6% organic. FCF $464M in nine months (+26%). Debt $3.51B, cash $558M.
  // FY26 GUIDE RAISED: adj. EPS $8.54-8.62 (from $8.12-8.32), organic +7-9%,
  // total revenue +41-43%, FCF $600-620M, adj. op margin 20.2-21.0%.
  // Call (prepared remarks): Connect & Control organic orders +55% on aerospace
  // and defense share gains, kSARIA orders +146% on submarine, tactical radio
  // and F-35 awards; the CFO is interim. The Q&A was behind a login, so no 2027
  // view was read. Bear point: organic sales slowed, and Motion barely grows.
  // Model: FY26 growth and FCF margin moved to the raised guide; cash, debt and
  // shares updated. Post-print average target $258.60 (Dec 6); the EPS consensus
  // on file (Sep 30) predates the raise.
  // Sources: SEC 8-K; StatementDog transcript (partial); stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 6, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue ~$1.5B (+51%; organic +13%), orders +53% (organic +13%), book-
  // to-bill 1.1x; Flow organic +21%. Adj. EPS $2.08 (+18%, beat ~$1.93);
  // GAAP $0.95 on deal costs. Adj. op margin 20.0%. FY26 GUIDE RAISED: adj.
  // EPS $8.12-8.32, organic growth +5-8%, adj. op margin ~20.5%, FCF ~$565M.
  // SPX FLOW synergies ahead of plan; leverage ~2.5x after $124M paydown.
  // Street: Strong Buy (14), PT $175-285 (median $265); FY26E rev $5.52B /
  // EPS $8.26, FY27E $6.02B / $9.61. Stock $201.37 (~24× FY26E).
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetAvg: 258.6, asOf: 'Dec 6, 2026' },  // MarketBeat; 9 Buy / 1 Hold on Dec 3. Before the latest report: $175-285, median $265
  revGrowth: [
    [0.41, 0.04, 0.04, 0.03, 0.03],   // Bear: FY26 incl. SPX FLOW, then industrial cycle turns
    [0.42, 0.09, 0.08, 0.07, 0.06],   // Base: FY26 ≈ guide mid, ~$5.59B (SPX FLOW consolidated), FY27 ≈ consensus
    [0.43, 0.12, 0.11, 0.10, 0.09],   // Bull: synergies + energy transition + share gains
  ],
  fcfMargin: [
    [0.09, 0.10, 0.10, 0.11, 0.11],       // Bear: integration friction
    [0.11, 0.12, 0.13, 0.135, 0.14],      // Base: FY26 ~11% (guide $600-620M incl. one-time deal costs), then normalizes
    [0.115, 0.13, 0.145, 0.155, 0.165],    // Bull: aftermarket mix + synergies
  ],
  ebitdaProxy: [0.20, 0.23, 0.25],        // Adj. op margin ~20.5% (FY26 guide) + D&A
  exitMultiple: [12, 16, 19],
  desc: [
    'SPX FLOW integration encounters margin dilution and cross-sell synergies fall short. Organic sales growth, already slower in Q3 2026, stalls as the industrial cycle turns down. ' +
      'Acquisition debt limits capital flexibility while FCF margins stall near ~11%. Market re-rates to 12x EBITDA as a leveraged industrial with uncertain payback. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 set the tone: a record 21% adjusted margin, organic orders up 20% and a third guidance raise. Cross-sell synergies and 43% aftermarket mix sustain mid-to-high single-digit organic growth. Energy transition demand (cryogenic pumps for LNG/hydrogen) provides secular tailwind. ' +
      'FCF margins climb back toward ~14% as integration completes and deal costs roll off; valued at 16x EBITDA as a quality industrial compounder with global top-3 flow positioning. 5yr target {target} ({cagr} annualized).',
    'Full SPX FLOW synergy capture accelerates revenue to low-teens growth. Energy transition + industrial AI (predictive maintenance) expand addressable market beyond legacy flow. ' +
      'Aftermarket mix drives FCF margins toward ~16%. De-leveraging restores capital return capacity. Market re-rates to 19x EBITDA as a global flow solutions platform with secular tailwinds. 5yr target {target} ({cagr} annualized).',
  ],

  bullMaOptVal: 186 * 86 * 0.07,

  debtSafety: {
    netDebt: 2955,         // Oct 3 2026 (8-K): $3,513M debt − $558M cash
    ebitda: 1285,          // FY26E adj. EBITDA approx. (~23% × $5.59B)
    capexToOcf: 0.15,      // approximate
    interestCoverage: 6,   // approximate
    altmanZ: 3.2,          // approximate
    fy: 'FY26E',
    note: '~2.3× EBITDA after the SPX FLOW deal, down from ~2.5× at mid-year → step 3; asset-light with adequate coverage → YELLOW on estimated inputs. Deleveraging is under way.',
  },
});
