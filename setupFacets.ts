// What a setup's numbers say about acting on it, in one place. The ledger's filters, its row
// status and the landing page's counts all read these, and vite.config.ts imports this file
// to compute those counts at build time -- so a definition cannot drift between them.
// No dependencies, on purpose.

/** Within this of its line, a confirmed break is at its entry. RULEBOOK.md, "Where you enter
 *  is the trade": the entry is a pullback to the line, where the stop is immediate. */
export const NEAR_ENTRY_BAND = 0.03;
/** Past this much given back, a confirmed break has come apart (pattern_watchlist.py
 *  STRANDED_UNDONE). A smaller give-back near the line is the pullback, not a failure. */
export const UNDONE_LIMIT = 0.10;
/** A break confirmed within this many days is fresh. */
export const FRESH_DAYS = 10;

export interface FacetSetup {
  direction: string;
  stage: string;
  confirm?: number | null;
  invalidation?: number | null;
  stageDate?: string | null;
}

const BROKEN = new Set(['confirmed', 'retest', 'atRisk']);

/** How far price has gone back past the level that confirmed the break, in %, or null. */
export function undoneBy(s: FacetSetup | null | undefined, price?: number): number | null {
  if (!s || price == null || s.confirm == null || !BROKEN.has(s.stage)) return null;
  if (s.direction !== 'up' && s.direction !== 'down') return null;
  const past = s.direction === 'up' ? s.confirm - price : price - s.confirm;
  return past > 0 ? (past / s.confirm) * 100 : null;
}

/** Distance from price to the line, as a fraction of price, on the side the break left
 *  intact (negative once price is past it). Null when there is no line to measure. */
export function distanceToLine(s: FacetSetup | null | undefined, price?: number): number | null {
  if (!s || price == null || s.invalidation == null) return null;
  if (s.direction === 'up') return (price - s.invalidation) / price;
  if (s.direction === 'down') return (s.invalidation - price) / price;
  return null;
}

/** A confirmed break back at its line, not past it: the entry. */
export function isNearEntry(s: FacetSetup | null | undefined, price?: number): boolean {
  if (!s || (s.stage !== 'confirmed' && s.stage !== 'retest')) return false;
  const d = distanceToLine(s, price);
  return d != null && d >= 0 && d <= NEAR_ENTRY_BAND;
}

/** A confirmed break that has given back more than UNDONE_LIMIT and is not at its line. */
export function isUndone(s: FacetSetup | null | undefined, price?: number): boolean {
  const u = undoneBy(s, price);
  return u != null && u > UNDONE_LIMIT * 100 && !isNearEntry(s, price);
}

/** Confirmed within FRESH_DAYS of `asOf` ('YYYY-MM-DD'). */
export function isFresh(s: FacetSetup | null | undefined, asOf?: string): boolean {
  if (!s || s.stage !== 'confirmed' || !s.stageDate || !asOf) return false;
  const days = (Date.parse(asOf + 'T00:00:00Z') - Date.parse(s.stageDate + 'T00:00:00Z')) / 86_400_000;
  return days >= 0 && days <= FRESH_DAYS;
}
