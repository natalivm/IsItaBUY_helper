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
  cash: 1193,  // Sep 30 2026 cash and securities. The $210M voucher sale (8-K, Dec 14) still needs antitrust clearance, so it is not counted
  debt: 1279,  // Sep 30 2026, before the new $400M loan, which adds about as much cash as debt: converts $683M + credit facility $195M + royalty-sale liability $400M
  beta: 1.3,
  costDebt: 0.09,  // new $400M loan at SOFR + 5.5%
  modelType: 'DCF_ADVANCED',  // loss-making launch story
  rsRating: 27,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // FY2026 (reported Nov 12, 2026; year ended Sep 30)
  // Revenue $450.8M (vs $829.4M: partner milestones are lumpy), R&D $739M (+22%), SG&A
  // $202M (+63% for the launch), $215M for a priority review voucher, net loss $724M
  // (-$5.11). Fiscal Q4: revenue $37.8M vs $66.3M consensus, EPS -$3.04 vs -$1.59.
  // REDEMPLO (plozasiran) for FCS: ~$6.6M of sales in the year; 950 new prescriptions
  // by quarter end and over 1,250 by early November, 50-60 a week, 860+ prescribers.
  // SHTG: Phase 3 cut triglycerides ~80% and acute pancreatitis 78% vs placebo; filed
  // Nov 2 under an FDA fast pilot, US launch planned for Q2 2027 (was second half).
  // Cash and securities $1,193M. A new $400M loan (SOFR + 5.5%, due Nov 2031) replaced
  // the $195M facility after year-end. On Dec 14 it announced the sale of the voucher for $210M.
  // No revenue guidance is given. Consensus not found.
  // Bear point: product sales are tiny against ~$940M of yearly spending, equity is
  // down to $50M, Ionis is already selling into SHTG, and its early launch was guided
  // softer than expected. Obesity data in December did not lift the stock.
  // Sources: company press release (BioSpace), Finviz report analysis, 8-K of Dec 14
  // (headline only). The call transcript was not read.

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
    'First-year sales of REDEMPLO were only a few million dollars, so the case rests on the larger SHTG use. Approval arrives in 2027 and plozasiran becomes a solid second entrant, with partner payments and royalties filling out revenue. The company reaches positive cash flow around the fourth year. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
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
    netDebt: 86,  // as reported Sep 30 2026, before the voucher sale
    ebitda: -680,  // est. from the operating loss
    // capexToOcf omitted: operating cash flow is negative, so the ratio is undefined
    interestCoverage: -2.45,  // TTM Jun 2026
    altmanZ: 2.1,
    fy: 'FY26',
    note: 'Debt and royalty obligations roughly equal cash while the company loses money, so RED by rule. Cash of ~$1.2B, plus $210M once a voucher sale agreed in December closes, covers the near term.',
  },
});
