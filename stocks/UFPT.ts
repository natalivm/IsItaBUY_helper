import { defineStock } from './defineStock';

export const UFPT = defineStock({
  ticker: 'UFPT',
  name: 'UFP Technologies',
  sector: 'Healthcare · Medical Device Contract Manufacturing',
  themeColor: '#0f766e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 322.24,
  fairPriceRange: '$350 - $365',  // 4 analysts, avg/median $357.50 (stockanalysis, page stored Dec 19 2026)
  analystConsensus: { rating: 'Buy', targetLow: 350, targetMedian: 357.5, targetHigh: 365, numAnalysts: 4 },  // same source and date
  shares0: 7.75,  // stockanalysis; Q3 diluted average 7.81M
  rev25: 602.8,  // FY2025 revenue $602.8M; revGrowth[0] = FY26 (consensus $662.3M, +9.9%)
  fcfMargin25: 0.1,  // est. TTM FCF $61.4M on $631.6M revenue (9.7%), page stored Oct 27 2026
  taxRate: 0.24,
  cash: 20.6,  // Sep 30 2026
  debt: 96,  // Sep 30 2026: $83.5M LT + $12.5M current, leases excluded
  beta: 1.03,
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 10.8,  // FY2026E adjusted EPS consensus $10.80 (range 10.75-10.86); FY25A $9.76. FY27 consensus not found (paywalled)
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 3, 2026)
  // Sales $172.4M (+11.6%, 11.1% organic), MedTech +12.5%. Gross margin 29.4%
  // vs 27.7%. GAAP EPS $2.64 vs $2.11, adjusted EPS $2.88 vs $2.39, adjusted
  // EBITDA $35.4M (+15.3%). Nine months: sales $500.6M (+10.3%, 7.9% organic),
  // adjusted EPS $8.28 vs $7.34. Total debt cut to $96.0M from $135.5M at year
  // end. No numeric guidance; several acquisitions in progress and a larger
  // credit facility being arranged.

  epsCagr: [5, 11, 15],  // FY25 to FY26 is about +11%; base holds that rate with deleveraging and bolt-ons
  exitPE: [16, 23, 27],  // ~30x today; 23x for a low-double-digit grower with customer concentration
  prob: [25, 50, 25],
  revGrowth: [
    [0.095, 0.03, 0.03, 0.04, 0.04],
    [0.099, 0.09, 0.08, 0.08, 0.07],
    [0.1, 0.13, 0.12, 0.11, 0.1],
  ],
  fcfMargin: [
    [0.09, 0.08, 0.08, 0.08, 0.08],
    [0.1, 0.105, 0.11, 0.11, 0.115],
    [0.105, 0.115, 0.12, 0.125, 0.13],
  ],
  exitMultiple: [10, 14, 17],

  desc: [
    'A large robotic-surgery or patient-support program slows or gets dual-sourced, and growth drops to the pace of the wider device market. EPS compounds at about 5% and the multiple falls to 16x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'MedTech demand keeps organic growth in the high single digits, gross margin holds near 29%, and debt paydown plus small acquisitions lift EPS about 11% a year. The multiple eases from about 30x to 23x as growth matures. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'New programs ramp on time, larger acquisitions are integrated cleanly and margin moves above 30%. EPS compounds at about 15% and the market pays 27x for a scarce small-cap device supplier. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.16, 0.2, 0.22],
  bullMaOptVal: false,

  burry: {
    sbc: 11.6,  // est. annualized from $8.7M in nine months
    gaapNi: 79,  // est. $59.0M in nine months plus a Q4 near Q3
    buyback: 0,  // none found in the Q3 release
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is about 15% of GAAP net income; the stock roughly doubled in three years (2.5x amplifier) and no buyback offsets dilution, so about 35% estimated. Critical, at the low end.',
  },

  debtSafety: {
    netDebt: 75.4,
    ebitda: 122,  // est. $94.0M in nine months plus a Q4 near $28M (GAAP EBITDA)
    fy: 'FY26E',
    note: 'Net debt about $75M against about $122M of EBITDA (0.6x, GREEN). A larger acquisition would raise this.',
  },
});
