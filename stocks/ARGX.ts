import { defineStock } from './defineStock';

export const ARGX = defineStock({
  ticker: 'ARGX',
  name: 'argenx',
  sector: 'Biotech · Immunology',
  themeColor: '#5b2d8e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 1157.28,
  fairPriceRange: '$920 - $1,490',  // 25 analysts, avg $1,260 (stockanalysis, Dec 14 2026)
  shares0: 64.9,  // Q3 2026 diluted; 62.7M outstanding. 1 ADS = 1 share
  rev25: 4240,  // FY2025A, reported in USD; revGrowth[0] = FY26 (consensus $6.50B)
  fcfMargin25: 0.16,  // FY2025 FCF $679M
  taxRate: 0.15,  // est.
  cash: 3700,  // Sep 30 2026, after ~$2.1B paid for Forte Biosciences
  debt: 47,  // leases (stockanalysis, Oct 2026)
  beta: 0.5,  // est.; published -0.04 is not usable
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 28.8,  // FY26E USD consensus (Dec 14 2026, range $27.71-30.56); FY27E $38.65 (+34%)
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 22, 2026), all USD
  // Product sales $1,721M (+54%, +13% QoQ), operating profit $486M, net profit
  // $506M, diluted EPS $7.80 (vs $5.18). 9M: product sales $4,534M, diluted EPS
  // $20.81. GUIDE 2026: R&D plus SG&A ~$4B including Forte deal costs. Forte adds
  // FB102, moving to Phase 3 in celiac disease. Dec 2: empasiprubart met its main
  // goal against IVIG in the Phase 3 MMN trial. Next: myositis filing, ITP data in
  // 1H 2027, CIDP data in 2H 2027.

  analystConsensus: { rating: 'Buy', targetLow: 920, targetMedian: 1270, targetHigh: 1490, numAnalysts: 25 },  // stockanalysis.com (Dec 14 2026)
  epsCagr: [9, 20, 27],  // Base: ~+34% in FY27 per consensus, then 25/18/14/11%
  exitPE: [16, 23, 28],  // ~40x FY26E, ~30x FY27E today; 23x for low-teens growth by year five
  prob: [25, 50, 25],
  revGrowth: [
    [0.52, 0.16, 0.08, 0.05, 0.03],  // Bear: FcRn rivals split the myasthenia market
    [0.53, 0.24, 0.18, 0.14, 0.11],
    [0.54, 0.3, 0.25, 0.2, 0.16],
  ],
  fcfMargin: [
    [0.18, 0.22, 0.22, 0.22, 0.22],
    [0.2, 0.26, 0.3, 0.33, 0.35],
    [0.21, 0.29, 0.35, 0.39, 0.41],
  ],
  exitMultiple: [10, 16, 20],
  desc: [
    'Competing FcRn drugs and oral options take new patients, price pressure builds, and spending on new indications grows faster than sales. EPS compounds only about 9% and the multiple falls to 16x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'VYVGART keeps widening in myasthenia gravis and CIDP, muscle disease is added, and empasiprubart launches as a second product. EPS follows consensus next year and then slows, about 20% a year in all, with a 23x exit. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'VYVGART becomes the standard across several autoimmune diseases, empasiprubart wins in CIDP as well as MMN, and the celiac program delivers. EPS compounds about 27% and earns 28x as a multi-product leader. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.28, 0.42, 0.48],
  bullMaOptVal: false,
  burry: {
    sbc: 254,  // TTM Jun 2026
    gaapNi: 1880,  // TTM IFRS
    buyback: 44,  // TTM Jun 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is ~13.5% of net income, ~2.5x amplified by the share price and barely offset by buybacks: ~35% estimated.',
  },
  debtSafety: {
    netDebt: -3653,
    ebitda: 1900,  // TTM
    fy: 'Q3 2026',
    note: 'Net cash ~$3.7B even after buying Forte. GREEN.',
  },
});
