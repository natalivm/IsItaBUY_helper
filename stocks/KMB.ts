import { defineStock } from './defineStock';

export const KMB = defineStock({
  ticker: 'KMB',
  name: 'Kimberly-Clark',
  sector: 'Consumer Staples · Household & Health',
  themeColor: '#0f4fa8',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 103.35,
  fairPriceRange: '$112.62 avg',  // 16 analysts, MarketBeat, Dec 17 2026
  analystConsensus: { rating: 'Hold', targetAvg: 112.62, numAnalysts: 16, asOf: 'Dec 17, 2026' },  // MarketBeat, 1 Strong Buy / 3 Buy / 11 Hold / 1 Sell, after the latest report. Before it: $90-162, median $110
  shares0: 613.68,  // after the Kenvue share issue; pre-deal ~333M
  rev25: 31600,  // FY2025 COMBINED sales with Kenvue, company illustrative figure (KMB alone $16.45B); revGrowth[0] = FY26
  fcfMargin25: 0.122,  // est.: TTM FCF KMB $1.94B + Kenvue $1.91B
  taxRate: 0.23,  // est.
  cash: 2984,  // est. pro forma: KMB $1,874M (Sep 30) + Kenvue $1,110M
  debt: 21840,  // est. pro forma: KMB $6.51B + Kenvue $8.61B + $6.72B cash consideration, assumed all borrowed
  beta: 0.28,
  costDebt: 0.048,  // est.
  modelType: 'EPS_PE',
  baseEps: 6.94,  // est.: next-12-month EPS implied by the 15.6x forward P/E on the Nov 18 page, i.e. after the share issue. Pre-deal FY26E was $7.39 and FY27E $7.40
  rsRating: 84,  // estimated by rs_rating.py, 2026-12-24
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // KENVUE CLOSED Nov 2, 2026: $3.50 cash + 0.14625 KMB share per Kenvue share.
  // $1.9B of cost synergies within three years (~80% in the first two); the
  // earlier net run-rate figure was ~$2.1B.
  // Q3 2026 (reported Nov 5, KMB alone): sales $4.13B (-0.4%, organic -1.3%, of which
  // China diapers cost 2.7 points), adjusted EPS from continuing operations $1.70
  // (+17%), adjusted gross margin 35.5% (-130 bps), operating profit $677M (-0.9%).
  // North America $2.7B (organic +0.4%, volume/mix +2.1%); International Personal Care
  // $1.4B (organic -4.6%). Nine-month operating cash flow $2.4B. Debt $6.5B, cash $1.9B
  // before the deal.
  // GUIDE, standalone 2026 reaffirmed: continuing EPS up high single digits,
  // attributable EPS down low single digits. 2027 combined: "no more than mid-single-
  // digit dilution" to standalone 2026 adjusted EPS (repeated in December), i.e. about
  // $7.0, which supports the $6.94 baseEps. Full 2027 guide due in February.
  // Bear point: China diaper volume fell 70% after a social-media scare, a drag through
  // the first half of 2027; promotions are rising in North America; and Kenvue skin
  // and oral care need repair.
  // Still missing: no combined balance sheet has been published. Pro forma statements
  // are due by mid-February and Q4 with combined figures by the end of February, so
  // debt, cash and EBITDA here remain sums of the two companies.
  // From the release: GAAP operating profit $516M (after $106M of deal charges) and
  // GAAP continuing EPS $1.19; price -1.1%, volume -0.3%; International Personal Care
  // profit -33%; nine-month capex $1.04B.
  // Sources: Q3 release (8-K, Nov 5), Defense World conference summary (Dec 7).

  epsCagr: [1, 6, 9],  // Base: low organic growth plus most of the synergy target, itself worth ~$2.6/share after tax if fully kept
  exitPE: [12, 16, 18],  // today ~15x; 16x is an ordinary multiple for a slow-growing staple
  prob: [25, 50, 25],
  revGrowth: [
    [0, 0.0, 0.01, 0.01, 0.01],
    [0.005, 0.01, 0.02, 0.02, 0.02],
    [0.01, 0.02, 0.03, 0.03, 0.03],
  ],
  fcfMargin: [
    [0.1, 0.1, 0.1, 0.1, 0.1],
    [0.1, 0.11, 0.12, 0.13, 0.13],
    [0.11, 0.12, 0.14, 0.15, 0.15],
  ],
  exitMultiple: [9, 12, 13],
  ebitdaProxy: [0.22, 0.26, 0.29],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0, 0, 0.005],
  bullMaOptVal: false,
  desc: [
    'Integration distracts both companies, organic sales stay flat to down, and synergies are spent on promotions and litigation. The heavier debt load rules out buybacks. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Management expects no more than mid single-digit dilution to EPS in 2027, and a diaper slump in China drags on sales until mid-year. Growth stays low, but most of the promised cost savings arrive by the end of the decade and debt falls steadily. EPS compounds at a mid single-digit rate and the multiple barely changes. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Synergies land in full and health brands lift the growth rate of the combined portfolio. Faster debt paydown allows buybacks to resume and earns a better multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 141,  // est.: $106M for nine months, annualized, before Kenvue
    gaapNi: 3300,  // TTM, inflated by discontinued operations
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'KMB alone, before Kenvue. SBC is about 4% of net income, which includes gains on discontinued operations. No buybacks in 2026. Pristine.',
  },
  debtSafety: {
    netDebt: 18856,  // est. pro forma, see debt
    ebitda: 7010,  // KMB $3.53B + Kenvue $3.48B, before synergies
    capexToOcf: 0.32,  // combined
    interestCoverage: 6.0,  // est.: combined EBIT over both interest bills plus new debt
    altmanZ: 3.72,  // KMB alone, pre-deal
    fy: 'est. pro forma',
    note: 'Estimated net debt is about 2.7x combined EBITDA. RED on the rule because capex takes about a third of operating cash flow. Refresh when combined figures are published in February 2027.',
  },
});
