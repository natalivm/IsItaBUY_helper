import { defineStock } from './defineStock';

export const EXEL = defineStock({
  ticker: 'EXEL',
  name: 'Exelixis',
  sector: 'Biotech · Oncology',
  themeColor: '#00a19a',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 67.57,
  fairPriceRange: '$41 - $78',  // 17 analysts, avg $61.36 (stockanalysis, Nov 2026)
  shares0: 244,  // stockanalysis, Dec 2026
  rev25: 2320,  // FY2025A; revGrowth[0] = FY26 (guide $2.50-2.55B, consensus ~$2.56B)
  fcfMargin25: 0.38,  // FY2025 FCF $876M
  taxRate: 0.17,  // guided 16-18%
  cash: 1400,  // stockanalysis, Dec 2026
  debt: 162,  // mostly leases
  beta: 0.43,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 3.75,  // FY26E non-GAAP consensus (Nov 2026, range $3.49-3.94); FY27E $4.27 (+14%)
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 29, 2026)
  // Revenue $658.7M (+10%), net product revenue $604.9M (+11%). GAAP EPS $0.85,
  // non-GAAP $0.94. GUIDE 2026 unchanged: revenue $2.50-2.55B, product $2.30-2.35B,
  // tax rate cut to 16-18%. Zanzalintinib in colorectal cancer: FDA date moved
  // three months to Mar 3 2027. Settled generics of cabozantinib may launch from
  // Jan 1 2031 (one 505(b)(2) product Dec 1 2030; MSN no earlier than Jan 15 2030
  // pending litigation), so the fifth year of the EPS path is the cliff year.
  // TTM buybacks ~$1.2B; $402M used of the $750M May 2026 program.

  analystConsensus: { rating: 'Buy', targetLow: 41, targetMedian: 59, targetHigh: 78, numAnalysts: 17 },  // stockanalysis.com (Nov 2026)
  epsCagr: [-8, 4, 12],  // Base: EPS rises to ~$6 by 2030, then loses ~a quarter when generics arrive in 2031
  exitPE: [10, 13, 16],  // ~18x today; a drug maker just past its main patent expiry earns less
  prob: [25, 50, 25],
  revGrowth: [
    [0.09, 0.05, 0.02, 0.0, -0.08],
    [0.1, 0.1, 0.09, 0.08, 0.03],
    [0.11, 0.14, 0.16, 0.15, 0.12],  // zanzalintinib adds several uses
  ],
  fcfMargin: [
    [0.42, 0.38, 0.35, 0.33, 0.28],
    [0.44, 0.43, 0.43, 0.43, 0.41],
    [0.45, 0.45, 0.46, 0.47, 0.47],
  ],
  exitMultiple: [6, 9, 12],
  desc: [
    'Generic cabozantinib arrives on or before the settled date and zanzalintinib stays a niche colorectal drug. Buybacks cushion the fall but cannot hide it. EPS shrinks about 8% a year over the period and the multiple falls to 10x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'CABOMETYX grows until the end of the decade and buybacks add to EPS, then generics take a large bite in the final year while zanzalintinib fills part of the hole. Net EPS growth is about 4% a year and the multiple settles at 13x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Zanzalintinib wins approval in colorectal, kidney and neuroendocrine cancers and takes over from CABOMETYX before generics arrive. EPS compounds about 12% through the patent expiry and holds 16x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.0, 0.01, 0.025],
  bbRate: [0.03, 0.04, 0.045],
  ebitdaProxy: [0.33, 0.45, 0.52],
  bullMaOptVal: false,
  burry: {
    sbc: 113,
    gaapNi: 885,  // TTM Sep 2026
    buyback: 1194,  // TTM Jun 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC is ~13% of GAAP net income, ~2.5x amplified, then offset by buybacks ten times its size: ~10% estimated.',
  },
  debtSafety: {
    netDebt: -1238,
    ebitda: 1030,  // TTM
    fy: 'Q3 2026',
    note: 'Net cash ~$1.2B with strong free cash flow. GREEN.',
  },
});
