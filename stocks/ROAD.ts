import { defineStock } from './defineStock';

export const ROAD = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  ticker: 'ROAD',
  name: 'Construction Partners, Inc.',
  sector: 'Infrastructure Construction · Road & Highway',
  themeColor: '#f59e0b',
  currentPrice: 74.03,
  fairPriceRange: '$80 - $120',  // stockanalysis.com, five analyst targets set after the Q4 miss (Nov 9-23 2026)
  shares0: 56.42,              // Q4 FY26 diluted
  rev25: 3674,                 // FY 09/2026 revenue $3,674M (rolled from FY25 $2,812M); revGrowth[0] = FY27 (guide $4.175-4.275B, +15%)
  fcfMargin25: 0.044,          // FY26: $344M operating cash flow − $182M capex = $162M / $3,674M
  taxRate: 0.25,
  cash: 133,                   // Sep 30 2026
  debt: 1896,
  beta: 1.25,
  costDebt: 0.055,

  modelType: 'EPS_PE',
  baseEps: 3.19,               // FY27E (Sep 2027) adj. EPS = guided adj. net income midpoint $180.0M ($174.6-185.4M) / 56.42M diluted shares. FY26A was $2.75 ($154.5M / 56.25M) against the $3.10 this file used. Old FY27E consensus was $3.82.

  rsRating: 47,  // estimated by rs_rating.py, 2026-12-24 (IBD 51 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  // Q4 FY26 UPDATE (Nov 19, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 revenue $1,096M (+22%), net income $56.2M (flat), GAAP EPS $1.00 (vs $1.02).
  // FY26: revenue $3,674M (+31%, only 7% organic), adj. EBITDA $523.5M (+24%), margin
  // 14.2% (DOWN from 15.1%; the guide had been 15.3-15.5%), adj. net income $154.5M
  // (+27%, ~$2.75 a share). Backlog $3.29B, down from $3.36B in June. OCF $344M, capex
  // $182M, $477M of acquisitions. Three more deals since year-end (TX, FL, GA).
  // FY27 OUTLOOK (first given with the early-November preliminary results,
  // reiterated): revenue $4.175-4.275B, adj. EBITDA $585-620M (14.0-14.5%), adj. net
  // income $174.6-185.4M (~$3.19 a share), interest $114-123M.
  // BEAR POINT: FY27 margin guide implies no recovery, versus the 17% Road 2030
  // target, and interest eats about a fifth of EBITDA at ~3.4x net leverage.
  // CALL (full transcript): FY27 organic growth 6-8%, plus $280-300M carried over from
  // closed deals; only 40-42% of revenue and 33-35% of adj. EBITDA land in the first half.
  // The Q4 miss was mainly rain, plus diesel up ~40% from August; margins should recover in
  // H2 FY27 as fuel is passed through. No funding disruption expected, though the timing of
  // a new highway bill is uncertain. Acquisitions are not pausing; net leverage was 3.24x by
  // the company's measure, target 2.5x.
  // Bear point: backlog covers 75-80% of the next 12 months against 80-85% recently, ~$90M
  // of it was bought in Q4, and recent deals came with lower-margin work.
  // MODEL: rolled to FY27. baseEps 3.10 -> 3.19; epsCagr [8,15,20] -> [6,13,18] (FY27
  // growth is now in the base, and FY26 missed the old one); rev25, revGrowth and
  // fcfMargin shifted a year. Five targets set after the
  // miss (Nov 9-23) run $80-120, median $100, against $115-165 in October: Truist $80 (Hold), Baird
  // $93, B. Riley $100, BofA $112, Raymond James $120. No post-print FY27 EPS consensus found.
  // Sources: Construction Partners 8-K (Nov 19); Motley Fool transcript; stockanalysis.com ratings.
  // ─────────────────────────────────────────────────────────────────────────

  // Q3 FY26 UPDATE (Aug 7, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $999.4M (+28.2%, beat ~$973M), adj. EBITDA $163M (+24%, 16.3%
  // margin), adj. EPS ~$1.08 (in line/beat). Record backlog $3.36B. FY26
  // outlook raised. Headwinds: energy cost inflation, very wet May. Stock
  // jumped to ~$120 after the print but has since slid to $86.81 (−31% over
  // 52 weeks). Street: Strong Buy (6-7), PT $115-165 (median $138); FY26E
  // rev $3.67B / EPS $3.10, FY27E $4.08B / $3.82. Stock ~28× FY26E, ~23×
  // FY27E; net debt ~$1.8B (~3× EBITDA). Q4 FY26 reports ~Nov 6.
  // ─────────────────────────────────────────────────────────────────────────


  // ── EPS/PE Scenarios (updated post Q1 FY26 call) ──
  epsCagr: [6, 13, 18],        // From the FY27E $3.19 base (rolled Dec 2026; was [8,15,20] off FY26E $3.10)
  exitPE: [17, 24, 30],        // bear: ordinary construction; base: quality cyclical roll-up; bull: premium consolidator
  prob: [20, 50, 30],

  // ── DCF backup scenarios ──

  analystConsensus: { rating: 'Buy', targetLow: 80, targetMedian: 100, targetHigh: 120, numAnalysts: 5 },  // stockanalysis.com ratings page: the five targets set after the Q4 miss (Nov 9-23 2026)
  revGrowth: [
    [0.13, 0.04, 0.03, 0.02, 0.01],   // Bear: FY27 just under the guide, then M&A fades, cycle slows
    [0.15, 0.09, 0.08, 0.07, 0.07],   // Base: FY27 ≈ $4.225B guide mid, then organic + tuck-ins
    [0.17, 0.14, 0.12, 0.10, 0.10],   // Bull: full M&A pipeline + strong public cycle + commercial upside
  ],
  fcfMargin: [
    [0.045, 0.045, 0.045, 0.045, 0.045],   // Bear: margin stagnates, integration friction
    [0.055, 0.065, 0.075, 0.085, 0.090],   // Base: rebuilt from FY26 actual 4.4% (the old path had 6.7%)
    [0.060, 0.080, 0.090, 0.100, 0.110],   // Bull: Road 2030 17% EBITDA, strong CFO conversion
  ],
  termGrowth: [0.015, 0.025, 0.030],
  exitMultiple: [8, 12, 15],         // EBITDA exit multiples — upgraded base/bull on backlog visibility
  bbRate: [0.002, 0.005, 0.008],     // Minimal buybacks — deleveraging + reinvestment focused
  ebitdaProxy: [0.14, 0.16, 0.17],   // FY26 actual 14.2%, FY27 guide 14.0-14.5%, Road 2030 target 17%
  bullMaOptVal: 131.9 * 56.5 * 0.05, // Higher M&A optionality — 'most active pipeline in 25 years'

  desc: [
    'M&A integration stumbles or the infrastructure cycle turns: award growth stalls, organic growth drops to low-single digits and leverage stays near 3x, limiting further acquisitions. ' +
      'Margins stagnate short of Road 2030 targets and the market re-rates the stock as ordinary construction at 17x. Earnings grow ~6% from the FY27E $3.19. 5yr target {target} ({cagr} annualized).',
    'FY2026 revenue grew 31% but the EBITDA margin slipped to 14.2%, and FY2027 guidance (14.0-14.5%) shows no quick rebound. From there the $3.29B backlog converts, organic growth runs mid-to-high single digits plus tuck-in M&A, margins recover slowly and leverage trends toward 2.5x. ' +
      'Highway reauthorization would add funding visibility. Earnings compound ~13% and the market values the business as a quality cyclical at 24x. 5yr target {target} ({cagr} annualized).',
    'An infrastructure supercycle unfolds — highway reauthorization, Sunbelt migration, reshoring and data-center commercial work — and the M&A pipeline is fully deployed. ' +
      'Road 2030 targets are met or exceeded; earnings compound ~18% and the market pays a 30x premium. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Cyclical downturn + valuation compression + M&A execution risk. No recurring revenue, operational moat only. ' +
      'Leverage above 3x EBITDA constrains flexibility, energy-cost inflation and weather make quarters volatile, and infrastructure budgets are political.',
    'Best-in-class cyclical operator with an M&A compounding engine: FY26 revenue +31%, adj. EBITDA +24% and a $3.29B backlog. But most of the growth was acquired, and the margin fell. ' +
      'At {spot} the multiple is far below its 2025 peak, but the stock needs margins to recover and leverage to come down.',
    'ROAD as the Sunbelt infrastructure consolidator of choice: HMA vertical integration creates local moats, greenfield plants add capacity, and reauthorization plus Sunbelt and commercial tailwinds provide a multi-year demand floor. ' +
      'If Road 2030 delivers (>$6B revenue, ~17% margin), earnings power far exceeds today\'s.',
  ],

  driverOverrides: [
    {
      revPrem: [0, 0, 0, 0, 0],
      fcfUplift: [0, 0, 0, 0, 0],
    },
    {
      revPrem: [0.005, 0.005, 0.005, 0.005, 0.005],
      fcfUplift: [0.005, 0.005, 0.005, 0.008, 0.008],
    },
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.008, 0.008, 0.010, 0.010, 0.012],
    },
  ],

  debtSafety: {
    netDebt: 1763,         // Sep 30 2026: $1,896M debt − $133M cash
    ebitda: 523.5,         // FY26 adj. EBITDA
    capexToOcf: 0.53,      // FY26: $182M / $344M
    interestCoverage: 2.7, // approx.: net income $142M + tax (~25% rate) + interest $112M, over interest
    altmanZ: 2.1,          // not refreshed
    fy: 'FY26',
    note: 'Leverage ~3.4× EBITDA after acquisition-driven buildout — management targeting ~2.5×. Infrastructure construction cash flows are predictable (gov\'t-backed projects, $3.29B backlog), which mitigates the headline ratio. Red on paper, but structural cash flow visibility reduces real risk.',
  },
});
