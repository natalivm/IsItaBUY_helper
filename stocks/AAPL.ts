import { defineStock } from './defineStock';

export const AAPL = defineStock({
  ticker: 'AAPL',
  name: 'Apple',
  sector: 'Consumer Electronics · Devices & Services',
  themeColor: '#a3aaae',
  updatedOn: '12/24',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 345.67,
  fairPriceRange: '$250 - $425 ($350 avg)',  // stockanalysis.com, Dec 21 2026
  shares0: 14530,         // 14.53B (stockanalysis, Dec 24 2026)
  rev25: 478830,          // FY26A (Sep 26 2026) $478.83B; revGrowth[0] = FY27 (consensus $528.7B, +10%)
  fcfMargin25: 0.284,     // FY26 FCF $136.06B
  taxRate: 0.17,          // est.
  cash: 136940,           // cash + marketable securities, Sep 2026
  debt: 80110,            // commercial paper and term debt, Sep 26 2026 (release)
  beta: 1.07,
  costDebt: 0.035,        // est.
  modelType: 'EPS_PE',
  baseEps: 9.41,          // FY27E GAAP consensus (range 8.16-10.06) vs FY26A $8.98 (+5%). FY28E is paywalled: not found
  rsRating: 90,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',    // no AI revenue line in reported results; Siri AI is a cost so far

  // Q4 FY26 (reported Nov 2, 2026)
  // Revenue $114.5B (+12%), EPS $2.10 vs $1.85 (+14%, incl. $0.05 of tariff refunds).
  // iPhone $57.6B (+17%), Mac $10.8B (+24%), iPad $6.2B (-10%), wearables $8.3B (-8%),
  // Services $31.6B (+10%). Greater China $17.5B (+21%). Gross margin 47.9%, about 1
  // point of it from tariff refunds. R&D +32%.
  // FY26: revenue $478.83B (+15%), iPhone +21%, Services +13%, China +28%, EPS $8.98
  // (+20%), NI $132.2B, OCF $145.1B, buybacks $86.4B.
  // GUIDE Dec quarter: revenue +7-10%, Services +8-9%, gross margin 45-46%, opex
  // $20.4-20.8B, tax ~17%.
  // CALL (John Ternus, first as CEO): memory pricing "unprecedented", rising again in
  // December and beyond while cheap inventory runs out; Mac and iPad short of memory;
  // Siri AI server costs go through Services cost of sales; net cash neutral is no
  // longer the target.
  // Bear point: gross margin guided 2-3 points below this quarter and Services growth
  // slowing to single digits. FY27 consensus EPS +5% already reflects this, so no
  // model change.
  // Sources: 8-K Ex. 99.1 (SEC), call transcript (The Singju Post).

  analystConsensus: { rating: 'Buy', targetLow: 250, targetMedian: 360, targetHigh: 425, numAnalysts: 44 },  // stockanalysis.com (Dec 21 2026)

  epsCagr: [4, 10, 13],   // Base: mid-to-high single-digit profit growth plus ~2-3%/yr share shrink
  exitPE: [20, 27, 31],   // Today ~36x FY27E; a ~10% grower does not normally hold that
  prob: [25, 50, 25],

  revGrowth: [
    [0.08, 0.02, 0.02, 0.03, 0.03],
    [0.10, 0.07, 0.06, 0.06, 0.05],    // FY27 ~consensus, then fade
    [0.12, 0.09, 0.08, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.26, 0.25, 0.25, 0.25, 0.25],
    [0.27, 0.27, 0.28, 0.28, 0.28],
    [0.28, 0.29, 0.30, 0.30, 0.31],
  ],
  exitMultiple: [15, 20, 24],

  desc: [
    'The strong FY26 iPhone cycle proves to be pulled-forward demand. Component costs keep pressing gross margin, Services growth slows further, and EPS compounds at ~4% while the multiple falls to 20x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Management guides holiday-quarter sales up 7-10% but gross margin down to 45-46% on memory costs. FY27 lands near consensus as lower margin absorbs much of the revenue growth, then EPS compounds at ~10% with buybacks doing a good part of the work. The multiple eases to 27x, still a premium. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Memory costs normalize, new devices extend the upgrade cycle and Services growth recovers. EPS compounds at ~13% and the market keeps paying 31x for the installed base. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.015, 0.02, 0.025],
  ebitdaProxy: [0.33, 0.36, 0.39],   // FY26 EBITDA margin ~36%
  bullMaOptVal: false,

  burry: {
    sbc: 13789,
    gaapNi: 132175,
    buyback: 86390,
    epsBasis: 'GAAP',
    fy: 'FY26',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is ~10% of GAAP net income; the ~1.5x amplifier takes it to ~16% and buybacks above 6x SBC earn the full 20-point offset. Rounded to a 5% floor. Pristine.',
  },

  debtSafety: {
    netDebt: -56830,
    ebitda: 171490,
    fy: 'FY26',
    note: 'Net cash ~$57B including marketable securities. Step 1 GREEN.',
  },
});
