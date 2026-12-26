import { defineStock } from './defineStock';

export const NFLX = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-21',  // Q4 2026
  ticker: 'NFLX',
  name: 'Netflix',
  sector: 'Entertainment',
  themeColor: '#ff007f',
  currentPrice: 65.59,
  fairPriceRange: '$57 - $126',  // stockanalysis.com analyst target range, Dec 11 2026
  shares0: 4195,       // Q3 2026 diluted average (-3% YoY)
  rev25: 45180,
  fcfMargin25: 0.209,
  taxRate: 0.137,
  cash: 8190,          // Sep 30 2026
  debt: 15100,         // Sep 30 2026, incl. $1B issued early to repay a Q4 maturity
  beta: 1.10,
  costDebt: 0.052,
  modelType: 'EPS_PE',
  rsRating: 61,  // estimated by rs_rating.py, 2026-12-24 (IBD 52 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Oct 20, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $12.87B (+12%, +11% FX-neutral), in line. Op income $4.46B (+37%),
  // margin 34.6% (vs 28.2%, guide 33.2%) — helped by expense timing. EPS $0.87 (vs
  // $0.59). FCF $2.88B. Record $4.8B buyback (63.9M shares), $22.3B authorized.
  // AD REVENUE CUT: FY26 now ~$2.7B, from ~$3B — ad product features are rolling
  // out late; subscriptions are making up the difference. Ad tier launches in 15
  // more countries in 2027, the first group in March.
  // GUIDE: Q4 revenue $13.4B (+12%), margin 26.0% (including ~120bps of layoff
  // costs), EPS ~$0.67. FY26 revenue $51.1B (0.2% below the old midpoint), margin
  // 31.5% held, FCF ~$12.0B (from ~$12.5B, mostly a Q4 real estate transaction).
  // No formal 2027 guide yet; Q4 results are due Jan 21 2027.
  // Bear point: revenue growth is settling at 11-12% while the ad business, the
  // main reason to expect faster, is now behind its own target.
  // Model: baseEps 3.05→3.03 (reported EPS + Q4 guide, less the WBD fee); shares,
  // cash, debt refreshed; FY26 growth +13% in every case. epsCagr / exitPE HELD.
  // Street after the print (Dec 11): Buy (52), PT $57-126, median $81.50 (from $90).
  // FY26E revenue $51.1B, EPS $3.56; FY27E $56.5B and $3.76 (from $57.0B and $3.81).
  // Piper Sandler cut to Hold on Dec 11. baseEps is unchanged: $3.56 less the WBD fee is
  // $3.02, in line with the stored $3.03.
  // CALL (transcript): the 2027 guide comes in January; goals are unchanged (double-digit revenue
  // growth, wider margins, more FCF). Ads are still growing over 80% this year; the shortfall is
  // put on delayed rollouts and partner integration. Churn improved y/y, better than forecast.
  // Bear point: the largest layoffs since 2022, and management concedes US engagement has "room
  // to improve". Sources: Netflix Q3 2026 shareholder letter (8-K); Benzinga transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 16, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $12.56B (+13.4%, +12% FX-neutral), in line with guide (ads ~7%
  // below consensus — slower ad ramp). Op income $4.2B (+11%), margin 33.4%
  // (vs 34.1%). FCF $1.53B (-33%). Record $4.7B buyback. FY26 guide narrowed
  // to $51.0-51.4B revenue, 31.5% op margin; Q3 revenue $12.86B, margin
  // 33.2%. Stock -8-10% on the print. WBD: Warner Bros. Discovery
  // terminated the Netflix merger agreement Feb 27 2026 (to merge with
  // Paramount Skydance); Netflix received a $2.8B termination fee — a
  // one-time boost to 2026 EPS. Street: Buy (51), PT $57-135 (median $90);
  // FY26E EPS $3.59 / rev $51.2B, FY27E $3.81 / $57.0B (the small FY27 EPS
  // step-up is consistent with lapping the fee).
  // ─────────────────────────────────────────────────────────────────────────


  // 2026 guide $51.1B (+13%), op margin 31.5%. Ads ~$2.7B (cut from ~$3B).

  analystConsensus: { rating: 'Buy', targetLow: 57, targetMedian: 81.5, targetHigh: 126, numAnalysts: 52 },  // stockanalysis.com, Dec 11 2026
  revGrowth: [
    [0.13, 0.05, 0.05, 0.05, 0.04], // Bear: FY26 ~locked at guide; growth halves after, ads cyclical hit
    [0.131, 0.11, 0.10, 0.09, 0.08], // Base: FY26 ≈ $51.1B guide, FY27 ≈ $56.7B (consensus $56.5B), natural deceleration
    [0.132, 0.15, 0.14, 0.13, 0.12], // Bull: ads momentum + pricing + live
  ],

  // Op margin 31.5% in 2026, expanding +2pp/yr (core +2.5pp ex-M&A drag).
  // TIKR FCF: 2026E $11.5B, 2027E $14.5B, 2028E $17B, 2029E $19.6B, 2030E $21.5B.
  // Content cash-to-expense ratio ~1.1x (stable) supports FCF.
  fcfMargin: [
    [0.195, 0.200, 0.205, 0.205, 0.200], // Bear: margin plateau ~20%, no operating leverage
    [0.225, 0.250, 0.268, 0.283, 0.288], // Base: TIKR FCF trajectory, margin expansion via ads + scale
    [0.245, 0.275, 0.295, 0.310, 0.320], // Bull: ads ARM near parity, 35%+ op margin
  ],

  // Exit multiples (EBITDA): Bear ~P/E 18x, Base ~P/E 23x, Bull ~P/E 28x
  exitMultiple: [14, 18, 22],

  desc: [
    'Ads disappoint again (the 2026 ad target was already cut) and subscriptions slow. Revenue growth falls to ~5%, margin plateaus, P/E compresses to ~18x. 5yr target {target} ({cagr} annualized).',
    'Q3 2026 delivered 12% revenue growth and a 34.6% margin, and the 2026 guide holds ($51.1B revenue, 31.5% op margin); ads scale later than planned, with subscriptions filling the gap. EPS compounds ~15% from the ~$3.03 underlying FY26 base at a ~23x exit. 5yr target {target} ({cagr} annualized).',
    'Structural cash compounder. Ads ARM near parity, margin +2.5pp/yr sustained. 18% EPS CAGR, premium ~28x multiple. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Revenue falls to ~5% growth, ads hit by cycle, multiple to 18x. 5yr price {target} ({cagr} annualized).',
    'Management executes guide. Revenue ~10-11% post-2026, margin expands via ads + leverage. Record buybacks add to per-share growth. 5yr price {target} ({cagr} annualized).',
    'Ads ARM gap closes, 35%+ op margin sustained. Revenue 12-15%. 5yr price {target} ({cagr} annualized).',
  ],

  // Terminal growth aligned with DCF analysis: conservative 2%, base 3%, bull 3.5%
  termGrowth: [0.02, 0.03, 0.035],

  baseEps: 3.03,        // FY26E UNDERLYING EPS: $2.90 reported for 9M + ~$0.67 Q4 guide = $3.57, less ~$0.54/sh for the one-time $2.8B WBD termination fee (after tax, ~4.2B shares). Checked against the Dec 11 consensus: $3.56 less the fee = $3.02. FY27E $3.76 ≈ +24% on this base. Prior: $3.05.
  epsCagr: [8, 15, 18],
  exitPE: [18, 23, 28],
  prob: [25, 45, 30],

  // WBD deal terminated Feb 27 2026 (Netflix received a $2.8B fee) — M&A optionality removed.
  bullMaOptVal: false,

  burry: {
    sbc: 368,
    gaapNi: 10981,
    buyback: 9173,
    epsBasis: 'GAAP',
    fy: '2025',
    overstatementPct: 22,
    overstatementSource: 'burry-published',
    note: 'Elevated per Burry — real owner profit ~78% of GAAP. FY25 actuals (TIKR): SBC just $368M (0.78% of revenue — extraordinarily low), buybacks $9,173M = 25× SBC, share count down 5% over 5y. Our 4y-MTM formula reproduces only 11% from these inputs (vs Burry\'s 22%) because (a) SBC has declined sharply since the 2022 peak ($575M), so the vesting cohort carries higher historical SBC than current flow suggests, (b) the Nov 2025 10:1 stock split scrambles single-multiplier MTM math across grant cohorts. Trust Burry\'s 22% as the anchor here.',
  },
  debtSafety: {
    netDebt: 6900,         // Sep 30 2026: ~$15.1B debt − $8.2B cash
    ebitda: 16100,         // FY26E op income alone (31.5% × $51.1B); excludes D&A, so leverage is if anything overstated
    fy: 'FY26E',
    note: 'Net debt of about $7B is roughly 0.4× one year of operating income, against ~$12B of guided 2026 free cash flow. Stops at Step 2 with ease.',
  },
});
