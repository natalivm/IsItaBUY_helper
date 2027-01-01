import { defineStock } from './defineStock';

export const THM = defineStock({
  ticker: 'THM',
  name: 'International Tower Hill Mines',
  sector: 'Gold Mining · Exploration & Development',
  themeColor: '#CA8A04',
  updatedOn: '01/01',
  currentPrice: 1.18,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$1 - $12',
  shares0: 261.6,     // stockanalysis (Oct 2026) — up from ~245M after the Jan 2026 Paulson subscription
  rev25: 5,           // placeholder — pre-revenue explorer; the DCF here is an option-value proxy, not a cash-flow forecast
  fcfMargin25: -2.0,
  taxRate: 0.25,
  cash: 106,          // Sep 30 2026: over $106M cash + short-term investments (company release)
  debt: 0,
  beta: 0.71,
  costDebt: 0.05,

  rsRating: 29,  // estimated by rs_rating.py, 2026-12-30 (IBD 44 on 2026-10-11)
  rsTrend: 'falling',
  ratingOverride: 'HOLD',  // Added Oct 2026: pre-revenue, pre-feasibility explorer where the "DCF" is a gold-price option proxy — model STRONG BUY is not underwritable. Pinned HOLD like other pre-profit speculative names (ASTS, RKLB, ONDS).
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Nov 10, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Pre-revenue; no call transcript found (an investor webinar was held Nov
  // 12). Cash + short-term investments just over $106M (from ~$110M in June),
  // no debt; the CEO says that funds the feasibility study and permitting.
  // Feasibility Phase 1 is on plan and due to finish as Phase 2 starts, by Q1
  // 2027. ~6,000m of core drilled over the summer; metallurgical testing and
  // geotechnical drilling start Q1 2027. Early work favours a larger mine than
  // the 2023 pre-feasibility study, possibly phased to limit upfront capital,
  // and flowsheets without pressure oxidation. A resource update is planned;
  // the current estimate dates from August 2021. New CEO David Wiens and
  // President/COO Shane Parrow since July.
  // Bear point: the shares have roughly halved since the October review, with
  // very heavy volume in the week of Nov 2, and no company news found explains
  // it. No permitting timeline and no study budget was given.
  // Model: cash only. Share count not in the release, so left at 261.6M.
  // Sources: company release (Investing News Network).
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 12, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 10-Q filed; working capital $110.1M, no debt; TTM net loss ~$3M (low
  // burn). Paulson subscription in Jan 2026. Feasibility-study team
  // appointed and feasibility drilling program launched (May 2026). No
  // current analyst coverage on stockanalysis (old single-analyst $2 target
  // retained below). Stock $2.40 (~$630M market cap), up ~13% over 52 weeks.
  // Q3 2026 filing ~Nov 6.
  // ─────────────────────────────────────────────────────────────────────────
  analystConsensus: { rating: 'Strong Buy', targetLow: 2, targetMedian: 2, targetHigh: 2, numAnalysts: 1 },  // stale single-analyst target — no current coverage (Oct 2026)


  revGrowth: [
    [-0.10, -0.15, -0.20, -0.20, -0.20],
    [0.10, 0.15, 0.20, 0.15, 0.10],
    [0.20, 0.30, 0.50, 0.40, 0.30],
  ],
  fcfMargin: [
    [-2.00, -2.00, -1.50, -1.00, -0.50],
    [-1.50, -1.00, -0.30, -0.10, 0.05],
    [-1.00, -0.50, 0.00, 0.10, 0.20],
  ],
  exitMultiple: [1, 3, 5],

  desc: [
    'Gold retreats below $2,500/oz, weakening project economics sharply. NPV drops from $7-10B to marginal territory. ' +
      'Financing becomes impossible or severely dilutive. Permitting delays compound the problem. ' +
      'At worst, gold falls below $2,000 and the project stalls entirely — the call option decays. ' +
      'Equity value reduces to cash on hand minus burn. 5yr value proxy {target} ({cagr} annualized).',
    'Gold maintains $4,000+ levels. Margin of $2,932/oz makes the project compelling. ' +
      'A strategic partner or streaming deal finances the $1.93B capex, limiting dilution. ' +
      'The feasibility study, whose second phase starts by Q1 2027, and permitting milestones de-risk the timeline. ' +
      'Reserve optionality and Paulson institutional backing drive a re-rating. 5yr value proxy {target} ({cagr} annualized).',
    'Gold supercycle pushes prices to $5,000+. At $4,158/oz margin and $7-10B project NPV, ' +
      'a major gold producer acquires THM at an NPV discount or a premium JV accelerates Livengood development. ' +
      'Full optionality pricing of the 9M oz reserve base. 5yr value proxy {target} ({cagr} annualized).',
  ],

  thesis: [
    'Gold price reversal + $1.93B capex mountain = option decay. No production cash flow floor. ' +
      'Below $2,500 gold, project NPV collapses from $7-10B to under $1B. Financing gap cannot be bridged at low gold. ' +
      'Permitting takes 3-5 years, extending the burn. The shares roughly halved in the fourth quarter of 2026, which makes any equity raise more dilutive.',
    '9.0M oz P+P reserve at $4,000+ gold = compelling project economics with $2.9B+ margin annually at full production. ' +
      'Paulson backing (Jan 2026 subscription) and ~$106M of cash fund the feasibility study, on plan at Q3 2026, and early permitting. ' +
      'A streaming or JV deal is the likely route at elevated gold prices. Milestone-driven re-rating as permits advance.',
    'Gold supercycle transforms Livengood from marginal to world-class: a multi-billion project NPV against a market value in the hundreds of millions is a large gap. ' +
      'Major producer M&A or a premium JV partnership unlocks reserve value. ' +
      'Asymmetric payoff from current levels, with optionality for more if gold strengthens further.',
  ],

  termGrowth: [0.005, 0.015, 0.020],
  waccAdj: [0.025, 0.005, -0.005],
  bbRate: [0, 0.002, 0.005],
  ebitdaProxy: [0, 0.05, 0.15],
  bullMaOptVal: 1280,

  driverOverrides: [   // base entry carries no revPrem/fcfUplift premium (removed Oct 2026 — the base view lives in revGrowth/fcfMargin)
    {
      bbRate: 0,
    },
    {
      bbRate: 0.002,
      maOptVal: 988,
    },
    {
      revPrem: [0.02, 0.04, 0.06, 0.06, 0.06],
      fcfUplift: [0, 0.005, 0.015, 0.02, 0.03],
      bbRate: 0.005,
    },
  ],

  debtSafety: {
    netDebt: -106,         // Sep 2026: ~$106M cash + short-term investments, no debt
    ebitda: 1,
    fy: 'Q3 2026',
    note: 'Net cash — no debt, ~$106M cash funds Livengood feasibility work. Pre-revenue explorer; EBITDA framework not meaningful. Safety is entirely a function of cash runway vs. burn rate and permitting timeline. Watch cash balance quarterly.',
  },
});
