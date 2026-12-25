import { defineStock } from './defineStock';

export const ARM = defineStock({
  ticker: 'ARM',
  name: 'Arm Holdings',
  sector: 'Semiconductors · CPU IP & Licensing',
  themeColor: '#0091bd',
  updatedOn: '12/24',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 184.79,
  fairPriceRange: '$125 - $500 ($268 avg)',  // stockanalysis.com, Nov 17 2026
  shares0: 1070,  // 1.07B; one ADS = one ordinary share; US dollar reporter
  rev25: 4920,  // FY26A (Mar 2026); revGrowth[0] = FY27 (consensus $6.10B, +24%)
  fcfMargin25: 0.22,  // TTM FCF $1.21B on $5.46B
  taxRate: 0.17,  // est.
  cash: 3620,  // as shown by stockanalysis, Dec 2026
  debt: 500,
  beta: 3.98,  // 5Y as published; short, volatile history
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 2.27,  // FY27E non-GAAP consensus (2.11-2.45) vs FY26A $1.77 (+28%). Next-12-month EPS implied by the 61x forward P/E ~$2.57; FY28E not found. TTM GAAP EPS only $0.88
  rsRating: 78,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',  // data center royalties doubled YoY in Q2 FY27

  // Q2 FY27 (reported Nov 4, 2026)
  // Revenue $1.44B (+27%): license and other $773M (+50%, ~$100M above plan, of
  // which $209M from SoftBank), royalties $670M (+8%). Non-GAAP EPS $0.52 (+33%),
  // operating margin 44.2% (+300 bps), opex $774M (+19%). ACV +12%. TTM FCF $1.1B.
  // Data center royalties doubled, physical AI +50%, edge AI about flat.
  // GUIDE Q3: revenue $1.54B +/- $50M (+24%), EPS $0.56 +/- $0.04, opex ~$825M;
  // royalties up only low single digits YoY.
  // CALL: own AGI CPU target raised to up to $2B across FY27-28 (was over $1B),
  // Meta the lead customer, first shipments in Q4 FY27. Arm share of hyperscaler
  // server CPUs seen above 60% by end of 2026.
  // Bear point: growth leans on lumpy licenses, a good part from its own parent;
  // the first chip carries only 30-40% gross margin, far below the IP business;
  // memory prices are cutting low- and mid-tier phone units; wafer, substrate
  // and memory supply is tight.
  // Model unchanged: the guide fits the $2.27 consensus, which needs a strong Q4.
  // TTM: GAAP NI $936M, EBITDA $1.13B. SBC and buybacks: stockanalysis cash-flow
  // page, TTM to Jun 30 2026. Source for the quarter: full call transcript (Webull).

  analystConsensus: { rating: 'Buy', targetLow: 125, targetMedian: 260, targetHigh: 500, numAnalysts: 43 },  // stockanalysis.com (Nov 17 2026)

  epsCagr: [13, 25, 35],  // Base: ~28% early on royalties and own chips, then a fade toward 20%
  exitPE: [22, 35, 42],  // ~81x FY27E today; 35x is still a premium multiple at year 5
  prob: [25, 50, 25],
  revGrowth: [
    [0.21, 0.14, 0.11, 0.09, 0.08],
    [0.24, 0.25, 0.24, 0.21, 0.18],
    [0.27, 0.35, 0.33, 0.28, 0.24],
  ],
  fcfMargin: [
    [0.2, 0.2, 0.22, 0.24, 0.25],
    [0.2, 0.22, 0.25, 0.28, 0.31],
    [0.22, 0.26, 0.3, 0.34, 0.37],
  ],
  exitMultiple: [16, 26, 32],
  desc: [
    'Smartphone weakness and customer resistance to Arm selling its own chips slow royalty growth. EPS grows ~13% a year and the multiple falls to 22x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Licensing jumped 50% last quarter and data center royalties doubled, but total royalties rose only 8% as phones stalled. Data center share gains keep growth strong, while its own chips add revenue at lower margins. EPS compounds at ~25% and the multiple compresses to 35x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Arm becomes the default CPU for AI servers and its own silicon succeeds alongside customers. EPS compounds at ~35% and the multiple holds at 42x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.33, 0.43, 0.48],
  bullMaOptVal: false,

  burry: {
    sbc: 1154,
    gaapNi: 1044,
    buyback: 722,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q1 FY27',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC of about $1.15B exceeds GAAP net income of $1.04B and is far larger than buybacks, so on Burry\'s method nothing is left for owners after stock pay.',
  },
  debtSafety: {
    netDebt: -3120,
    ebitda: 1130,
    fy: 'TTM Q2 FY27',
    note: 'Net cash ~$3.1B. Step 1 GREEN.',
  },
});
