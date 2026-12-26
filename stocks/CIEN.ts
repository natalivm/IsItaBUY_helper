import { defineStock } from './defineStock';

export const CIEN = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  ticker: 'CIEN',
  name: 'Ciena Corporation',
  sector: 'Optical Networking / Telecom Infrastructure',
  themeColor: '#0ea5e9',
  currentPrice: 267.35,
  fairPriceRange: '$423.37 avg',  // 21 analysts, MarketBeat, Dec 16 2026, after several cuts on the Q4 print; the $347-660 range of Nov 17 predates it
  shares0: 141,
  rev25: 6467,         // FY26A (Oct 2026) $6.47B (+36%) — base year rolled Dec 2026; revGrowth[0] = FY27 (guide $8.60B ±$0.2B, +33%)
  fcfMargin25: 0.106,  // FY26A FCF $684M
  taxRate: 0.22,
  cash: 2635,          // Oct 31 2026 cash + short- and long-term investments (8-K)
  debt: 3232,          // mostly $2.875B of converts issued in FY26 (8-K); the old 1400 / 100 pair predated them
  beta: 1.30,
  costDebt: 0.045,
  rsRating: 48,  // estimated by rs_rating.py, 2026-12-24 (IBD 96 on 2026-10-11)
  aiImpact: 'TAILWIND',
  // Q4 FY26 UPDATE (Dec 10, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 revenue $1.80B (+33%), adj. EPS $1.89. GM fell 1.9 pts from a year ago on
  // a $128M inventory charge (routing/switching, legacy 6500) that cost $0.34;
  // adj. GM 41.5%. FY26: revenue $6.47B (+36%), adj. EPS $6.98, FCF $684M,
  // adj. op margin 19.6%. FY27 GUIDE: revenue $8.60B ±$0.2B (from ~$8.3-8.4B),
  // GM 46% ±1, op margin 27% ±1. Q1: $1.85B, GM 44-45%, op margin 22-23%.
  // CALL (transcript): backlog $10.9B, more than double, deliveries into 2028;
  // supply and demand not balanced before 2028; HyperRail >$500M orders from
  // three hyperscalers; $14B FY29 revenue target reiterated; new $5B buyback.
  // BEAR POINT: two hyperscalers were 38% of FY26 sales (42% in Q4), and most
  // of the FY27 margin gain is pencilled in for the second half.
  // Street after the print (Dec 16): Moderate Buy (21), average target $423.37 after
  // cuts (Citi $658 -> $500, Barclays $548 -> $380); FY27E EPS $10.40, Northland $11.74.
  // MODEL: base year rolled to FY26A, so paths shifted a year; FY28 raised to
  // +18% on the backlog; FCF margins +2 pts on the 27% op margin guide; cash
  // and debt replaced with the reported figures (debt was understated by $3B).
  // Sources: SEC 8-K, Benzinga call transcript, stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q3 FY26 UPDATE (Sep 3, 2026) — first data review since Q1
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $1.67B (+37% y/y, vs $1.22B). Adj. EPS $2.11 vs ~$1.73
  // consensus. FY26 revenue guide raised to $6.42B ±$50M (+35%; from
  // $6.2-6.4B). Q4 guide $1.75B ±$50M — only in line with consensus, so the
  // stock fell ~10% that day (worst in the S&P 500) before recovering to
  // ~$450. Street: Buy (21), PT $347-660 (median $536.50); FY26E EPS $7.17 /
  // rev $6.42B, FY27E $11.83 / $8.40B. ~63× FY26E / ~38× FY27E.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetAvg: 423.37, numAnalysts: 21, asOf: 'Dec 16, 2026' },  // MarketBeat, after the latest report. Before it: $347-660, median $536.5
  revGrowth: [
    [0.30, 0.06, 0.05, 0.04, 0.03],   // Bear: FY27 at the guide low end ($8.4B); optical spend normalizes after
    [0.32, 0.18, 0.12, 0.09, 0.08],   // Base: FY27 ≈ $8.5B; FY28 +18% on a $10.9B backlog that runs into 2028 — FY29 ~$11.3B, well short of mgmt's $14B target
    [0.35, 0.27, 0.20, 0.14, 0.12],   // Bull: FY29 ~$13.3B, close to the $14B target; HyperRail/CPO inflection
  ],
  fcfMargin: [
    [0.11, 0.11, 0.11, 0.10, 0.10],
    [0.13, 0.145, 0.155, 0.16, 0.165],  // raised ~2 pts: FY27 op margin guide 27% vs 19.6% in FY26, less $300-350M capex
    [0.145, 0.16, 0.17, 0.18, 0.19],
  ],
  exitMultiple: [14, 18, 25],
  desc: [
    'Telecom capex cycle peaks in 2026-27, hyperscaler optical spend normalizes post-build-out. The $10.9B backlog covers FY27 and part of FY28, but demand after that is uncertain. ' +
      'Revenue growth decelerates to low-single digits as upgrade cycle completes. FCF margins stay compressed at ~10% due to hardware-heavy mix and component cost inflation. ' +
      'Valuation compresses to historical telecom-equipment levels (~14x EV/EBITDA). 5yr target {target} ({cagr} annualized).',
    'AI data center demand sustains through 2028+. Scale-across training deployments expand from 3 hyperscalers to broader base including neo-scalers. ' +
      'A $10.9B backlog, more than double a year ago, secures most of FY27, and management guides gross margin to ~46% and operating margin to ~27%. ' +
      'Q4 revenue rose 33% but an inventory charge cut margin. FY27 lands near the $8.6B guide, FY28 grows high-teens and growth then fades below management\'s $14B FY29 target. 5yr target {target} ({cagr} annualized).',
    'AI supercycle extends multi-year — 800G/1.6T optical ramps, HyperRail ships in 2027, Vesta CPO and Nitro Redriver add in-datacenter revenue from FY28. ' +
      'Scale-across training expands globally. MOFN and neo-scaler demand accelerates. Revenue sustains 15%+ growth. ' +
      'Gross margin expands to 46%+ on pricing power in a supply-constrained market. FCF margins reach ~19%. 5yr target {target} ({cagr} annualized).',
  ],
  thesis: [
    'Supply constraints ease in FY27H2, revealing demand was partially pulled forward. Hyperscaler AI capex decelerates as $600B+ aggregate spend faces ROI scrutiny. ' +
      'Hardware-centric revenue model means no recurring base to cushion downturn. Historical EPS volatility (2.91→1.90→2.72→1.82→0.85) repeats; the Q4 FY26 inventory charge on routing and legacy gear is an early reminder. ' +
      'Component cost inflation squeezes margins. Competition from Cisco/Nokia intensifies on price as supply normalizes.',
    'FY26 revenue grew 36%, the FY27 guide was raised to $8.6B and the $10.9B backlog has deliveries running into 2028. Three hyperscalers have placed over $500M of HyperRail orders before general availability. ' +
      'MOFN drives structural service provider growth (a record 20+ deals in Q4). Gross margin reaches the 46% guide on pricing + cost reductions + mix. ' +
      'Supply agreements signed in FY26 set up FY27 delivery. Supply-demand imbalance persists, supporting pricing power.',
    'Full AI optical networking thesis: scale-across training becomes standard architecture, Vesta CPO captures in-datacenter optical TAM, ' +
      'hyper-rail delivers order-of-magnitude fiber density improvement. DCOM expands to a second hyperscaler. Neo-scaler wave adds new customer cohort. ' +
      'Inference workload growth (still in infancy per mgmt) drives next wave of WAN demand. S&P 500 inclusion attracts institutional flows. EPS reaches $15+ by 2030.',
  ],

  prob: [25, 50, 25],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.16, 0.25, 0.30],

  driverOverrides: [   // base entry carries no revPrem/fcfUplift premium (removed Oct 2026 — the base view lives in revGrowth/fcfMargin)
    {},
    {},
    {
      revPrem: [0.01, 0.015, 0.015, 0.01, 0.01],
      fcfUplift: [0.005, 0.01, 0.01, 0.015, 0.015],
    },
  ],

  debtSafety: {
    netDebt: 597,          // Oct 31 2026 (8-K): ~$3.23B debt − ~$2.64B cash and investments
    ebitda: 1030,          // TTM EBITDA at Q3 FY26 (not refreshed)
    fy: 'FY26',
    note: 'GREEN (~0.6×). Modest net debt against fast-growing EBITDA.',
  },
});
