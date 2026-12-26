import { defineStock } from './defineStock';

export const LLY = defineStock({
  ticker: 'LLY',
  name: 'Eli Lilly and Company',
  sector: 'Pharmaceuticals / GLP-1',
  themeColor: '#e01933',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-02-03',  // estimated — third-party calendar, not company-confirmed
  currentPrice: 1349.81,
  fairPriceRange: '$940 - $1,750',  // stockanalysis.com analyst target range, Dec 10 2026
  shares0: 894,          // FY26 guide assumes ~894M shares (Q2 diluted 893.7M)
  rev25: 65200,
  fcfMargin25: 0.137,
  taxRate: 0.14,
  cash: 3200,
  debt: 30000,
  beta: 0.8,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 35.50,        // FY2026E non-GAAP EPS = guide midpoint $35.00-36.00 (Q3 2026: +$4.07 underlying raise, less a $4.57 acquired-IPR&D charge). Consensus $35.68. Q2+Q3 IPR&D total $7.60/sh, so the base is depressed. FY27E was $47.64 before the print (Oct 2026); no newer figure found. Prior: $36.00.
  rsRating: 94,  // estimated by rs_rating.py, 2026-12-24 (IBD 95 on 2026-10-10)
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $24.4B (+39%: volume +53%, price -15%). US $15.1B (+34%; price
  // -7%); ex-US $9.3B (+47%; volume +76%, price -29%). Mounjaro $10.7B (+65%),
  // Zepbound $5.4B (+49%), Foundayo $184M (from $98M in Q2). Non-GAAP gross
  // margin 84.4% (86.3% in Q2). R&D $4.2B (+23%), SG&A $3.1B (+14%). Acquired
  // IPR&D $4.2B ($4.57/sh vs $0.71). Non-GAAP EPS $7.48 (+7%), reported $7.22.
  // About $900M of other benefits in the quarter incl. $410M Jardiance milestones.
  // FY26 GUIDE: revenue $91-92B (from $85-87B), performance margin 52-52.5%
  // (from 49-50.5%), tax 19-20% (from 18-19%), non-GAAP EPS $35-36 (from
  // $35.50-36.50: +$4.07 underlying, more than offset by the IPR&D charge).
  // PIPELINE: retatrutide beat Ozempic 2mg head-to-head in Phase 3; FDA approved
  // the Mounjaro CV label, Onswik (once-weekly basal insulin) and wider
  // Inluriyo / Jaypirca use. AtaiBeckley closed in Q3, Merida Biosciences after.
  // Bear point: price erosion widened to -15%, and Foundayo is still tiny
  // beside the injectables. Street: Buy (32), PT $940-1,750 (median $1,598);
  // FY26E rev $91.9B, EPS $35.68.
  // MODEL: baseEps 36.00 → 35.50; FY26 revGrowth to the new guide. epsCagr /
  // exitPE HELD: the lower base is deal charges, not the business, and the
  // stronger volume is matched by faster price erosion.
  // Sources: SEC 8-K Q3 2026 release; SingjuPost transcript; stockanalysis.com (Dec 10).
  // CALL (transcript, all but the last part of the Q&A): no 2027 guide until January; volume is
  // expected to more than offset lower net prices. ~4 in 10 new US oral obesity starts choose
  // Foundayo; over 500K people have filled a Lilly script via the Medicare bridge. Bear point:
  // some employers are dropping GLP-1 cover, the bridge has no settled successor, pills are kept
  // up less than injections, and ~$2B of 2026 one-time benefits will not repeat.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 5, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $22.97B (+48%: volume +60%, price -13%). US $14.4B (+33%); ex-US
  // $8.6B (+80%; volume +113%, price -36% on Mounjaro's China NRDL listing).
  // Mounjaro $9.94B (+91%), Zepbound $4.93B (+46%), Foundayo (oral
  // orforglipron) $98M in its first launch quarter. Non-GAAP gross margin
  // 86.3% (+1.3pts). R&D $3.8B (+14%), SG&A $3.4B (+25%). Acquired IPR&D
  // $2.78B ($3.03/sh) vs $0.14 y/y. EPS: reported $7.94, non-GAAP $8.38
  // (+33%, incl. the IPR&D hit). Non-GAAP tax 22.2% (vs 16.5%).
  // FY26 GUIDE: revenue $85-87B (from $82-85B, ~+32%), performance margin
  // 49-50.5% (from 47-48.5%), non-GAAP EPS $35.50-36.50 (underlying +$2.78,
  // less $3.03 IPR&D), ~894M shares. PIPELINE: retatrutide — 3 more positive
  // Ph3 obesity trials; package complete for obesity, OSA, knee OA pain; US
  // BLA Q1 2027. Orforglipron filed for T2D. Post-quarter: 3 infectious-
  // disease acquisitions + agreement to buy AtaiBeckley (more IPR&D to come).
  // Street: Buy, PT $930-1,600 (median $1,385); FY26E rev $88.5B, FY27E
  // $102.4B. ~33× FY26E / ~25× FY27E EPS. Net: volume engine accelerating,
  // price erosion is the offset; thesis intact, valuation full but not stretched.
  // ─────────────────────────────────────────────────────────────────────────


  // Q2 2026: base 12→14, bull 16→18. FY26 base is depressed by the one-time $3.03 IPR&D charge; Street FY27E $47.64 (+33%) then decelerating to low-teens compounds to ~14% from the $36 base. Prior: base 12% landed 5y EPS on Street 2030E ~$63.8.
  epsCagr: [8, 14, 18],
  // Trimmed from [22,28,35]: mega-cap pharma facing the post-2030 tirzepatide patent cliff de-rates ahead of it. Base 22x = premium-pharma norm (AZO 22x, AMZN 27x); GLP-1 peer NVO sits at 15x. 28x bull = today's multiple holding.
  exitPE: [18, 22, 28],
  prob: [20, 45, 35],

  analystConsensus: { rating: 'Buy', targetLow: 940, targetMedian: 1598, targetHigh: 1750, numAnalysts: 32 },  // stockanalysis.com, Dec 10 2026

  revGrowth: [
    [0.395, 0.10, 0.07, 0.05, 0.04],  // Bear: FY26 at low end of the $91-92B guide; price erosion + competition
    [0.40, 0.16, 0.12, 0.10, 0.08],   // Base: FY26 guide mid (~$91.5B); FY27 growth rate held
    [0.42, 0.20, 0.17, 0.14, 0.10],   // Bull: FY26 slightly above guide; retatrutide + oral mass market
  ],
  fcfMargin: [
    [0.12, 0.12, 0.13, 0.13, 0.14],
    [0.14, 0.16, 0.18, 0.20, 0.22],
    [0.16, 0.19, 0.22, 0.24, 0.26],
  ],
  exitMultiple: [14, 18, 22],
  desc: [
    'Price erosion (-15% in Q3 2026, -29% ex-US) proves stronger than expected, the oral GLP-1 launch stays small, market growth decelerates. EPS compounds at ~8% from $35.50 as competition from Novo Nordisk, Amgen, and Pfizer intensifies. P/E compresses to 18x toward historical norms. Patent cliff concerns post-2030 weigh on sentiment. 5yr target {target} ({cagr} annualized).',
    'Strong structural growth continues — GLP-1 market expands to $100B+, Zepbound/Mounjaro maintain leadership, Foundayo (orforglipron) adds oral optionality. Q3 2026 revenue rose 39% and full-year sales guidance moved up to $91-92B. EPS grows ~14% from the deal-charge-depressed $35.50 FY26 base as revenue scales and the performance margin holds above 50%. Moderate P/E compression to 22x reflects maturing growth phase. 5yr target {target} ({cagr} annualized).',
    'GLP-1 market reaches $250B+ as penetration rises to 15–20% of addressable population. Orforglipron at $149–399 drives mass-market oral adoption, retatrutide (24–29% weight loss) captures $60–80B severe obesity segment as pharma alternative to bariatric surgery. Tiered therapy stack covers full patient spectrum. Two-stage model (inject → oral maintenance) maximizes patient LTV. LLY at 35–40% share = $90–120B GLP-1 revenue alone. EPS compounds at ~18%, premium 28x multiple holds on metabolic disease platform leadership. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.40, 0.45, 0.50],
  debtSafety: {
    netDebt: 26800,
    ebitda: 24000,
    fy: 'FY25',
    note: 'GLP-1 revenue surge pushes EBITDA well past leverage — ratio barely above 1×. Debt largely from manufacturing buildout to meet Mounjaro/Zepbound demand. Deleveraging rapidly as GLP-1 cash flows compound.',
  },
});
