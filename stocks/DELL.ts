import { defineStock } from './defineStock';

export const DELL = defineStock({
  ticker: 'DELL',
  name: 'Dell Technologies',
  sector: 'Hardware / AI Infrastructure',
  themeColor: '#007DB8',

  currentPrice: 357.6,
  fairPriceRange: '$524.75 avg',  // 27 analysts, MarketBeat, Dec 22 2026
  shares0: 634,        // Q4 FY27 guided diluted shares (Q3 actual 643M, -5% y/y)
  rev25: 113500,
  fcfMargin25: 0.10,
  taxRate: 0.20,
  cash: 13553,         // Oct 30 2026 cash & equivalents ($16.3B including investments)
  debt: 37697,         // Oct 30 2026 total debt ($6.5B ST + $31.2B LT) — a large share is DFS financing debt matched by receivables
  beta: 1.35,
  costDebt: 0.045,

  rsRating: 81,  // estimated by rs_rating.py, 2026-12-31 (IBD 97 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  updatedOn: '01/01',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',

  // Q3 FY27 UPDATE (Nov 24, 2026) — read off the earnings call
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $54.9B (+103%), a record; non-GAAP EPS $9.45 (+265%; guide $6.50),
  // GAAP $8.82. ISG $42.0B (+198%) at a 17.0% margin: AI servers $22.0B
  // (+291%), traditional servers & networking $15.0B (+235%), storage $4.9B
  // (+24%). CSG $12.9B (+3%), margin 5.5%. AI orders $60.2B, backlog $132.3B
  // (from $95B). FCF $3.5B; $4.9B returned; buyback authorization +$25B.
  // FY27 GUIDE RAISED: revenue $192B -> $202B (+78%), AI servers $74B -> $78B,
  // non-GAAP EPS $25.50 -> $29.68. Q4: revenue ~$56.3B, EPS ~$8.40.
  // CALL: no formal FY28 guide, but management expects ISG-led growth and says
  // demand will outrun supply by more in 2027 than in 2026; memory prices keep
  // rising, more slowly. BEAR POINT: Q4 EPS is guided below Q3, ISG margins are
  // above the normal range and will moderate, PCs stay soft next year, and
  // delivery depends on ~100 customer sites having space, power and cooling.
  // MODEL: FY27 growth +69% -> +78%, shares and balance sheet refreshed. FY28+
  // growth, margins and exit multiples unchanged.
  // Sources: SEC 8-K Ex. 99.1; Motley Fool transcript (via Webull).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 FY27 UPDATE (Sep 1, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Blowout. Revenue $47.0B (+58%), record. ISG $31.8B (+89%): AI servers
  // $16.4B (+100%), traditional servers & networking $10.5B (+122%), storage
  // $4.85B (+26%); ISG op margin 15.0%. CSG $15.0B (+20%), 7.6% margin. AI
  // orders $60.9B (record), backlog $95B (record). Non-GAAP op margin 12.6%;
  // non-GAAP EPS $7.04 (+203%), GAAP $6.34. BUT Q2 FCF only $986M (-47%) as
  // AI working capital soaks up cash (YTD FCF $4.1B flat; "adjusted" FCF
  // $11.3B YTD). Returned ~$4.2B in Q2 ($3.8B buybacks + $0.4B dividends);
  // diluted shares 652M (-5% y/y). Total debt $34.5B vs cash $11.6B.
  // FY27 GUIDE RAISED: revenue $167B → $192B (+69%), AI servers $60B → $74B
  // (+200%), non-GAAP EPS $17.90 → $25.50 (+148%), GAAP EPS $24.37. Q3:
  // revenue $49.0B (+81%), non-GAAP EPS $6.50. Street (stockanalysis): FY27E
  // EPS $25.90, FY28E $29.12; revenue $193.4B / $225.4B. Stock $586 ≈ analyst
  // mean target, ~23× FY27E / ~20× FY28E EPS. Net: earnings power reset far
  // higher; the debate is now peak-cycle risk and cash conversion, not demand.
  // ─────────────────────────────────────────────────────────────────────────
  analystConsensus: { rating: 'Buy', targetAvg: 524.75, numAnalysts: 27, asOf: 'Dec 22, 2026' },  // MarketBeat, 19 Buy / 8 Hold. Before the latest report: $480-735, median $600



  revGrowth: [
    [0.76, -0.05, 0.00, 0.03, 0.03], // Bear: FY27 lands ~1% under the $202B guide (nine months are reported), then AI capex normalizes and revenue dips in FY28
    [0.78, 0.16, 0.07, 0.05, 0.04],  // Base: FY27 at the raised $202B guide (+78%), FY28 ~$234B, growth tapers as the $132B backlog ships
    [0.79, 0.25, 0.18, 0.14, 0.10],  // Bull: AI super-cycle, enterprise + sovereign AI adds new leg
  ],

  fcfMargin: [
    [0.08, 0.08, 0.08, 0.09, 0.09], // Bear: server mix pressure, capex stays elevated
    [0.09, 0.09, 0.10, 0.10, 0.11], // Base: thin AI-server mix keeps FCF margin modest
    [0.12, 0.14, 0.16, 0.17, 0.18], // Bull: services attach accelerates, operating leverage
  ],

  exitMultiple: [8, 9, 15],
  ebitdaProxy: [0.09, 0.115, 0.16],  // Base 0.10→0.115 at Q2 FY27 review: FY26A EBITDA margin ~11% ($12.5B/$113.5B) and Q2 FY27 non-GAAP op margin 12.6% — 0.10 sat below actuals
  termGrowth: [0.015, 0.025, 0.030],
  bbRate: [0.005, 0.015, 0.025],

  desc: [
    'The $132B AI backlog slips as customer sites run late on power and cooling and AI CapEx normalizes faster than expected; FY28 revenue declines. Supermicro captures share on liquid-cooled Blackwell configs. PC segment contracts further. Server mix keeps FCF margins at 8%. Multiple compresses to 8× EBITDA as market re-rates Dell as cyclical hardware at peak earnings. Bear-case 5yr target {target} ({cagr} annualized).',
    'Dell delivers on its raised FY27 guidance ($202B revenue, $78B AI servers, $29.68 EPS) after a quarter in which revenue doubled, and FY28 grows mid-teens as the $132B AI backlog ships. Services attach rates improve as enterprise deployments scale from PoC to production infrastructure; storage and networking mix rises. FCF margin edges up from 9% to 11% on operating leverage while server margins ease from their current peak. Growth tapers to mid-single digits as the backlog ships; multiple holds ~9× EBITDA. Base-case 5yr target {target} ({cagr} annualized).',
    'AI becomes the dominant enterprise infrastructure layer and Dell is the distribution channel. Sovereign AI programs, on-prem model hosting, and edge inference drive a second AI server wave in FY29–30. Services ARR grows 20%+/yr. FCF margin reaches 17–18%. Multiple expands to ~15× as earnings quality improves. Bull-case 5yr target {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 785,
    gaapNi: 5936,
    buyback: 3500,
    epsBasis: 'GAAP',
    fy: 'FY26',
    overstatementPct: 50,
    overstatementSource: 'estimated',
    note: 'Critical — estimated. FY26 SBC $785M vs GAAP NI ~$5.9B = naive 13%. DELL stock ~8-10× over 3 years (~$50 in 2023 to ~$586 by Oct 2026 after the Q2 FY27 guide raise); MTM amplifier ~5×. Q2 FY27 SBC $184M/qtr (flat y/y) vs non-GAAP NI $4.6B — the naive ratio is collapsing as earnings explode; refresh at FY27 close. Offset partially by ~$3.5B buybacks (4.5× SBC, 20% offset). Estimated overstatement ~50%.',
  },
  debtSafety: {
    netDebt: 24144,        // Oct 30 2026: $37.7B total debt − $13.6B cash
    ebitda: 22000,         // LTM, approximate: ~$17B at Q2 plus the y/y rise in Q3 operating income ($7.8B vs ~$2.5B)
    fy: 'LTM Q3 FY27',
    note: 'Net Debt/EBITDA ~1.1× (GREEN, Step 2) on approximate LTM EBITDA of ~$22B. Gross debt rose to $37.7B while Dell returned a record $4.9B in Q3. Much of the gross debt is DFS financing debt matched by financing receivables; management puts core leverage at 0.7×.',
  },
});
