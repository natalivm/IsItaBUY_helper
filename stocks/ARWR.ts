import { defineStock } from './defineStock';

export const ARWR = defineStock({
  ticker: 'ARWR',
  name: 'Arrowhead Pharmaceuticals',
  sector: 'Biotech · RNAi Therapeutics',
  themeColor: '#1b75bc',
  updatedOn: '12/24',
  lastReportTag: 'FY2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 44.27,
  fairPriceRange: '$107.71 avg',  // 15 analysts (stockanalysis, Oct 31 2026), before the year-end miss; low and high not found
  shares0: 158,  // 141.3M outstanding (Sep 30 2026) plus ~12% allowance for converts, stock pay and raises
  rev25: 451,  // FY2026A (Sep year-end), all partner revenue; revGrowth[0] = the next 12 months. Year-end moves to December in 2027
  fcfMargin25: -0.63,  // FY2026 FCF -$284M, incl. ~$215M for a priority voucher
  taxRate: 0.21,  // est.; no tax near term
  cash: 1193,  // Sep 30 2026 cash and securities
  debt: 1279,  // Sep 30 2026: converts $683M + credit facility $195M + royalty-sale liability $400M
  beta: 1.3,
  costDebt: 0.09,  // new $400M loan at SOFR + 5.5%
  modelType: 'DCF_ADVANCED',  // loss-making launch story
  rsRating: 27,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // FY2026 (reported Nov 12, 2026; year ended Sep 30)
  // Revenue $451M (vs $829M: partner milestones are lumpy), R&D $739M, SG&A $202M,
  // $215M spent on a priority review voucher, net loss $724M (-$5.11). REDEMPLO
  // (plozasiran) for FCS: 950 new prescriptions by quarter end, sales not split
  // out. Both Phase 3 trials in severe high triglycerides (SHTG) met their goals;
  // filed with priority review, US launch planned for Q2 2027. Obesity data in
  // December were called positive but the stock fell. Consensus not found.

  prob: [30, 45, 25],
  revGrowth: [
    [-0.2, 0.25, 0.35, 0.3, 0.22],  // Bear: few milestones, slow SHTG uptake against olezarsen
    [-0.1, 0.55, 0.55, 0.4, 0.28],  // Base (est.): SHTG launch mid-2027, ~$1.75B revenue in year five including partners
    [0.2, 0.8, 0.65, 0.45, 0.35],  // Bull: SHTG becomes a multi-billion class and partners pay on time
  ],
  fcfMargin: [
    [-1.2, -0.55, -0.15, 0.05, 0.12],  // Bear: research is cut to protect cash
    [-1.0, -0.45, -0.06, 0.13, 0.23],
    [-0.7, -0.15, 0.17, 0.29, 0.35],
  ],
  exitMultiple: [12, 16, 18],
  desc: [
    'Plozasiran is approved for SHTG but a rival drug got there first and payers restrict access, while partner milestones thin out. Losses run on and new shares are needed to fund them. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'SHTG approval arrives in 2027 and plozasiran becomes a solid second entrant, with partner payments and royalties filling out revenue. The company reaches positive cash flow around the fourth year. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Plozasiran wins on dosing and pancreatitis data and SHTG proves to be a large market. Partnered heart and rare disease drugs reach the market too, and one obesity program earns a deal. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.2, 0.31, 0.42],
  bullMaOptVal: false,
  burry: {
    sbc: 68,
    gaapNi: -724,
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the framework breaks down: placeholder value.',
  },
  debtSafety: {
    netDebt: 86,
    ebitda: -680,  // est. from the operating loss
    // capexToOcf omitted: operating cash flow is negative, so the ratio is undefined
    interestCoverage: -2.45,  // TTM Jun 2026
    altmanZ: 2.1,
    fy: 'FY26',
    note: 'Debt and royalty obligations roughly equal cash while the company loses money, so RED by rule. Near-term liquidity is fine at ~$1.2B.',
  },
});
