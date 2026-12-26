import { defineStock } from './defineStock';

export const SMWB = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  ticker: 'SMWB',
  name: 'Similarweb Ltd.',
  sector: 'Web Analytics',
  themeColor: '#3b82f6',
  currentPrice: 8.73,
  fairPriceRange: '$10.00 avg',  // MarketBeat, Dec 5 2026
  shares0: 89.63,      // Sep 30 2026 shares outstanding (6-K)
  rev25: 282.6,        // FY2025A $282.6M (was 286.5); revGrowth[0] = FY26 (guide raised to $318-320M, +13%), FY27E $351M (+11%)
  fcfMargin25: 0.05,   // TTM FCF $14.9M / $295.6M (normalized FCF higher)
  taxRate: 0.15,
  cash: 80.2,          // Sep 30 2026
  debt: 43.2,          // operating leases only; no borrowings, $75M credit line undrawn
  beta: 1.62,
  costDebt: 0.0,
  rsRating: 98,  // estimated by rs_rating.py, 2026-12-24 (IBD 86 on 2026-10-11)
  rsTrend: 'flat',
  ratingOverride: 'HOLD',  // Model STRONG BUY/BUY on thin-margin FCF compounding, but a sub-$1B small-cap with structural AI-disruption risk to its core data asset; Street PT only ~$9-12. RS has turned strong (38 → 86, Oct 2026), but the business-model risk, not momentum, drives the HOLD.
  // Q3 2026 UPDATE (Nov 17, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Growth nearly doubled. Revenue $83.0M (+16%, from +9%; guide $80.5-82.5M),
  // non-GAAP op profit $10.1M (12%, guide $7.5-9.5M), first positive GAAP EPS
  // ($0.04), normalized FCF $10.5M (13%; excludes a one-time $4M settlement),
  // reported FCF $4.5M. NRR 104% (from 98%), 114% for $100K+ customers. RPO $334M
  // (+25%); 66% of ARR on multi-year contracts. CALL: AI-related revenue almost 20%
  // of sales (11% at end-2025) and about two-thirds of net new ARR — so far AI
  // customers are buying the data, not replacing it. Multi-year NIQ partnership signed Sep.
  // GUIDE RAISED: FY26 revenue $318-320M, op profit $29-31M (from $24-26M); Q4
  // revenue $83.9-85.9M (+16.7%). 2027 guide in February.
  // Bear points: customers above $25K ARR fell to 1,790 from 1,828; founder-CEO Or
  // Offer has handed over to Michael Akkerman; shekel costs. No customer above 10%.
  // Model: FY26 growth locked to the guide in all three cases. FY27+ HELD: the
  // exit rate (~16%) is above the base +11%, but no post-print FY27 consensus was
  // found. Street target below is the MarketBeat average of Dec 5.
  // Sources: Similarweb 6-K (Q3 2026); Motley Fool transcript (via Webull).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 12, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $77.2M (+9%), non-GAAP op profit $6.5M (8%), FIRST positive GAAP
  // operating profit ($0.7M), normalized FCF $8.7M (11th straight positive
  // quarter). FY26 GUIDE RAISED: revenue $314-318M, non-GAAP op profit
  // $24-26M. Q3: $80.5-82.5M / $7.5-9.5M. Street: Buy (8), PT $9-12 (median
  // $11); FY26E $316.5M / EPS $0.21, FY27E $351.3M / $0.31.
  // ─────────────────────────────────────────────────────────────────────────
  aiImpact: 'DISRUPTION_RISK',


  analystConsensus: { rating: 'Buy', targetAvg: 10, asOf: 'Dec 5, 2026' },  // MarketBeat, after the latest report. Moderate Buy. Before it: $9-12, median $11 (Sep 25)
  revGrowth: [
    [0.125, 0.05, 0.05, 0.04, 0.04],  // FY26 locked by 9M actuals + Q4 guide
    [0.13, 0.11, 0.10, 0.09, 0.08],
    [0.132, 0.15, 0.14, 0.13, 0.12],
  ],
  fcfMargin: [0.068, 0.08, 0.092],
  exitMultiple: [12, 16, 19],
  desc: [
    'LLM-first browsing (ChatGPT, Perplexity) fundamentally undermines web traffic measurement — the core data asset loses relevance as user behavior shifts away from traditional URLs. ' +
      'The AI data deals behind the Q3 2026 rebound prove one-off, and enterprise churn returns. Revenue growth stalls at mid-single digits. Thin ~6.8% FCF margins leave no room for reinvestment. Multiple compresses to 12x on terminal decline narrative. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 revenue grew 16% and retention climbed back above 100% on AI-related data deals; AI-related sales are now almost a fifth of revenue. Web analytics stays relevant for enterprise SEO and competitive intelligence. ' +
      'Growth settles back to high-single to low-double digits. FCF margins inch to ~8% but remain thin. Valued at 16x as a small-cap data vendor with niche utility but no structural moat. 5yr target {target} ({cagr} annualized).',
    'Enterprise demand for competitive intelligence proves resilient — AI data licensing keeps driving most new business and the NIQ partnership adds a channel. Revenue sustains low-to-mid-teens growth. ' +
      'FCF margins expand to ~9%. Market re-rates to 19x. Even in bull case, thin margins and small scale cap the absolute upside. 5yr target {target} ({cagr} annualized).',
  ],

  bullMaOptVal: 3.98 * 83.5 * 0.07,

  debtSafety: {
    netDebt: -37,          // Sep 30 2026: $80.2M cash − $43.2M operating leases
    ebitda: 33,            // FY26E non-GAAP op profit ~$30M (guide) + D&A
    fy: 'FY26E',
    note: 'Net cash ~$37M including lease debt; no funded borrowings. Balance sheet is clean for a small-cap SaaS.',
  },
});
