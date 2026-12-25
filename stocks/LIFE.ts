import { defineStock } from './defineStock';

export const LIFE = defineStock({
  ticker: 'LIFE',
  name: 'Ethos Technologies',
  sector: 'Financials · Life Insurance Platform',
  themeColor: '#0f9d76',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 46.43,
  fairPriceRange: '$46.43 avg',  // 7 analysts, MarketBeat, Dec 18 2026
  analystConsensus: { rating: 'Buy', targetAvg: 46.43, numAnalysts: 7, asOf: 'Dec 18, 2026' },  // MarketBeat, 6 Buy / 1 Hold. Before the latest report: average $37.50 in Oct
  shares0: 74.7,          // 69.2M Q3 diluted plus ~8% allowance for stock grants; 64.4M basic (~$3.0B market cap), all share classes
  rev25: 387,             // est. FY2025, backed out of the FY26 guide midpoint ($840M) and +117% growth; revGrowth[0] = FY26
  fcfMargin25: 0.05,      // est., after stock comp
  taxRate: 0.21,          // est.; not a normal cash taxpayer yet
  cash: 290.1,            // cash $149.8M + short- and long-term investments, Sep 30 2026
  debt: 15.4,             // liabilities from selling commissions receivable; no borrowings shown
  beta: 1.5,              // est.; none published, listed since early 2026
  costDebt: 0.08,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles (under a year of history), replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 2, 2026)
  // Revenue $235.2M (+151%): direct $118.8M (+112%), third-party $116.4M (+209%).
  // Activated policies 142,111 (+189%), revenue per policy -13% and contribution
  // margin 28% vs 39%, both from the shift to third-party agents. Net income $4.7M,
  // adjusted EBITDA $34.9M (15%), non-GAAP EPS $0.49. Q4 guide: revenue $220-224M,
  // adjusted EBITDA $30-32M, both below Q3. FY26: $838-842M and $134-136M. Buyback of
  // up to $100M authorized, unused at the release. Average target $46.43 (Dec 18), up from $37.50. FY27 consensus not found; a 43%
  // three-year revenue growth forecast (Oct) implies only mid-teens after 2026.

  // Margins below are AFTER stock comp (~12% of Q3 revenue on the non-GAAP gap).
  revGrowth: [
    [1.165, 0.05, 0.05, 0.05, 0.04],
    [1.17, 0.22, 0.18, 0.15, 0.12],  // FY26 = guide
    [1.175, 0.35, 0.28, 0.22, 0.18],
  ],
  fcfMargin: [
    [0.04, 0.03, 0.04, 0.05, 0.06],
    [0.05, 0.06, 0.08, 0.10, 0.12],
    [0.06, 0.09, 0.12, 0.15, 0.17],
  ],
  exitMultiple: [7, 12, 15],
  ebitdaProxy: [0.07, 0.15, 0.20],

  desc: [
    'The 2026 surge proves to be a one-time jump. Third-party agents demand richer terms, policies lapse sooner than assumed and commissions already booked are written down. Growth falls to about 5% with a 7x EBITDA exit. 5-yr target {target} ({cagr} annualized).',
    'Growth resets to the low 20s and then fades as the agent channel matures. Fading stock comp lifts EBITDA after that cost to about 15% of revenue, with a 12x exit. 5-yr target {target} ({cagr} annualized).',
    'The platform becomes a standard way for agents to sell simple life cover, new products deepen it and margins recover. Growth stays well above 20% for two more years, at a 15x EBITDA exit. 5-yr target {target} ({cagr} annualized).',
  ],

  prob: [30, 45, 25],
  termGrowth: [0.01, 0.025, 0.03],
  bbRate: [0, 0, 0.005],
  bullMaOptVal: false,

  burry: {
    sbc: 237.3,             // nine months of 2026; mostly one-time vesting at the IPO
    gaapNi: -142.2,         // nine months of 2026
    buyback: 0,             // none through the Q3 release
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'The 100% is the placeholder for a GAAP loss caused by IPO stock comp. Q3 was slightly profitable, but the ~$29M gap to non-GAAP income shows stock comp is still the larger number.',
  },

  debtSafety: {
    netDebt: -274.7,
    ebitda: -98,            // TTM to Jun 30 2026, after IPO stock comp; FY26 adjusted EBITDA guide is +$134-136M
    fy: 'TTM Q2 2026',
    note: 'Net cash ~$0.27B with no borrowings shown. GREEN. The bigger question is ~$349M of commissions receivable, which depends on policies staying in force.',
  },
});
