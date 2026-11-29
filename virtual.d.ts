// The `stock-catalog` plugin in vite.config.ts serves this at build time: one row per
// file in stocks/, so a route can name a stock without loading its definition.
declare module 'virtual:stock-catalog' {
  export const STOCK_CATALOG: { ticker: string; name: string }[];
}

// `landing-ledger` / `ledger-summary` in vite.config.ts: a row's shown setups, slimmed.
declare module 'virtual:landing-ledger' {
  import type { LedgerSummaryRow } from 'virtual:ledger-summary';
  export type LandingRow = LedgerSummaryRow;
  export const LANDING_ROWS: LandingRow[];
  export const LEDGER_STATS: { nearEntry: number; fresh: number };
}

declare module 'virtual:ledger-summary' {
  import type { PatternDirection, PatternStage, PatternTimeframe } from './data/patternWatchlist';
  export interface LedgerSummarySetup {
    pattern: string; timeframe: PatternTimeframe; direction: PatternDirection; stage: PatternStage;
    stageDate: string | null; confirm: number | null; target: number | null; invalidation: number | null;
    auto: boolean;
  }
  export interface LedgerSummaryRow {
    ticker: string; price: number; priceDate: string; rsi: number | null; checked: boolean;
    main: LedgerSummarySetup; alt: LedgerSummarySetup | null;
  }
  export const LEDGER_SUMMARY: Record<string, LedgerSummaryRow>;
}

// `valuation-groups` in vite.config.ts: each covered stock's group and rating, at build time.
declare module 'virtual:valuation-groups' {
  export const VALUATION: Record<string, {
    group: 'PRIME_GROWTH' | 'TURBO_GROWTH' | 'WATCH_LIST' | 'AVOID';
    rating: 'STRONG BUY' | 'BUY' | 'HOLD' | 'OVERVALUED';
  }>;
}

declare module 'virtual:valuation-list' {
  /** One row per covered stock for the #stocks page, in group order, A-Z inside each. */
  export interface ValuationRow {
    ticker: string;
    name: string;
    sector: string;
    price: number;
    target: number;
    /** Base-case five-year upside as a fraction (0.25 = +25%). */
    upside: number;
    rs: number;
    rating: 'STRONG BUY' | 'BUY' | 'HOLD' | 'OVERVALUED';
    group: 'PRIME_GROWTH' | 'TURBO_GROWTH' | 'WATCH_LIST' | 'AVOID';
    report: string | null;
  }
  export const VALUATION_LIST: ValuationRow[];
}
