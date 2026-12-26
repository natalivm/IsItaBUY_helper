import { defineStock } from './defineStock';

export const RDDT = defineStock({
  ticker: 'RDDT',
  name: 'Reddit, Inc.',
  sector: 'Internet / Social Media & Advertising',
  themeColor: '#ff4500',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 115.27,   // fell sharply after the Q3 print (Google referrals, US users); below the $145 analyst median target
  fairPriceRange: '$85 - $272',  // stockanalysis.com analyst target range, Nov 13 2026
  shares0: 206.3,         // 206.3M fully diluted (Sep 30 2026, -0.3% QoQ)
  rev25: 2202,            // FY2025 revenue $2,202.5M (+69.4%); Q1 2026 $663M (+69%), Q2 $805M (+61%), Q3 $895M (+53%), Q4 guide $1.00-1.03B (+38-42%); FY26E consensus $3.39B (+54%)
  fcfMargin25: 0.35,      // FY25 FCF margin 31%; Q1 2026 hit 47% on a capital-light model ($1M CapEx)
  taxRate: 0.12,          // ~0% now on NOLs; TIKR forward steps to ~15%
  cash: 3030,            // Sep 30 2026: cash + marketable securities, no debt — net cash
  beta: 1.6,
  debt: 0,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 5.45,          // FY2026E GAAP EPS — $1.01 (Q1) + $1.25 (Q2) + $1.40 (Q3) reported, + ~$1.79 (Q4 est. from the $480-510M adj. EBITDA guide). GAAP basis kept deliberately: Street consensus $7.74 is non-GAAP (adds back SBC). Prior: $5.30 (Q4 est. was ~$1.65).
  rsRating: 50,  // estimated by rs_rating.py, 2026-12-24 (IBD 72 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',    // Two-sided: data-licensing + "most-cited AI source" + human-perspective demand are tailwinds, while AI answer-engines threaten referral traffic

  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Great P&L, broken user story. Revenue $895M (+53%; guide $860-870M): ads
  // $847M (+54%), other $48M (+35%). Net income $283M, GAAP EPS $1.40 (+75%).
  // Adj. EBITDA $402M (44.9%), FCF $363M. ARPU $6.87 (+36%; US $13.82 +53%).
  // USERS: DAUq 130.3M (+12%), flat on Q2 — US 50.7M (-2% YoY, from 53.2M in Q2),
  // intl 79.6M (+24%). Logged-in US DAUq 23.4M (+1%).
  // CALL: Google referrals fell by >1M a week in October; on current trends Q4
  // DAUq could drop by a low double-digit percentage. Reddit will test LOGGED-IN-
  // ONLY access in some non-US markets from Q4 ("firm direction"), trading reach
  // for engagement; logged-in/app users drive >80% of monetization. AI licensing
  // talks with Google/OpenAI "active", nothing guaranteed. CFO's next revenue
  // marker is $5B. Q4 GUIDE: revenue $1.00-1.03B (+38-42%), adj. EBITDA $480-510M.
  // Bought back ~670K shares ($100M). Shares fell sharply on the print. Street: Buy
  // (32; 15 Hold), PT $85-272, median cut to $145 from $210; FY26E EPS $7.74.
  // Model: baseEps 5.30→5.45 (Q3 actual, Q4 guide). epsCagr CUT — bear 12→6 (the
  // traffic loss it described has started), base 20→18 (ARPU has to carry growth
  // while US users shrink and Q4 growth slows to ~40%), bull held.
  // Sources: Reddit 8-K (Oct 29 2026); Motley Fool transcript (via Webull);
  // stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 30, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Strong numbers, nervous stock. Revenue $804.9M (+61%): ads $762M (+64%),
  // other (data licensing) $43M (+24%). Gross margin 91.3%. Net income $253M
  // (31% margin, +183%); GAAP EPS $1.25. Adj. EBITDA $343M (42.6% margin, from
  // 33.4%). SBC + taxes $107M (13% of revenue, +12%). FCF $261M on $1.1M
  // capex. Cash $2.8B, no debt. Bought back 1.5M shares for ~$235M ($157.57
  // avg). USERS: DAUq 130.3M (+18%) — US 53.2M (+6%), intl 77.1M (+28%);
  // logged-in DAUq 52.6M (+7%), logged-out 77.7M (+27%). WAUq 514.6M (+24%).
  // ARPU $6.18 (+36%; US $11.85 +51%). Mgmt: search referrals "choppy",
  // traffic more volatile late in the quarter, visibility "remains low".
  // Q3 GUIDE: revenue $860-870M (above consensus), adj. EBITDA $385-395M.
  // Stock fell ~10% on the print (US user growth only +6%). Street: Buy (34),
  // PT $130-300, median $210; FY26E rev $3.39B, non-GAAP EPS $7.68.
  // Net: monetization is carrying the story while US user growth stalls —
  // the bull/bear debate is exactly the search-traffic risk.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 85, targetMedian: 145, targetHigh: 272, numAnalysts: 32 },  // stockanalysis.com, Nov 13 2026

  epsCagr: [6, 18, 26],   // Q3 2026: bear 12→6, base 20→18 (US users shrinking, Google referrals falling)
  exitPE: [16, 24, 30],
  prob: [30, 45, 25],

  revGrowth: [
    [0.53, 0.18, 0.14, 0.10, 0.08],   // Bear: FY26 locked by Q1-Q3 + Q4 guide; then AI-search keeps eroding referral traffic
    [0.534, 0.32, 0.25, 0.20, 0.18],   // Base: FY26 ≈ guide/consensus $3.38-3.39B; ad monetization + data licensing compound
    [0.54, 0.38, 0.30, 0.25, 0.20],   // Bull: DAU inflects, international scales, licensing re-rates higher
  ],
  fcfMargin: [
    [0.30, 0.32, 0.34, 0.35, 0.36],
    [0.37, 0.40, 0.42, 0.43, 0.44],
    [0.42, 0.45, 0.48, 0.50, 0.52],
  ],
  exitMultiple: [18, 28, 38],
  termGrowth: [0.03, 0.04, 0.045],
  bbRate: [0.00, 0.005, 0.01],
  ebitdaProxy: [0.38, 0.45, 0.50],
  bullMaOptVal: false,

  desc: [
    'The traffic loss that began in Q3 2026 (US daily users -2%, Google referrals falling every week in October) keeps going: logged-out users disappear faster than logged-in ones grow, and ad growth decelerates sharply. ' +
      'EPS compounds only ~6% from the FY2026E $5.45 GAAP base and the market reprices Reddit as a sub-scale ad platform at ~16x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 30% — the structural traffic risk is now visible in the numbers.',
    'Q3 revenue grew 53% while US daily users shrank, so this case rests on monetization: Reddit keeps compounding ad revenue (rising ARPU, Reddit Max automation, DPA shopping, international) while the AI data-licensing stream scales as a high-margin annuity, and best-in-class ~45% EBITDA margins drive earnings. ' +
      'EPS compounds ~18% from the $5.45 base while the multiple normalizes toward ~24x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. A rare growth-plus-profitability-plus-cash-flow combination — own the monetization ramp, sized for the traffic risk.',
    'The DAU lever finally inflects (from ~51M toward 100M in the US), international scales on machine translation and native communities, and Reddit cements itself as a must-have AI grounding/training source with data-licensing re-rating higher. Operating leverage pushes margins toward 50%. ' +
      'EPS compounds ~26% from the $5.45 base and the market awards a premium ~30x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
  ],

  thesis: [
    'Bear mechanics: a large share of Reddit traffic arrives via Google search, and AI answer-engines increasingly satisfy queries without a click-through. That is now happening: Google referrals were falling by more than a million a week in October and management warned Q4 daily users could drop by a low double-digit percentage. If logged-in growth does not fill the gap, ad growth stalls. ' +
      'SBC is meaningful and ads are cyclical. At {spot}, a traffic shock has limited valuation support.',
    'The bull data is exceptional: revenue +53% on 91% gross margins, a ~45% EBITDA margin on ~$1M of quarterly CapEx, a 32% GAAP net margin, net cash, an accelerating buyback, and a one-of-a-kind human-conversation corpus that AI labs cite more than any other source and pay to license. The Street cut its median target to $145 after the print. ' +
      'The offsetting risk is the same AI wave — it both pays Reddit for data and threatens its referral traffic (US daily users fell 2% in Q3) — plus an unproven move toward logged-in-only access. Net: best-in-class financials on an audience that is shrinking at home. Verdict: attractive on the numbers, but size it for the traffic risk.',
    'The bull case: Reddit becomes a core AI grounding/training source AND a top-tier ad platform, US DAU doubles toward 100M, international scales, and ARPU keeps climbing on Reddit Max and shopping formats. Margins push toward 50% and {target} is achievable. ' +
      'The risk is the AI-search traffic threat and ad cyclicality. Probability 25% — high reward if the corpus proves indispensable and the daily-user lever finally turns.',
  ],

  burry: {
    sbc: 460,           // Q2 $107M + Q3 $136M (incl. taxes), Q1 ~$79M, Q4 at the Q3 rate
    gaapNi: 1100,       // FY26E ≈ $5.45 GAAP EPS × ~202M diluted shares
    buyback: 600,       // FY26E est.: ~1M shares in Q1 + $235M in Q2 + $100M in Q3
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 38,
    overstatementSource: 'estimated',
    note: 'Critical. Q3 2026: SBC + taxes rose to $136M (15% of revenue) and the buyback slowed to $100M, so repurchases no longer cover it; fully-diluted shares still slipped 0.3% QoQ. Q2 2026 refresh: SBC + taxes $107M (13% of revenue), GAAP NI $253M in the quarter, buyback stepped up to ~$235M (1.5M shares) — now above SBC run-rate. Earlier: SBC ran ~$79M in Q1 2026 (~12% of revenue, down sequentially and guided to grow ~half the rate of revenue) -> ~$385M/yr vs FY26E GAAP NI ~$1.0B = ~38% naive. Dilution is modest (fully-diluted shares +0.2% YoY) and the $1B buyback is now being used (~1M shares repurchased last quarter), so per-share economics are far better managed than typical recent IPOs — the SBC drag is real but shrinking as a share of revenue.',
  },

  debtSafety: {
    netDebt: -3030,
    ebitda: 1500,          // FY26E adj. EBITDA (Q1 ~$0.26B + Q2 $0.34B + Q3 $0.40B + Q4 guide ~$0.50B)
    fy: 'FY26E',
    note: 'GREEN by Step 1 — net cash. ~$3.0B cash and investments and no debt against a ~45% EBITDA margin. The real risks for Reddit are referral-traffic/competition and SBC dilution, not the balance sheet.',
  },
});
