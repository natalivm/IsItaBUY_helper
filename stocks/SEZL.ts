import { defineStock } from './defineStock';

export const SEZL = defineStock({
  ticker: 'SEZL',
  name: 'Sezzle Inc.',
  sector: 'FinTech / Buy Now, Pay Later',
  themeColor: '#6d28d9',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 146.73,
  fairPriceRange: '$170 - $220',  // stockanalysis.com analyst target range (Dec 4 2026)
  shares0: 33.78,         // 33.783M outstanding at Sep 30 2026 (Q3 diluted weighted 34.75M) (float only 16.74M; insiders own ~51%)
  rev25: 450.28,          // FY2025 total revenue $450.28M (+66% YoY); 9M 2026 $451.7M
  fcfMargin25: 0.308,     // FY2025 profit margin ~30.8% (NI $133.13M / rev $450.28M)
  taxRate: 0.22,          // FY2025 effective tax 18.3% actual; consensus forward ~22-23% (TIKR 26E 22.5%, 27E 23%)
  cash: 107.9,           // Sep 30 2026: $107.9M cash incl. $37.7M restricted; warehouse line funds the receivables
  debt: 104,            // Sep 30 2026: $104.0M drawn on the $300M facility (funds consumer receivables, lower cost of capital)
  beta: 2.8,            // Modeled high-vol beta; trailing Finviz beta is an extreme 6.49 (artifact of the parabolic +169% YTD move)
  costDebt: 0.10,
  modelType: 'EPS_PE',
  baseEps: 5.48,        // FY2026E adjusted EPS = consensus $5.48 inside the $5.45-5.50 guide (raised at Q3 2026 from $5.25). Preliminary FY27 guide $7.20 (+31%). Adjusted ≈ GAAP here (Q3 GAAP $1.38 vs adj $1.37). Prior: $5.25. DCF distorted because the warehouse facility funds receivables, not corporate operations — lender => EPS_PE.
  rsRating: 97,  // estimated by rs_rating.py, 2026-12-24 (IBD 94 on 2026-10-10)
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // AI assists underwriting, but BNPL is fundamentally a consumer-credit business, not an AI beneficiary

  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Fourth beat-and-raise of the year. TTV (replaces GMV, history recast) $1.4B
  // (+34.9%); revenue $166.5M (+42.6%). Transaction-related costs $58.8M =
  // 4.2% of TTV, growing only 9.8% — the Q2 worry eased. Net income $47.8M
  // (+79%), GAAP EPS $1.38, adj. EPS $1.37 (vs $0.70); adj. EBITDA $70.2M
  // (42.1% margin). Active subscribers 955K (+68%). Cash $107.9M (incl. $37.7M
  // restricted) vs $104.0M drawn on the $300M facility. Buybacks $39.4M in 9M.
  // FY26 GUIDE RAISED: revenue growth ~42.5% (from 35%), adj. NI $190M (from
  // $185M), adj. EPS $5.45-5.50 (from $5.25). FIRST FY27 GUIDE: adj. EPS $7.20
  // (+31-32%), above the ~$6.65 the Street carried after Q2.
  // Products: SezzleCash is the entry point for >15% of eligible new Anywhere
  // subscribers; Sezzle Send live to all users in October; Canada soft launch.
  // BANK CHARTER: applied in October to the OCC (national bank, Sezzle Bank,
  // N.A.) and FDIC — replaces the ILC route described earlier.
  // Bear point: post-print coverage flagged a Visa-aided margin and slower
  // subscriber adds. Street: Buy (9), PT $170-220 (median $185.50).
  // MODEL: baseEps 5.25 → 5.48; FY26 revGrowth moved to the new guide (9M is
  // already $451.7M). epsCagr / exitPE / prob HELD — the $7.20 guide is a faster
  // first year, but 22% base over five already assumes a slowdown after it.
  // Sources: company release (GlobeNewswire via stockanalysis.com, Nov 4);
  // stockanalysis.com forecast page (Dec 2026); Earnings Whispers transcript.
  // CALL (full transcript): provisions were 2.7% of TTV in Q3 (3.1% a year ago) and ~2.2%
  // year to date, with a multi-year target of ~2.5%; Q4 rises seasonally. The $7.20 for 2027
  // covers only launched products, with no revenue or margin split until the Q4 report. Pay-
  // in-5 is ~70% of core BNPL and essentially rolled out. Marketing fell to $15.9M from
  // $19.4M and is held to a six-month payback. A $3.7M Visa benefit helped Q3.
  // Bear point: Cash and Send start with lower margins and HIGHER loss rates that "take time
  // to play out", and the CEO said the charter outcome "isn't guaranteed".
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 6, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Beat-and-raise, then a violent sell-off. GMV $1.3B (+37.9%); revenue
  // $149.7M (+51.7%). Transaction-related costs $54.6M = 4.3% of GMV (+0.2pt
  // y/y — watch item). Net income $40.8M (+48%), GAAP EPS $1.17; adj. EBITDA
  // $58.0M (38.8% margin); adj. EPS $1.13 (vs $0.70). Active subscribers 854K
  // (+76%); MODS 982K (+31%). Cash $112M (incl. $32M restricted); $123.5M
  // drawn on a new $300M Mesirow facility (cheaper funding). Buybacks $28M H1
  // (~$72M left on $100M program). New products: SezzleCash (cash advance,
  // June) and Sezzle Send (P2P, August) — NOT in guidance. Bank-charter
  // application costs being incurred.
  // FY26 GUIDE RAISED: revenue growth 35% (top of 30-35%), adj. NI $185M
  // (from $180M), adj. EPS $5.25 (from $5.10). Stock fell ~27% after the
  // print (~$155 → ~$108 by late Sep), now $128.64 — BELOW the entire Street
  // PT range ($150-196, median $165). ~24× FY26E for ~26% EPS growth.
  // Net: the "wait for a better entry" condition has been met; HOLD → BUY.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 170, targetMedian: 185.5, targetHigh: 220, numAnalysts: 9 },  // stockanalysis.com (Dec 4 2026)

  epsCagr: [13, 22, 30],   // Base trimmed to reflect TIKR consensus deceleration (GAAP NI +35% 26E → +28% 27E → +11% 28E), plus ~3%/yr buyback tailwind
  exitPE: [11, 15, 21],
  prob: [30, 50, 20],

  revGrowth: [
    [0.40, 0.10, 0.08, 0.06, 0.05],   // Bear: FY26 ~locked by 9M ($451.7M) even with a flat Q4; then credit cycle + competition compress growth
    [0.425, 0.24, 0.20, 0.16, 0.12],  // Base: FY26 at the raised ~42.5% guide (~$641M, = consensus), then decelerating
    [0.43, 0.30, 0.26, 0.22, 0.18],   // Bull: SezzleCash/Send + mobile scale, GMV compounds
  ],
  fcfMargin: [
    [0.24, 0.24, 0.25, 0.25, 0.26],       // Bear: charge-offs + funding costs compress margin
    [0.30, 0.31, 0.32, 0.32, 0.33],       // Base: stable low-30s margin
    [0.32, 0.34, 0.36, 0.37, 0.38],       // Bull: operating leverage as platform scales
  ],
  exitMultiple: [11, 15, 21],
  termGrowth: [0.02, 0.03, 0.035],
  waccAdj: [0.02, 0.005, -0.005],
  bbRate: [0.005, 0.015, 0.025],
  ebitdaProxy: [0.32, 0.40, 0.48],
  bullMaOptVal: false,

  desc: [
    'A consumer recession and unemployment shock push BNPL charge-offs higher, freezing GMV growth, while intensifying competition from Affirm, Klarna, PayPal, and Block compresses take rates. ' +
      'BNPL regulation adds disclosure and underwriting friction. EPS compounds at only ~13% from the FY2026E $5.48 base to ~$10 by FY31, and the market reprices Sezzle as a cyclical subprime lender at ~11x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 30% — elevated for a consumer-credit business at a cyclical peak.',
    'Sezzle delivers on its FY2026 guidance, raised again at Q3 (~42.5% revenue growth, ~$5.48 adjusted EPS), and on the first FY2027 marker ($7.20), then growth decelerates. Pay-in-5, long-term lending, the virtual card, and the AT&T mobile plan keep GMV compounding while operating margins hold near 40%. ' +
      'EPS compounds ~22% from the $5.48 base to ~$15 by FY31 while today\'s mid-20s multiple normalizes toward ~15x as growth matures. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Excellent business, at a price that already pays for part of the growth.',
    'New products and the mobile-carrier channel scale faster than expected, purchase frequency keeps climbing, and operating leverage drives margins higher. Sezzle takes durable share as a profitable BNPL leader. ' +
      'EPS compounds ~30% from the $5.48 base to ~$20 by FY31, and the market awards ~21x on proven, profitable hypergrowth. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 20% — requires sustained torrid growth without a credit or competitive setback.',
  ],

  thesis: [
    'Bear mechanics: BNPL is unsecured consumer credit, and a downturn hits charge-offs and origination volume simultaneously. ' +
      'The competitive set (Affirm, Klarna, PayPal, Block/Afterpay, Apple) caps pricing power, and regulators are circling the model. ' +
      'At {spot} the valuation prices in continued strong growth, so a credit stumble re-rates the multiple hard.',
    'The operating story is exceptional: revenue and EPS have beaten estimates every quarter for two years, margins are best-in-class (~40% operating, ~92% ROE), guidance keeps rising, and the PEG is below 1. ' +
      'Q3 2026 raised FY26 again and put a first FY27 EPS marker at $7.20, about 31% growth, while transaction costs grew far slower than revenue. At {spot} the stock trades below the whole Street target range ($170-220). ' +
      'Extreme volatility, a high short float on a tiny ~17M-share float, and slowing subscriber additions argue for small sizing. Verdict: BUY — own the execution, sized for the volatility.',
    'The bull case needs the all-in-one platform push (Pay-in-5, virtual card, deposit accounts, a cash-flow/advance tool) to compound GMV while frequency and margins keep rising, with a national bank charter (applied for in October 2026) lowering funding/processing costs and hardening the regulatory moat. ' +
      'If Sezzle sustains ~30% EPS growth and holds best-in-class margins, it earns a premium multiple as a profitable BNPL compounder, and {target} is achievable. ' +
      'The risk: BNPL is cyclical and crowded, and the market is unforgiving of any deceleration at this valuation. Probability 20% — real optionality, but not a margin-of-safety entry at {spot}.',
  ],

  burry: {
    sbc: 6.52,
    gaapNi: 133.13,
    buyback: 64.66,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'Pristine. FY25 stock-based comp is only $6.52M vs $133.13M GAAP NI = ~4.9% naive (TIKR cash-flow statement) — Sezzle is capital-efficient and founder-led (insiders own ~51%), with SBC actually falling YoY ($10.3M FY22 → $6.5M FY25). Even applying a large MTM amplifier for the multi-fold stock run, FY25 buybacks of $64.66M exceed SBC ~10:1, so real per-share dilution is negative and owner earnings ≈ GAAP earnings. SBC/buyback verified; pct estimated via MTM heuristic.',
  },

  debtSafety: {
    netDebt: -4,           // Sep 30 2026: $104.0M drawn − $107.9M cash (incl. restricted)
    ebitda: 230,           // FY26E adj. EBITDA est. (Q2 $58M, ~39% margin on ~$609M revenue) — approximate
    fy: 'FY26E',
    note: 'Framework partially N/A for a BNPL lender — the $300M facility ($104M drawn at Sep 30 2026) is warehouse debt funding consumer receivables, not corporate leverage. Total cash roughly offsets it, though about a third of that cash is restricted. GREEN. Strong cash generation reinforces it: FY25 FCF ~$209M (~46% margin); quick & current ratios 3.65. Real risk metric is receivables credit quality and charge-off rates, not the leverage ratio.',
  },
});
