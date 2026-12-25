import { defineStock } from './defineStock';

export const AEHR = defineStock({
  ticker: 'AEHR',
  name: 'Aehr Test Systems',
  sector: 'Semiconductor Equipment · Burn-in Test',
  themeColor: '#dc2626',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 50.7,
  fairPriceRange: '$110 - $175',  // stockanalysis.com, targets last set Sep 10 2026: median $120, average $128
  shares0: 33.5,  // Q1 FY27 diluted; 32.8M outstanding
  rev25: 50,  // FY2026 (May 2026); revGrowth[0] = FY2027 (now ends Jun 25 2027)
  fcfMargin25: -0.11,  // FCF -$5.4M
  taxRate: 0.21,  // est.
  cash: 105.1,  // Sep 25 2026, incl. restricted cash
  debt: 9.9,  // leases; no borrowings
  beta: 2.5,  // est. cap: published 5Y beta is 3.36
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',  // guided to a 20%+ net margin this year
  baseEps: 0.9,  // est. FY27E: guidance floor of 20% non-GAAP net margin on $150M over 33.5M shares. Consensus $0.75 predates the raise; FY28E $1.38 likewise
  rsRating: 86,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',  // orders come from AI processor and accelerator customers

  // Q1 FY27 (reported Nov 2026): revenue $33.0M (+200%). GAAP EPS $0.21,
  // non-GAAP $0.28, non-GAAP GM 48.5%. Bookings $46.7M, backlog $100.9M,
  // effective backlog $109.3M. FY27 revenue guide raised to $150M from $130-150M;
  // non-GAAP net income at least 20% of revenue. A hyperscaler takes more than a
  // dozen Sonoma systems a month; a lead AI customer reordered $22M in August.
  // Next report is estimated for Jan 7 2027 (unconfirmed).

  analystConsensus: { rating: 'Strong Buy', targetLow: 110, targetMedian: 120, targetHigh: 175, numAnalysts: 6 },  // stockanalysis.com, targets as of Sep 10 2026
  epsCagr: [5, 23, 36],  // Base: ~+70% in FY28, then a fade that includes a flat year
  exitPE: [16, 25, 32],  // equipment-cycle multiple, far below today
  prob: [35, 45, 20],
  // Base: FY27 $150M guide; FY28 a little above the older $212M consensus
  revGrowth: [
    [1.9, 0.1, -0.25, 0.1, 0.05],
    [2.0, 0.5, 0.25, 0.08, 0.05],
    [2.1, 0.7, 0.4, 0.2, 0.15],
  ],
  // est.
  fcfMargin: [
    [0.08, 0.08, 0.05, 0.08, 0.09],
    [0.1, 0.16, 0.19, 0.2, 0.2],
    [0.12, 0.2, 0.24, 0.26, 0.27],
  ],
  exitMultiple: [8, 15, 20],
  ebitdaProxy: [0.14, 0.27, 0.33],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'A lead customer finishes its build and orders dry up, as happened when silicon carbide demand faded. Sales fall back and the shares trade like an ordinary small equipment maker. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'AI burn-in demand delivers this year\'s guidance and another strong year, then flattens as customers digest equipment. Earnings are several times larger, but the multiple falls by more than half. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Wafer-level burn-in becomes a standard step for AI chips and a dozen customers move into production. Growth lasts well beyond the first build-out. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 7.5,  // est.: $1.88M in Q1 FY27 x 4
    gaapNi: -7.1,  // FY26
    buyback: 4.5,  // Q1 FY27 tax withholding on RSUs, not a buyback program
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss in FY26, so 100% is a placeholder. Q1 FY27 was profitable ($7.2M GAAP) with SBC of only $1.9M, so a full-year FY27 reading should look far better.',
  },
  debtSafety: {
    netDebt: -95.2,
    ebitda: -11.3,  // FY26
    fy: 'Q1 FY27',
    note: 'Net cash of ~$95M and no borrowings. Step 1 GREEN.',
  },
});
