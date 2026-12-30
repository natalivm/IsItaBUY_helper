import { defineStock } from './defineStock';

export const LDNXF = defineStock({
  ticker: 'LDNXF',
  name: 'London Stock Exchange Group (US OTC)',
  sector: 'Exchanges · Financial Data',
  themeColor: '#001eff',
  updatedOn: '12/29',
  lastReportTag: 'H1 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 142.45,
  fairPriceRange: '$135 - $179',
  shares0: 510,
  rev25: 12150,
  fcfMargin25: 0.37,
  taxRate: 0.24,
  cash: 5630,
  debt: 17970,
  beta: 0.7,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 6.25,  // FY26E £4.81 (Oct 23 2026) at ~1.30 USD/GBP; the US line is the ordinary share; FY27E is £5.37
  rsRating: 95,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'rising',
  aiImpact: 'DISRUPTION_RISK',
  analystConsensus: { rating: 'Buy', targetLow: 135, targetMedian: 154, targetHigh: 179, numAnalysts: 16, asOf: 'Oct 23, 2026' },  // S&P Global consensus via stockanalysis.com

  // Ordinary share as quoted over the counter in the US, where few shares trade. Owner of
  // the London exchange, the LCH clearing house and Refinitiv data. FY26E revenue £9.97B (+6.7%), EPS
  // £4.81 (+15%); trailing FCF ~$5.0B. Based on the October consensus; I did not find the Q3 trading
  // update. Targets are the London consensus converted at the same rate. BEAR: fear that AI makes
  // financial data cheaper has weighed on the shares. Morgan Stanley likes it for tokenized assets.

  prob: [25, 50, 25],
  revGrowth: [
    [0.06, 0.04, 0.03, 0.03, 0.03],
    [0.067, 0.068, 0.07, 0.07, 0.07],
    [0.07, 0.08, 0.085, 0.085, 0.08],
  ],
  fcfMargin: [
    [0.34, 0.33, 0.33, 0.33, 0.33],
    [0.37, 0.38, 0.39, 0.4, 0.41],
    [0.38, 0.4, 0.42, 0.43, 0.44],
  ],
  exitMultiple: [9.8, 13.7, 16.2],
  epsCagr: [5, 10, 13],
  exitPE: [15, 21, 25],
  bullMaOptVal: false,
  desc: [
    'AI tools make parts of its data business a commodity. EPS grows ~5% and the P/E falls to 15x. 5yr target {target} ({cagr} annualized).',
    'Data grows mid-single digits, clearing grows faster and buybacks add. EPS compounds ~10% at 21x. 5yr target {target} ({cagr} annualized).',
    'Its data becomes a source AI models must license, and digital markets launch. EPS compounds ~13% at 25x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 12350,
    ebitda: 4170,
    capexToOcf: 0.04,
    interestCoverage: 6.84,
    fy: 'TTM, USD',
    note: 'About 3.0x, though the reported totals include clearing-house balances. Capex and interest cover pass; no Altman Z was available.',
  },
});
