// The `stock-catalog` plugin in vite.config.ts serves this at build time: one row per
// file in stocks/, so a route can name a stock without loading its definition.
declare module 'virtual:stock-catalog' {
  export const STOCK_CATALOG: { ticker: string; name: string }[];
}

// `landing-ledger` in vite.config.ts: the slice of the ledger the landing page reads.
declare module 'virtual:landing-ledger' {
  import type { PatternDirection, PatternStage, PatternTimeframe } from './data/patternWatchlist';
  export interface LandingSetup {
    pattern: string; timeframe: PatternTimeframe; direction: PatternDirection; stage: PatternStage;
    target: number | null; invalidation: number | null; auto: boolean;
  }
  export interface LandingRow {
    ticker: string; price: number; priceDate: string; rsi: number | null;
    main: LandingSetup; alt: LandingSetup | null;
  }
  export const LANDING_ROWS: LandingRow[];
  export const LEDGER_STATS: { tracked: number; confirmed: number };
}

// `valuation-groups` in vite.config.ts: each covered stock's group, computed at build time.
declare module 'virtual:valuation-groups' {
  export const VALUATION_GROUPS: Record<string, 'PRIME_GROWTH' | 'TURBO_GROWTH' | 'WATCH_LIST' | 'AVOID'>;
}
