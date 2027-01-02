import { defineStock } from './defineStock';

export const JPM = defineStock({
  updatedOn: '01/01',
  ticker: 'JPM',
  name: 'JPMorgan Chase & Co.',
  sector: 'Diversified Banking',
  themeColor: '#065f46',
  currentPrice: 305.29,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$312 - $425',  // stockanalysis.com analyst target range (Dec 17 2026)
  shares0: 2674,
  rev25: 182450,       // FY2025A; revGrowth[0] = FY26 (consensus $207.5B, +14% incl. Visa/equity gains)
  fcfMargin25: 0.30,
  taxRate: 0.21,
  cash: 30000,
  debt: 400000,
  beta: 1.10,
  costDebt: 0.045,
  baseEps: 22.5,       // FY26E EPS ex-significant items: consensus $23.87 (Dec 17 2026) less ~$1.56 Q2 Visa/equity gains, plus $0.18 Q3 securities loss. FY27E was $25.12 in Oct; no newer figure found. Prior: $22.6.
  modelType: 'EPS_PE',
  rsRating: 75,  // estimated by rs_rating.py, 2026-12-31 (IBD 86 on 2026-10-11)
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Oct 13, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Net income $15.3B / EPS $5.57 incl. $658M of net securities losses ($0.18);
  // ex-item $15.8B / $5.75. ROTCE 20% (21% ex-item). Managed revenue $50.9B
  // (+8%). NII $27.1B (+13%), ex-Markets $24.7B (+6%). Markets revenue $10.3B
  // (+15%), investment-banking fees $3.0B (+14%). Provision $2.7B; net charge-
  // offs $2.2B, down $389M. CET1 13.9% standardized / 14.1% advanced.
  // Dividend $1.65/sh; net buybacks only $664M in the quarter.
  // DECEMBER: at an investor conference management guided 2027 expenses to
  // $116-117B, against ~$107.5B for 2026 as of Q2 — the main bear point, along
  // with the light buyback pace, since the base case assumes share shrinkage.
  // Street: Buy (27), PT $312-425 (median $371); FY26E EPS $23.87 (from $24.13).
  // MODEL: baseEps 22.6 → 22.5 on the lower consensus. Growth, multiple and
  // weights HELD: revenue growth is running above the base path, costs too.
  // Sources: pulse2.com Q3 results summary; stockanalysis.com (Dec 17);
  // Bloomberg Government / beinsure headlines on the 2027 expense outlook.
  // Motley Fool Q3 call transcript (read as a page summary, not word for word).
  // CALL: Q4 NII ex-Markets ~$25.5B, total ~$28B, expenses ~$27.5B. 2027 NII ex-
  // Markets ~$107B as a central case; card charge-offs steady near 3.2%. BEAR:
  // activity has "slowed a bit" and Q4 banking fees are uncertain; on the call
  // the 2027 cost read was near the ~$114B consensus, and December went above it.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 14, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Reported net income $21.2B / EPS $7.70 incl. a $4.6B Visa-share gain and
  // $1.0B equity-investment gains; ex-items $16.9B / $6.14, ROTCE 23%.
  // Revenue $57.3B (+28% reported), NII $25.5B (+10%). FY26 NII guide
  // raised; adj. expense outlook up ~$2.5B to ~$107.5B. Dividend raised to
  // $1.65/qtr. CET1 14.1%. Street: Buy (25; 12 Hold), PT $305-420 (median
  // $371); FY26E EPS $24.13 (incl. gains), FY27E $25.12. Stock $332.99
  // (~14.7× underlying FY26E). Q3 2026 reports ~Oct 14.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetLow: 312, targetMedian: 371, targetHigh: 425, numAnalysts: 27 },  // stockanalysis.com (Dec 17 2026)
  revGrowth: [
    [0.10, 0.00, 0.01, 0.01, 0.01],   // FY26 inflated by one-time gains in all scenarios
    [0.12, 0.03, 0.04, 0.04, 0.03],
    [0.14, 0.05, 0.06, 0.05, 0.05],
  ],
  fcfMargin: [
    [0.25, 0.24, 0.23, 0.22, 0.21],
    [0.30, 0.30, 0.30, 0.30, 0.30],
    [0.32, 0.33, 0.33, 0.34, 0.34],
  ],
  exitMultiple: [8, 11, 14],
  desc: [
    'Rates fall, the credit cycle turns (private credit stress spreads broader) and markets revenue declines. Through-cycle ROTCE drops below 17%. ' +
      'EPS compounds only ~3% from the underlying FY26E $22.50 and the P/E settles at 10x — Dimon\'s warning on high asset prices and late-cycle stress materializes. 5yr target {target} ({cagr} annualized), before dividends.',
    'Through-cycle ROTCE holds near 17-20% (20% in Q3 2026). EPS compounds ~8% on mid-single-digit revenue growth, stable margins and buybacks that pick up from Q3\'s light pace, even as 2027 expenses rise to a guided $116-117B; markets wallet stays structurally larger but M&A/IPO cycles normalize. ' +
      'AI delivers cost support but no revenue uplift. Exit P/E 13x. 5yr target {target} ({cagr} annualized), plus a ~2% dividend yield.',
    'Simultaneous M&A boom, IPO cycle, elevated volatility, private credit expansion and aggressive buybacks; markets revenue stays structurally elevated. ' +
      'EPS compounds ~11% and the P/E holds 15x. 5yr target {target} ({cagr} annualized). Requires sustained macro tailwinds — a cycle-peak scenario, not a new normal.',
  ],

  epsCagr: [3, 8, 11],
  exitPE: [10, 13, 15],
  prob: [20, 55, 25],

  bbRate: [0.01, 0.02, 0.03],
  ebitdaProxy: [0.35, 0.46, 0.50],
  debtSafety: {
    netDebt: 370000,
    ebitda: 65000,
    capexToOcf: 0.03,
    fy: 'FY25',
    note: 'Standard Net Debt/EBITDA framework does not apply to banks — JPM funds ~$4T in assets via deposits and wholesale funding, which is operational leverage by design, not financial distress. Real safety metric is CET1 capital ratio (13.9% standardized at Q3 2026), well above the regulatory minimum. Panel shown for context only.',
  },
});
