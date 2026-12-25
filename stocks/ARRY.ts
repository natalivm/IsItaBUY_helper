import { defineStock } from './defineStock';

export const ARRY = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  ticker: 'ARRY',
  name: 'Array Technologies',
  sector: 'Solar / Industrial Equipment',
  themeColor: '#f59e0b',
  currentPrice: 3.86,
  fairPriceRange: '$7.95 avg',  // 20 analysts, MarketBeat, Nov 30 2026
  shares0: 155,        // Q3 2026 diluted 155.1M (adjusted EPS basis)
  rev25: 1280,         // FY2025; FY26 guide $1.34-1.40B (cut at Q3 from $1.4-1.5B); pre-Q3 FY27E consensus $1.62B
  fcfMargin25: 0.063,
  taxRate: 0.22,
  cash: 143,           // Sep 30 2026 (after $161M for AWM)
  debt: 1172,          // Sep 30 2026: $662M debt + $510M Series A perpetual preferred (liquidation pref., senior to common — treated as debt; previously ignored)
  beta: 1.90,
  costDebt: 0.065,
  rsRating: 3,          // IBD RS per user, 10/10/2026 (was 58) — ~-30% since July
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  ratingOverride: 'HOLD',  // Q2 2026: model screens STRONG BUY (~5× EPS, base DCF ~$16) but the bear case wipes out the common entirely once the $506M preferred + $658M debt are counted — a binary bet on solar policy (OBBBA credit changes) with a stockholders' deficit and RS 3. Speculative: HOLD until policy clarity or momentum returns.
  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Guidance cut. Revenue $330M (-16% y/y), adj. GM 22.8% (28.1%), adj. EBITDA $32M
  // (vs $72M), adj. EPS $0.06, GAAP -$0.05; FCF -$1M; $10.9M provision on non-trade
  // receivables. Revenue beat, EPS missed. Record $2.6B orderbook (+42%), TTM
  // book-to-bill 1.6x.
  // FY26 GUIDE CUT: revenue $1.34-1.40B (from $1.4-1.5B), adj. EBITDA $190-210M (from
  // $210-230M), adj. EPS $0.57-0.69 (from $0.68-0.75), adj. GM ~27%. Management blames
  // delivery timing, not demand. Q4 needs $445-505M, a ~44% jump on Q3 at midpoint.
  // AWM CLOSED ($161M cash): wire management, entry into storage and data centers.
  // Cash $143M vs $662M debt + $510M preferred; stockholders' deficit $(208)M.
  // SAME DAY: ALL-STOCK MERGER WITH SHOALS. 1.6931 Array shares per Shoals share, so Shoals
  // holders get ~65% and Array holders ~35%; Shoals CEO Brandon Moss runs it. Close expected
  // Q1 2027, needs both shareholder votes. Preferred: $161.3M redeemed at 93% within 90 days,
  // $156.3M more at 96% over three years, no new debt. >$100M of synergies by year three.
  // Combined net debt 2.6x at YE26, <2x by YE27; preliminary 2027 revenue $2.2-2.4B, adj.
  // EBITDA $410-480M incl. synergies. The model here is still Array ALONE.
  // BEAR POINT: half the cash went on AWM just as margins fell and deliveries slipped.
  // CALL (transcript): 330bps of the margin drop was a reserve against one supplier for 45X tax-
  // credit rebates; 9M adj. GM is 27.8%. AWM added one month (Q3 ex-AWM $321M). An analyst
  // called the ~$30M of cash left after the merger thin for its size; the CFO said the lenders
  // would be asked for more liquidity after close.
  // MODEL: FY26 revGrowth [10,13,16] -> [5,7,9]% (new guide low / mid / high); cash,
  // debt, shares to Sep 30. Analyst targets are post-print (MarketBeat, Nov 30).
  // Sources: Array 8-K + merger release (Nov 4); Benzinga transcript; 247wallst (consensus).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $342M (-6% y/y, +53% q/q incl. APA Solar); adj. GM 30.8%; adj.
  // EBITDA $63M; adj. EPS $0.24 (GAAP $0.05). FCF $114M (YTD $77M). Record
  // $2.5B orderbook (+37%), TTM book-to-bill 1.5x. Cash $307M vs $658M debt
  // PLUS $506M Series A perpetual preferred (liquidation preference) →
  // stockholders' deficit $(202)M. FY26 GUIDE: revenue $1.4-1.5B (unch.),
  // adj. GM 27-28% (H2 margins step down after one-time H1 benefits), adj.
  // EBITDA $210-230M (low end raised), adj. EPS $0.68-0.75. Q3 revenue
  // $310-330M. AWM acquisition closing Q3. Risks flagged: tariffs/domestic
  // content, OBBBA energy-credit changes, permitting delays pushing revenue
  // into 2027. Street: Buy (24), PT $4-13 (median $7.50); FY26E EPS $0.74,
  // FY27E $0.92. Stock $3.68 (~5× FY26E EPS, RS 3) — the market is pricing
  // policy risk + the preferred/debt stack ahead of common equity.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetAvg: 7.95, targetLow: 4, targetHigh: 19, numAnalysts: 20, asOf: 'Nov 30, 2026' },  // MarketBeat, 10 Buy / 10 Hold; range $4-19, after the latest report. Before it: $4-13, median $7.5
  revGrowth: [
    [0.05, -0.05, -0.05, 0.00, -0.02],  // Bear: FY26 at low end of cut guide ($1.34B); policy/credit changes cut 2027-28 demand
    [0.07, 0.12, 0.06, 0.04, 0.03],     // Base: FY26 ≈ $1.37B guide mid, FY27 picks up delayed projects + AWM, then normalizes
    [0.09, 0.15, 0.10, 0.08, 0.06],     // Bull: orderbook converts fast, AWM/APA synergies
  ],
  fcfMargin: [
    [0.05, 0.05, 0.04, 0.04, 0.04],
    [0.06, 0.07, 0.08, 0.09, 0.10],
    [0.08, 0.10, 0.12, 0.13, 0.14],
  ],
  exitMultiple: [7, 9.5, 12],
  ebitdaProxy: [0.08, 0.13, 0.16],

  debtSafety: {
    netDebt: 519,          // Sep 30 2026: $662M debt − $143M cash (excludes the $510M preferred)
    ebitda: 200,           // FY26 adj. EBITDA guide midpoint ($190-210M, cut at Q3)
    capexToOcf: 0.15,      // approx.
    interestCoverage: 3,   // approx. — not verified
    altmanZ: 1.5,          // approx. — stockholders' deficit makes Z weak
    fy: 'FY26E',
    note: 'Net debt rose to ~2.6× EBITDA after the AWM purchase and the guidance cut; add the $510M perpetual preferred and the senior claims reach ~5.1× EBITDA with a stockholders\' deficit. Step-3 fields approximate.',
  },
  desc: [
    'Solar cycle weakens on policy/credit changes, the project delays behind the Q3 2026 guidance cut become cancellations, pricing pressure eats margins, FCF stays weak; the debt + preferred stack absorbs most enterprise value. 5yr target {target} ({cagr} annualized). Prob ~25%.',
    'Record $2.6B orderbook converts, but later than planned after 2026 guidance was cut; gross margin settles ~28%, FCF conversion mediocre, growth normalizes. This values Array on its own: if the all-stock Shoals merger closes (expected early 2027), current holders keep about a third of a larger company that starts paying down the preferred. 5yr target {target} ({cagr} annualized). Prob ~50%.',
    'Share gains hold, delayed projects land in 2027, APA/AWM and the pending all-stock Shoals merger deliver synergies, software/services grow, EBITDA margin mid-teens. 5yr target {target} ({cagr} annualized). Prob ~25%.',
  ],

  termGrowth: [0.010, 0.020, 0.025],
  waccAdj: [0.015, 0.005, -0.005],

  bullMaOptVal: 6.80 * 153 * 0.07,

  driverOverrides: [
    {
      bbRate: 0.003,
    },
    {
      bbRate: 0.01,
    },
    {
      bbRate: 0.02,
    },
  ],
});
