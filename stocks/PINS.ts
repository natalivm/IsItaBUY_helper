import { defineStock } from './defineStock';

export const PINS = defineStock({
  updatedOn: '12/25',
  ticker: 'PINS',
  name: 'Pinterest',
  sector: 'Social Commerce',
  themeColor: '#e60023',
  currentPrice: 20.61,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$25.72 avg',  // MarketBeat consensus, Dec 21 2026
  shares0: 572.6,      // Sep 30 2026 outstanding: 499.4M Class A + 73.3M Class B (Q3 release) — down from ~676M after heavy repurchases
  rev25: 4222,         // FY2025A; revGrowth[0] = FY26 (~+14% on 9M actuals + Q4 guide; the Oct consensus of $4.91B, +16%, is out of reach)
  fcfMargin25: 0.297,
  taxRate: 0.21,
  cash: 1470,          // Sep 30 2026: $654M cash + $816M marketable securities (Q3 release)
  debt: 1196,          // Sep 30 2026: $982M convertible notes (net, issued in 2026) + $214M operating leases
  beta: 1.58,
  rsRating: 78,        // IBD RS per user, 10/11/2026 (was 33)
  rsTrend: 'rising',
  aiImpact: 'DISRUPTION_RISK',
  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // A miss. Revenue $1.174B (+12%, from +18%), BELOW the company's own $1.19-1.21B
  // guide. UCAN $894M (+14%), Europe $193M (flat), RoW $87M (+24%). MAU 661M (+10%,
  // record). Ad impressions +17% but price per ad -4%. Adj. EBITDA $339M (29%,
  // guide $335-355M), FCF $300M (~$1.26B TTM), non-GAAP EPS $0.46 (vs $0.38). Stock
  // fell ~14%. CALL: ~3 points of the slowdown came from the EU ending its de
  // minimis exemption, which pulled cross-border sellers out faster than expected
  // (an ~11-point drag on Europe); ~2 points from Prime Day / World Cup timing. New
  // international sales leaders are still ramping. Google DV360 and Amazon DSP
  // are now plugged in, but demand takes time to build.
  // Q4 GUIDE: revenue $1.425-1.475B (+8-12%, range widened), adj. EBITDA $538-588M;
  // FY26 margin ~30% held. Mgmt aims to get back to mid-to-high teens growth, no
  // date given; cross-border spend is not expected back for the holidays.
  // Model: FY26 +16%→+14%, FY27 +12%→+10% (the Q4 guide midpoint), bear and bull
  // FY26 to the same range. Margins HELD: the ~30% EBITDA guide did not move.
  // Balance sheet: $1.47B cash and securities vs $982M of convertible notes issued this
  // year; $2.0B of buybacks in nine months, none in Q3. GAAP net income $21.5M.
  // Average target refreshed Dec 21 ($25.72); the range below pre-dates the print.
  // Sources: Pinterest Q3 press release; Motley Fool transcript (via Mitrade); StockStory.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 4, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1.18B (+18%, +17% cc; beat), MAU 640M (+11%, record), adj.
  // EBITDA $311M (26%), FCF $270M; GAAP net loss $47M. Q3 GUIDE: revenue
  // $1.19-1.21B (+13-15%), adj. EBITDA $335-355M (above consensus). FY26
  // adj. EBITDA margin outlook raised to ~30%. Stock fell anyway. Street:
  // Buy (38; 19 Hold), PT $22-42 (median $29); FY26E rev $4.91B / EPS $2.02,
  // FY27E $5.55B / $2.40. Stock $21.40 (~10.6× FY26E, ~9.5× TTM FCF), down
  // ~33% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetLow: 22, targetMedian: 29, targetHigh: 42.36, numAnalysts: 38, asOf: 'Aug 20, 2026' },  // before the latest report. After it: average $25.72 (MarketBeat, Dec 21), rating not found
  revGrowth: [
    [0.13, 0.06, 0.05, 0.04, 0.04],   // Bear: FY26 at the low end of the Q4 guide, then GenAI search erodes discovery
    [0.14, 0.10, 0.10, 0.09, 0.08],   // Base: FY26 ≈ $4.8B (9M + Q4 guide), FY27 at the Q4 2026 guided pace
    [0.145, 0.15, 0.14, 0.13, 0.12],   // Bull: GenAI-enhanced shopping layer sustains low-teens growth
  ],
  // Recalibrated 10/11/2026 (targets too high): reported FCF (~30% margin) adds back ~9% of revenue in stock-based pay,
  // so the DCF now uses SBC-adjusted FCF, and ebitdaProxy is set explicitly (it was on the generic default).
  // Was fcfMargin [0.25, 0.30, 0.34] → base $62-71, ~1.7× the highest analyst target, with a bear that still made ~11%/yr.
  fcfMargin: [
    [0.18, 0.16, 0.15, 0.14, 0.14],   // Bear: defensive R&D spend as GenAI search erodes engagement
    [0.21, 0.21, 0.22, 0.22, 0.23],   // Base: ~30% reported FCF less ~9% SBC, modest leverage
    [0.22, 0.24, 0.26, 0.27, 0.28],   // Bull: operating leverage on a GenAI-enhanced commerce platform
  ],
  exitMultiple: [8, 12, 15],         // Was [12, 16, 19]: EV/EBITDA (after SBC) is ~11× today, so the base no longer assumes a re-rating
  ebitdaProxy: [0.17, 0.22, 0.27],    // EBITDA after SBC (adj. EBITDA ~30% less ~9% SBC)
  desc: [
    'GenAI-powered search (Google SGE, Perplexity) erodes Pinterest\'s visual discovery moat — users bypass visual search for LLM-generated recommendations. Advertiser ROAS deteriorates as engagement declines. ' +
      'Revenue growth falls to mid-single digits. FCF margins after stock-based pay compress to ~14% on defensive R&D spend. Multiple compresses to 8x EBITDA as market prices in structural decline. 5yr target {target} ({cagr} annualized).',
    'Growth slowed to 12% in Q3 2026 as cross-border sellers left Europe, and Q4 is guided to 8-12%. Pinterest still defends its visual discovery niche: users are at a record and advertisers value high-intent shopping signals. Revenue grows at high-single to low-double digits. ' +
      'FCF margins after stock-based pay hold in the low 20s on ad tech maturation, with buybacks offsetting dilution. Multiple stays near the current ~12x EBITDA, reflecting an uncertainty discount. 5yr target {target} ({cagr} annualized).',
    'Pinterest integrates GenAI into its discovery platform, enhancing personalization and advertiser targeting. Social commerce conversions accelerate as the platform becomes the default visual shopping layer. ' +
      'Growth returns to the mid-teens as Europe recovers, then eases to low-teens. FCF margins after stock-based pay expand toward ~28% on operating leverage. Market re-rates to 15x EBITDA as a GenAI-enhanced commerce platform. 5yr target {target} ({cagr} annualized).',
  ],

  bullMaOptVal: 15.42 * 676.0 * 0.07,

  debtSafety: {
    netDebt: -274,         // Sep 30 2026: $1,470M cash and securities − $982M convertible notes − $214M leases
    ebitda: 1400,          // FY26E adj. EBITDA (~30% × ~$4.9B); GAAP TTM EBITDA only ~$0.3B (SBC-heavy)
    fy: 'FY26E',
    note: 'Slightly net cash after issuing about $1B of convertible notes in a year of heavy buybacks. Step 1 GREEN — but no longer the cash-rich, debt-free balance sheet of 2025.',
  },
});
