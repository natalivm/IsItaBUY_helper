import { defineStock } from './defineStock';

export const ANF = defineStock({
  ticker: 'ANF',
  name: 'Abercrombie & Fitch Co.',
  sector: 'Consumer · Apparel Retail',
  themeColor: '#1f2a44',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 186.39,
  fairPriceRange: '$172.77 avg',  // 13 analysts, MarketBeat, Dec 24 2026; UBS is at $220. The last full range was $134-185 in Oct, before Q3
  analystConsensus: { rating: 'Hold', targetAvg: 172.77, numAnalysts: 13, asOf: 'Dec 24, 2026' },  // MarketBeat, after the latest report. Before it: $134-185, median $165
  shares0: 42.3,  // Q3 weighted basic 42.27M
  rev25: 5270,  // FY2025 (ended Jan 31 2026) $5.27B; revGrowth[0] = FY2026 (ends Jan 2027, guide ~+6%)
  fcfMargin25: 0.106,  // TTM Oct 2026 page
  taxRate: 0.28,  // FY26 guide
  cash: 734,  // Oct 31 2026: $724.1M cash + $9.9M securities
  debt: 0,  // no borrowings listed on the Q3 release; $1.26B of operating leases excluded
  beta: 1.2,  // published 1.01; est. up for apparel
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 11.7,  // FY2026 guide midpoint $13.80 LESS $2.10 of one-time tariff refunds booked YTD. Consensus after Q3 is $13.92 (MarketBeat, Dec 24), also including refunds; the October forward P/E implied ~$12.56 for the next 12 months
  rsRating: 95,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // apparel retailer

  // Q3 FY26 (reported Nov 24, 2026): net sales $1,435M (+11%, comps +6%),
  // Hollister +11%, Abercrombie +12%. Operating margin 15.5%, EPS $3.82 against
  // $2.36, including $0.40 of tariff refunds.
  // FY26 guide raised: sales ~+6%, operating margin 14.5-15.0%, EPS $13.70-13.90,
  // buybacks at least $500M, capex ~$260M. Q4: sales ~+7%, EPS $4.40-4.60.
  // Street after the print (Dec 24): 6 Buy / 7 Hold, average target $172.77.

  epsCagr: [-3, 7, 11],  // Base: ~3-4% operating profit growth plus a shrinking share count; year one ~$12.52
  exitPE: [9, 13, 15],  // fashion retail; the stock was at ~12x forward in October
  prob: [25, 50, 25],
  revGrowth: [
    [0.06, -0.02, 0.0, 0.01, 0.01],  // Bear
    [0.06, 0.05, 0.04, 0.03, 0.03],  // Base
    [0.065, 0.08, 0.07, 0.06, 0.05],  // Bull
  ],
  fcfMargin: [
    [0.09, 0.06, 0.06, 0.06, 0.06],  // Bear
    [0.1, 0.09, 0.09, 0.09, 0.09],  // Base
    [0.11, 0.11, 0.11, 0.11, 0.11],  // Bull
  ],
  exitMultiple: [4, 7, 8],
  ebitdaProxy: [0.12, 0.165, 0.185],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.02, 0.04, 0.05],
  bullMaOptVal: false,

  desc: [
    'Fashion turns against one of the two brands, markdowns return and margins slide back toward the industry norm. Buybacks only partly offset it, so earnings shrink about 3% a year and the stock trades at 9x. 5-yr target: {target}, {cagr} annualized.',
    'Both brands keep growing at low to mid single digits with stable margins. Starting from earnings without the tariff refunds, heavy buybacks turn that into about 7% a year of per-share growth, valued at 13x. 5-yr target: {target}, {cagr} annualized.',
    'Hollister and Abercrombie both keep taking share, international scales and margins stay in the mid-teens. Per-share earnings grow about 11% a year and the multiple reaches 15x. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 40,  // est.; not found in the Q3 release
    gaapNi: 610,  // est. FY26: $418M in nine months plus the Q4 EPS guide
    buyback: 500,  // FY26 guide, at least
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 0,
    overstatementSource: 'estimated',
    note: 'SBC is an estimate, as the release does not give it. Buybacks are many times any plausible SBC, so overstatement nets to about zero.',
  },

  debtSafety: {
    netDebt: -734,
    ebitda: 917,  // TTM, stockanalysis.com Oct 2026
    fy: 'TTM',
    note: 'Net cash with no borrowings listed. Store leases of about $1.26B are excluded. GREEN.',
  },
});
