import { defineStock } from './defineStock';

export const DAVE = defineStock({
  ticker: 'DAVE',
  name: 'Dave Inc.',
  sector: 'FinTech / Neobank & Cash Advance',
  themeColor: '#16a34a',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 216.69,
  fairPriceRange: '$410.93 avg',  // 20 analysts, MarketBeat, Dec 3 2026
  shares0: 12.76,         // Q3 2026 basic weighted 12.76M (diluted 13.92M); — $231.73M repurchased LTM ($195M in Q1 2026 alone); float only ~9.8M; $300M authorization ($88M left at Sep 30 2026)
  rev25: 554.18,          // FY2025 total revenue $554.18M (+60% YoY); TTM $604.62M (TIKR)
  fcfMargin25: 0.30,      // FY2025 net margin ~35% (NI $195.87M / rev $554.18M); FY25 FCF margin actually ~52% — held conservative
  taxRate: 0.25,          // Normalizing UP — FY2025 booked a tax BENEFIT (eff. rate −16.6%, DTA release); a full cash-tax rate resumes as DTAs exhaust
  cash: 315,             // Sep 30 2026: $315.1M cash, restricted cash & investments
  debt: 268.5,          // Sep 30 2026: $193.5M convertible notes (net) + $75M Victory Park facility, which was fully repaid in early Oct 2026. Excludes ~$159M of Coastal Community Bank receivable funding; (prior: ~$268M TIKR LTM incl a $175M 0% convertible + facility; net debt ~$88M LTM (was net CASH $46M at YE2025 before the convertible raise)
  beta: 2.8,            // Modeled; trailing Finviz beta 3.81 (artifact of the parabolic +6,700% 3-yr move)
  costDebt: 0.04,       // Blended low — the largest tranche is a 0% coupon convertible
  modelType: 'EPS_PE',
  baseEps: 17.55,       // FY2026E adjusted EPS = guide midpoint $17.45-17.65 (raised at Q3 2026 from $17.00-17.50). Prior: $17.25. FY27E was $22.26 before the print; no post-print figure found. ADJUSTED basis — GAAP EPS is distorted by non-cash warrant/earnout fair-value swings (Q2 GAAP $0.49 vs adj $4.12). DCF distorted because the facility funds member cash advances, not corporate operations — neobank/lender => EPS_PE.
  rsRating: 52,  // estimated by rs_rating.py, 2026-12-30 (IBD 82 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',  // CashAI powers underwriting, but the business is consumer cash advances, not an AI beneficiary
  ratingOverride: 'BUY',   // Held at BUY by decision, 10/23/2026. NOTE the direction flipped: this override was
                           // written in Jul 2026 to RAISE a HOLD (upside had compressed to ~6% on a +14% run,
                           // RS was 99 & rising). Both premises are now gone — RS is 82 and falling, and the
                           // pullback to $354.60 reopened base-case upside to ~+82%, so the model reads
                           // STRONG BUY on its own. The override now CAPS the rating instead of lifting it.

  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Fourth raise, but the first quarter where per-share profit did not grow.
  // Revenue $197.7M (+31%); adj. EBITDA $81.5M (+39%, 41% margin vs 44% in Q2);
  // adj. net income $60.3M (-7%); adj. EPS $4.39 (-1% vs $4.45) — an EPS miss
  // per press coverage. GAAP NI $63.8M / $3.30 diluted (vs $92.0M / $6.34).
  // CREDIT / COST: provision $36.6M (vs $29.9M); non-GAAP gross margin 70% (72%
  // in Q2); 28-day DPD 2.09% (vs 2.15% y/y), below 2.00% in September. The CFO
  // expects Q4 DPD under 2.00% and Q4 gross margin above Q2's; marketing spend
  // rose >50%. New members 1.135M (+35%) at a $22 CAC ($19 in Q2); MTMs 3.15M
  // (+18%, definition tightened and recast); ExtraCash originations $2.5B
  // (+23%, from +27%); monetization net of losses 5.2%.
  // Balance sheet: $315M cash & investments vs $193.5M converts; $75M facility
  // repaid in October; receivable funding moving to Coastal (~$159M drawn).
  // FY26 GUIDE: revenue $746-750M (from $725-735M), adj. EBITDA $327-330M (from
  // $315-325M), adj. EPS $17.45-17.65 (from $17.00-17.50). No FY27 guide;
  // broader Dave Flex rollout planned for 2027.
  // MODEL: baseEps 17.25 → 17.55; FY26 revGrowth to the new guide (+35%).
  // epsCagr / exitPE / prob HELD: one flat EPS quarter against raised guidance.
  // analystConsensus is the post-print MarketBeat average (Dec 3); no low / median / high was
  // found. JPMorgan $435 (Nov 5, cut from $480; still Buy), Seaport $382 (Dec 3).
  // Sources: company release (PR Newswire via Morningstar, Nov 4); TradingKey call transcript.
  // CALL (full transcript): the CFO said provisions rose because earlier repayments did not
  // cut final losses as much as forecast, so the model was recalibrated. He blamed slowing
  // ExtraCash origination growth (37%, 27%, 23%) on the old fee cap, now lifted from $15 to
  // $20, not tighter credit, and expects it to re-accelerate; September monetization was
  // ~7%. Guidance implies Q4 revenue of ~$221M and a ~46% EBITDA margin. Dave Flex matters
  // only from 2H 2027. Advances up to $1,000 are in testing.
  // Bear point: the first per-share stall came with a provision miss, acquisition cost rose
  // to $22, and the DOJ case is unresolved.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 5, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Another beat-and-raise (guidance raised again). Revenue $170.8M (+30%);
  // adj. EBITDA $75.5M (+48%, 44% margin); adj. EPS $4.12 (+48%). GAAP NI just
  // $6.7M ($0.49) — non-cash fair-value losses on warrants ($25.6M) and
  // earnouts ($11.3M), plus SBC $16.4M. New members 951K (+32%, CAC $19);
  // MTMs 3.08M (+17%); ExtraCash originations $2.3B (+27%); monetization net
  // of losses 4.8%; 28-day DPD 2.12% (-14bps y/y); provision $28.8M (vs
  // $25.2M). Non-GAAP gross margin 72%. Cash $254M (from $178M at Mar 31)
  // vs $193M converts + $75M facility. Q2 buyback $19.1M ($94.1M left).
  // FY26 GUIDE: revenue $725-735M (from $710-720M; +31-33%), adj. EBITDA
  // $315-325M (from $305-315M), adj. EPS $17.00-17.50 (from $16.25-16.75).
  // Street PTs raised post-print (KBW $490, others $475); consensus Buy, PT
  // $350-500 (median $450). Stock range-bound ~$350-380 since July (RS
  // cooling 92→82). ~21× FY26E adj. EPS. Net: fundamentals keep beating;
  // stock now BELOW the Street target rather than above it.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 410.93, numAnalysts: 20, asOf: 'Dec 3, 2026' },  // MarketBeat, 1 Strong Buy / 15 Buy / 4 Hold. Before the latest report: $350-500, median $450

  epsCagr: [11, 20, 28],
  exitPE: [11, 15, 21],
  prob: [25, 50, 25],

  revGrowth: [
    [0.34, 0.14, 0.10, 0.08, 0.06],   // Bear: FY26 ~locked by 9M; then regulation + consumer stress slow growth
    [0.35, 0.23, 0.19, 0.15, 0.12],   // Base: FY26 at raised guide ($746-750M), then decelerating
    [0.36, 0.30, 0.25, 0.21, 0.17],   // Bull: product expansion + CashAI monetization compounds
  ],
  fcfMargin: [
    [0.24, 0.24, 0.25, 0.25, 0.26],       // Bear: higher loss rates compress margin
    [0.30, 0.31, 0.32, 0.33, 0.33],       // Base: stable low-30s margin
    [0.33, 0.35, 0.37, 0.38, 0.40],       // Bull: operating leverage as platform scales
  ],
  exitMultiple: [11, 15, 21],
  termGrowth: [0.02, 0.03, 0.035],
  waccAdj: [0.02, 0.005, -0.005],
  bbRate: [0.01, 0.025, 0.04],          // Aggressive buybacks — among the fastest share-count reducers
  ebitdaProxy: [0.32, 0.41, 0.48],
  bullMaOptVal: false,

  desc: [
    'Regulatory action against cash-advance economics (FTC/CFPB) forces fee-model changes just as a consumer downturn lifts delinquencies and curbs ExtraCash originations. ' +
      'Competition from Chime, MoneyLion, and Cash App pressures member growth. EPS compounds at only ~11% from the FY2026E $17.55 base to ~$30 by FY31, and the market reprices Dave as a cyclical lender at ~11x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
    'Dave delivers on its FY2026 guidance, raised again at Q3 (~35% revenue growth, ~$17.55 adjusted EPS), and decelerates gracefully thereafter. CashAI keeps delinquencies near 2%, Q3\'s flat adjusted EPS proves a pause in per-share growth, not a trend, the flat-fee model holds monetization near recent highs, and the Dave Card deepens engagement. ' +
      'Margins stay in the low-30s and an aggressive buyback shrinks the tiny share count, compounding EPS ~20% from the $17.55 base to ~$44 by FY31. The multiple normalizes toward ~15x as growth matures. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. The rare profitable fintech still growing fast — and at a sub-1 PEG, reasonably priced.',
    'Product expansion (Dave Card, new credit and banking features) and CashAI monetization compound faster than expected, member growth reaccelerates, and operating leverage lifts margins toward 40%. ' +
      'EPS compounds ~28% from the $17.55 base to ~$60 by FY31, and the market awards ~21x on proven, profitable hypergrowth. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25% — requires sustained growth without a regulatory or credit setback.',
  ],

  thesis: [
    'Bear mechanics: cash advances are unsecured consumer credit, and the fee model has already drawn FTC scrutiny — adverse action could reset monetization. ' +
      'A consumer downturn hits delinquencies and origination volume together, and the neobank space is crowded. ' +
      'Q3 2026 showed the mechanism in small: provisions and marketing rose faster than revenue and adjusted EPS slipped year over year. If that persists, the multiple stays low and {target} is what remains from {spot}.',
    'The operating story is strong and, unlike most fintech, cheaply priced: revenue growth accelerated to 31% in Q3 2026, guidance rose for the fourth time this year and adjusted-EBITDA margins top 40%. The blemish is that adjusted EPS slipped 1% year over year on higher provisions and marketing. ' +
      'Aggressive buybacks on a ~10M-share float turbocharge per-share earnings. The stock has de-rated sharply since the print, so at {spot} the price asks for little growth. Verdict: BUY — watch that Q4 delinquencies and gross margin improve as management expects; size for the volatility.',
    'The bull case needs CashAI monetization and new products (Dave Card, banking, credit) to compound while delinquencies stay low and margins push toward 40%. ' +
      'If Dave sustains mid-20s EPS growth and keeps shrinking the share count, it earns a premium multiple as a profitable neobank leader, and {target} is achievable. ' +
      'The risk: regulation of the cash-advance model and consumer-credit cyclicality. Probability 25% — genuine upside, with execution and policy as the swing factors.',
  ],

  burry: {
    sbc: 29.90,
    gaapNi: 195.87,
    buyback: 57.05,
    epsBasis: 'NON_GAAP',   // baseEps is ADJUSTED EPS (excludes SBC + warrant/earnout MTM) since the Q2 2026 review
    fy: 'FY25',
    overstatementPct: 55,
    overstatementSource: 'estimated',
    note: 'FY25 stock-based comp $29.90M (TIKR cash-flow line; higher than the $23.62M Finviz "options only" figure) vs $195.87M GAAP NI = ~15% naive. The extreme MTM amplifier (stock +~6,700% over 3 years off SPAC lows) would push the mechanical estimate toward the Tragic tier, but two factors keep it Critical: modern SBC is mostly RSUs granted near market (not deep-ITM legacy options), and Dave is an aggressive net share REDUCER — $57M repurchased in FY25, $231.73M over the LTM ($195M in Q1 2026 alone, ~7% of shares; $300M authorization) — so share count is actually FALLING and real per-share dilution is negative. Pct estimated.',
  },

  debtSafety: {
    netDebt: -47,          // Sep 30 2026: $268.5M ($193.5M converts + $75M facility) − $315.1M cash & investments
    ebitda: 255,           // LTM adj. EBITDA ≈ $255M (FY26 guide $315-325M) — approximate
    capexToOcf: 0.05,
    interestCoverage: 30,
    altmanZ: 8,
    fy: 'Q3 2026',
    note: 'Framework partially N/A for a neobank — the advance funding supports member cash advances, and the main debt tranche is a 0% convertible (no cash interest). Net cash of ~$47M at Sep 30 2026, and the $75M facility was repaid in October; ~$159M of off-facility Coastal Community Bank receivable funding is not counted. GREEN. Backed by very strong FCF (~52% margin, FY25 $290M). Quick & current ratios 3.86; real risk metric is advance credit quality (28-day DPD 2.09% in Q3 2026) and regulatory exposure, not leverage.',
  },
});
