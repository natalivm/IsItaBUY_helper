import { defineStock } from './defineStock';

export const MRVL = defineStock({
  updatedOn: '12/31',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  ticker: 'MRVL',
  name: 'Marvell Technology',
  sector: 'Semiconductors',
  themeColor: '#22d3ee',
  currentPrice: 157.96,
  fairPriceRange: '$145 - $370',  // stockanalysis.com analyst target range, Dec 10 2026
  shares0: 922,           // management's FY28 diluted count (basic ~901M), Q3 FY27 call; was 870
  rev25: 8195,            // FY26 annual revenue ($8.195B, ended Feb 1, 2026); reported quarters + Q4 guide = ~$12.2B FY27 (+49%); management sees FY28 above $22B
  fcfMargin25: 0.27,      // Updated: Q1 FY27 non-GAAP op margin 35.0%; FCF lags by ~5pp; trajectory to 32%+ in FY27
  taxRate: 0.15,
  cash: 3900,             // derived from the call: gross debt/EBITDA 1.17x and net 0.25x on $4.96B debt
  debt: 4960,             // Q3 FY27
  beta: 2.29,
  costDebt: 0.055,
  rsRating: 55,  // estimated by rs_rating.py, 2026-12-29 (IBD 93 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',

  // Q3 FY27 EARNINGS (Dec 1, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $3.155B (+52% y/y, +15% q/q). Data center $2.65B (+75%);
  // communications & other $505M (-9%). Non-GAAP GM 58.4%, op margin 37.5%, EPS
  // $1.11 (+46%); GAAP EPS $0.75. Operating cash flow $776M. Q4 GUIDE: revenue
  // $3.9B ±5%, GM 59-60%, op margin ~40%, opex stepping up to ~$760M.
  // CALL (transcript read): FY28 revenue outlook raised to more than $22B (from
  // $20B at the October Investor Day), EPS approaching $9; custom to more than
  // double in FY28 and exceed $12B in FY29; scale-out interconnect doubling
  // again. ~$1B of supplier capacity prepayments in FY27. LUMENTUM: proposed
  // combination announced Nov 2, now targeted to close by end of 2027 — not in
  // this model. BEAR POINT: management assumes hyperscaler capex growth slows to
  // ~15-20% in CY28; Q&A pressed on demand after CY27 and on the deal's risk.
  // MODEL: FY27 to actuals + guide; base FY28 +50% -> +60%, bull to the $22B
  // outlook; share count 870M -> 922M; FY27 FCF margin cut
  // (base 0.28 -> 0.18). Street: Strong Buy (42), PT $145-370, median $250 (was
  // $350); FY27E EPS $4.34 / rev $12.2B.
  // Sources: Benzinga call transcript; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 FY27 EARNINGS (Aug 27, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $2.739B (+37% y/y; $39M above guide midpoint). Data
  // center +46% (accelerating). Non-GAAP EPS $0.94, GAAP $0.33. FY27 and FY28
  // revenue outlooks raised again on strong AI bookings; custom business to
  // accelerate significantly from H2 FY27. Q3 GUIDE: revenue $3.15B ±5%
  // (~+50% y/y; ahead of the ">$3B by Q4" commitment), non-GAAP GM
  // 57.5-58.5%. Investor Day held Oct 6 2026 (not yet reflected here).
  // Street: Strong Buy (46), PT $210-450 (median $350); FY27E EPS $4.22 /
  // rev $12.07B, FY28E $7.28 / $19.69B. Stock $275 (~65× FY27E / ~38× FY28E).
  // ─────────────────────────────────────────────────────────────────────────

  // Q1 FY27 EARNINGS (May 27, 2026 AMC)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2.418B record (+28% YoY, +9% QoQ); non-GAAP EPS $0.80 (+29%
  // YoY, in-line QoQ); beat both consensus lines. Non-GAAP gross margin
  // 58.9%; non-GAAP operating margin 35.0%. GAAP EPS $0.04 (includes $331.8M
  // non-cash contingent consideration charge + SBC $207.6M vs $142.1M YoY).
  // Data center 76% of revenue, +27% YoY. Non-GAAP net income $718M.
  // Q2 FY27 guide: $2.7B (~+35% YoY, accelerating from 28%).
  // FY27 raised to ~$11.5B (+40% YoY); FY28 raised to ~$16.5B (+43% YoY).
  // FY28 non-GAAP operating margin target: 38-40%.
  // Management committed: Q4 FY27 revenue >$3B.
  // Interconnect products: >70% YoY revenue growth FY27.
  // Custom silicon: $1.5B FY26 → +20% FY27 → 20+ design wins entering
  // production FY28-FY29 (Amazon 5yr partnership, Google 2 inference chips).
  // Nvidia $2B strategic investment (Mar 2026) + NVLink Fusion integration.
  // Stock +4.8% post-earnings to $208.26; +145% YTD entering the print.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Strong Buy', targetLow: 145, targetMedian: 250, targetHigh: 370, numAnalysts: 42 },  // stockanalysis.com, Dec 10 2026

  revGrowth: [
    [0.46, 0.15, 0.08, 0.06, 0.05], // Bear: FY27 = 9M actuals + low end of the Q4 guide (was 0.42); custom silicon FY28 delay; Broadcom optical share gain
    [0.49, 0.60, 0.18, 0.12, 0.08], // Base: FY27 = 9M actuals + Q4 guide; FY28 +60% to ~$19.5B (was +50%), still ~11% under management's raised >$22B
    [0.47, 0.77, 0.25, 0.18, 0.12], // Bull (+3pts revPrem): FY28 at management's >$22B (was 0.60); Nvidia + Amazon + Google + new wins all ramp; Celestial fabric scales
  ],

  fcfMargin: [
    [0.17, 0.26, 0.27, 0.27, 0.27], // Bear: FY27 cut with base; capex cycle; margins plateau on competitive pressure
    [0.18, 0.32, 0.34, 0.35, 0.36], // Base: FY27 0.28 -> 0.18 (consensus FCF ~$2.1B on $12.2B; ~$1B of supplier prepayments); operating leverage to 35% FCF as op margin expands to 40%+
    [0.18, 0.34, 0.38, 0.40, 0.42], // Bull: FY27 cut with base; platform scale + SBC moderation + lower capex intensity
  ],

  exitMultiple: [18, 28, 35],

  desc: [
    'AI capex peaks in FY27 and hyperscaler custom silicon programs delay their FY28 ramp. Broadcom closes the optical DSP gap with integrated switching+optics bundles. Celestial AI photonic fabric slips to FY29+. ' +
      'Revenue growth decelerates sharply after FY27; FY31 reaches ~$16.5B but FCF margins plateau at 27%. Multiple compresses to ~18× EBITDA as the market reprices MRVL as a semiconductor cyclical. 5yr target {target} ({cagr} annualized).',
    'Q3 FY27 revenue was a record $3.16B (+52%, data center +75%) and Q4 is guided to ~$3.9B. FY27 reaches ~$12.2B and FY28 ~$19.5B, below the raised company outlook of more than $22B. Custom silicon grows 20%+ in FY27 and re-accelerates in FY28 as design wins enter production. Optical interconnect holds its leading share. ' +
      'Non-GAAP operating margin expands from 37.5% toward the 44-46% long-term target. Revenue reaches ~$27.9B by FY31 with 36% FCF margin. Exit at 28× EBITDA (42% proxy). 5yr target {target} ({cagr} annualized).',
    'Nvidia NVLink Fusion, Amazon, Google, and new hyperscaler programs all ramp simultaneously in FY28-29. Celestial AI photonic fabric achieves $1B+ run-rate by FY30, opening a new TAM. CXL/switching adds a third $1B+ growth vector. ' +
      'Revenue passes $38B by FY31 with 42% FCF margin. The raised FY28 outlook is met in full. Exit at 35× EBITDA (47% proxy). 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'AI capex cycles historically run 2-3 years before rationalization. Management itself assumes hyperscaler capex growth slows to roughly 15-20% in calendar 2028. The proposed Lumentum combination adds integration and regulatory risk. Customer concentration risk: a single Amazon or Google custom silicon program delay cascades through FY28 estimates. ' +
      'Broadcom threatens optical DSP share by bundling with Tomahawk switching (dominant franchise) — end-to-end portfolio discounts vs Marvell point-solution pricing. ' +
      'Celestial AI photonic fabric at scale has never shipped; integration complexity and latency requirements create significant execution risk. ' +
      'Revenue growth decelerates to mid-single-digits post-FY28 as the initial hyperscaler build-out matures. Multiple compresses to semiconductor-cyclical 18× EBITDA, erasing the AI premium.',
    'Marvell\'s thesis rests on structural, multi-year AI infrastructure investment: hyperscalers are committing $500B+/year in AI capex through at least 2028. Custom silicon is the most defensible franchise — once an XPU design is taped out with Marvell IPs, switching costs are prohibitive for 3-5 years (new tape-outs cost $500M+). ' +
      'Amazon, Google, and Microsoft all have multi-year programs in flight; 20+ new design wins entering FY28-29 production give unprecedented forward revenue visibility for a semiconductor company. ' +
      'Optical interconnect\'s 70%+ share in 800G/1.6T is extending into 200G/lane PAM4 and 1.6T next-gen. The NVLink Fusion integration locks MRVL into the Nvidia ecosystem structurally. ' +
      'Buybacks at $2.3B/yr (2.4× SBC) + expanding margins create durable EPS leverage. Management now points to FY28 non-GAAP EPS approaching $9 on more than $22B of revenue, against a {spot} share price — reasonable if the ramp holds.',
    'The Nvidia $2B investment and NVLink Fusion integration signal architectural dependency, not vendor relationship: Nvidia is standardizing on Marvell\'s optical and custom silicon as a long-term platform requirement. If Nvidia\'s infrastructure scales 50%+/year, MRVL\'s embedded position compounds revenue beyond the current $22B+ FY28 outlook. ' +
      'Celestial AI photonic fabric represents the true asymmetric option: a potential $10B+ TAM for scale-up AI interconnect (intra-pod vs inter-rack); adoption would structurally re-rate MRVL from data center supplier to AI networking platform. ' +
      'Amazon and Google custom programs are in early innings — FY29 ramps are likely materially larger than FY28 production starts, with next-gen XPU generations already in design. The 20+ new design wins represent a multi-year compounding flywheel: each successful program wins the subsequent generation.',
  ],

  prob: [20, 50, 30],
  termGrowth: [0.025, 0.035, 0.04],
  bbRate: [0.002, 0.005, 0.01],
  ebitdaProxy: [0.32, 0.42, 0.47],
  bullMaOptVal: false,  // $181B+ market cap — too large for realistic acquisition

  driverOverrides: [
    {},
    {},
    {
      revPrem: [0.03, 0.03, 0.02, 0.02, 0.01],
      fcfUplift: [0.005, 0.01, 0.015, 0.02, 0.02],
    },
  ],

  debtSafety: {
    netDebt: 1060,         // Q3 FY27 call: net debt/EBITDA 0.25x
    ebitda: 4240,          // implied by $4.96B gross debt at 1.17x
    fy: 'Q3 FY27',
    note: 'GREEN (~0.25×, per management). Investment-grade leverage, comfortably covered by AI-driven EBITDA growth.',
  },

  burry: {
    sbc: 591,
    gaapNi: 2670,
    buyback: 2281,
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'Critical (FY26 TIKR actuals). SBC $591M (7.2% of revenue), buybacks $2,281M = 3.86× SBC coverage. GAAP NI $2.67B FY26 (EPS $3.07) — major swing vs -$1.02 FY25. Burry overstatement 35% reflects moderate SBC + strong buyback offset. NOTE: Q1 FY27 SBC accelerated to $207.6M (+46% YoY from $142.1M), annualizing to ~$830M FY27 — a significant step-up from FY26 $591M. If FY27 SBC is $830M and normalized GAAP NI ~$1.2B (ex-contingent charges), naive SBC/NI jumps to 69%; buyback offset (~$2.5B = 3× SBC) still significant. Monitoring required: if SBC continues accelerating as a % of revenue, the tier may move to higher end of Critical or Tragic. FY26 used as anchor; revisit at next full-year report.',
  },
});
