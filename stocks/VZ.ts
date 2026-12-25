import { defineStock } from './defineStock';

export const VZ = defineStock({
  ticker: 'VZ',
  name: 'Verizon Communications',
  sector: 'Telecom · Wireless & Broadband',
  themeColor: '#cd040b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-29',  // stockanalysis.com, Dec 19 2026
  currentPrice: 51.29,
  fairPriceRange: '$40 - $56',  // 24 analysts, stockanalysis.com, Dec 2026
  analystConsensus: { rating: 'Buy', targetLow: 40, targetMedian: 50, targetHigh: 56, numAnalysts: 24 },  // stockanalysis.com, Dec 2026
  shares0: 4140,  // stockanalysis.com, Dec 2026
  rev25: 138190,  // FY2025 actual; revGrowth[0] = FY26 ($140.15B consensus)
  fcfMargin25: 0.146,  // ~$20.1B, implied by the 2026 FCF growth guide
  taxRate: 0.23,  // est.
  cash: 4500,  // Sep 30 2026
  debt: 166200,  // Sep 30 2026 total debt, of which $136.1B unsecured; leases excluded
  beta: 0.5,  // published 0.24, floored, est.
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 5.05,  // FY2026 adjusted EPS guide $5.04-5.06. FY27 not found; the 9.6x forward P/E on Dec 18 implies ~$5.23 for the next 12 months, base year one $5.25
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no visible AI revenue

  // Q3 2026 (reported Oct 26, 2026): revenue $34.3B (+1.5%), adj. EPS $1.31
  // (+8.3%), adj. EBITDA $13.8B (+8%, 40.2% margin), postpaid phone net adds
  // 406,000. Nine-month FCF $18.0B (+14%).
  // Raised 2026 guide: adj. EPS $5.04-5.06, FCF $22.44-22.54B, capex
  // $16.0-16.5B, buybacks up to $4.5B. The return here excludes the dividend.

  epsCagr: [0, 4, 6],  // Base: cost cuts and buybacks on ~1-2% revenue growth; 2026 +7% is not a run rate
  exitPE: [8, 10, 12],  // ~10x today
  prob: [25, 50, 25],
  revGrowth: [
    [0.012, 0.0, 0.0, 0.0, 0.0],  // Bear
    [0.014, 0.015, 0.015, 0.015, 0.015],  // Base
    [0.015, 0.025, 0.025, 0.025, 0.02],  // Bull
  ],
  fcfMargin: [
    [0.155, 0.145, 0.14, 0.14, 0.14],  // Bear
    [0.16, 0.163, 0.165, 0.167, 0.17],  // Base
    [0.16, 0.17, 0.175, 0.18, 0.185],  // Bull
  ],
  exitMultiple: [6, 7, 8],
  ebitdaProxy: [0.36, 0.39, 0.41],
  termGrowth: [0.005, 0.01, 0.015],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'The wireless price war returns and cable bundles win customers, so cost cuts only keep earnings flat. The multiple falls to 8x as growth hopes fade. 5-yr target: {target}, {cagr} annualized before dividends.',
    'Customer growth continues at a slower pace, cost cuts and fiber bundles help, and buybacks shave the share count. Earnings grow about 4% a year and the multiple stays near 10x. 5-yr target: {target}, {cagr} annualized, before a large dividend that makes up much of the return.',
    'New management keeps winning phone customers without heavy discounts and debt falls steadily. Earnings grow about 6% a year and the market pays 12x. 5-yr target: {target}, {cagr} annualized before dividends.',
  ],

  burry: {
    sbc: 600,  // est.; not found
    gaapNi: 16420,  // TTM
    buyback: 4000,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 0,
    overstatementSource: 'estimated',
    note: 'SBC is an estimate, but any plausible figure is a few percent of net income and buybacks far exceed it. Nets to about zero.',
  },

  debtSafety: {
    netDebt: 161700,
    ebitda: 52080,  // TTM, stockanalysis.com
    capexToOcf: 0.427,
    interestCoverage: 4.27,
    altmanZ: 1.23,
    fy: 'TTM Q3 2026',
    note: 'Net debt of about $162B is roughly 3.1x EBITDA. Capex is heavy, interest cover is under 5x and Altman Z is low, so the rule reads RED. Cash flow is steady, but leverage is the main weakness.',
  },
});
