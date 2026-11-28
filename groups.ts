// The valuation groups, with no dependencies. constants.ts re-exports these; the ledger
// imports them from here, because importing constants.ts would pull every stock definition
// into its chunk. The ledger used to keep its own copy of the labels for that reason.

export type StockGroup = 'PRIME_GROWTH' | 'TURBO_GROWTH' | 'WATCH_LIST' | 'AVOID';

export const GROUP_ORDER: StockGroup[] = ['PRIME_GROWTH', 'TURBO_GROWTH', 'WATCH_LIST', 'AVOID'];

export const GROUP_META: Record<StockGroup, { label: string; desc: string }> = {
  PRIME_GROWTH: { label: 'PRIME GROWTH', desc: 'Large Cap · Strong Valuation · High or Rising Momentum' },
  TURBO_GROWTH: { label: 'TURBO GROWTH', desc: 'Growth Cap · Compelling Value · High or Rising RS' },
  WATCH_LIST: { label: 'WATCH LIST', desc: 'Monitoring · Criteria Not Met' },
  AVOID: { label: 'AVOID', desc: 'Overvalued · Negative Base-Case Upside' },
};
