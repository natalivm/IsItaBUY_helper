import React, { useEffect, useMemo, useState } from 'react';
import { PATTERN_STOCKS, PatternStock } from '../data/patternWatchlist';
import { status, Group } from './setupStatus';
import { isNearEntry, isFresh, distanceToLine, NEAR_ENTRY_BAND, FRESH_DAYS, UNDONE_LIMIT } from '../setupFacets';
import { pct0, day } from '../format';
import { momentumOf } from '../momentum';
import { GROUP_ORDER, GROUP_META, StockGroup } from '../groups';
import { VALUATION } from 'virtual:valuation-groups';
import { LedgerRow, Row } from './watchlist/LedgerRow';
import { Bolt } from './watchlist/icons';
import './tokens.css';
import './PatternWatchlist.css';

// The #watchlist route: one scannable ledger of tickers. Clicking the ticker opens the
// stock's valuation page; clicking anywhere else on the row unfolds its trading setups --
// every setup tracked on the stock listed on the left, the selected one's chart, stage and
// rules on the right (components/watchlist/). Stocks we cover that have no pattern data yet
// are listed with empty fields.

// What the list can be narrowed to. The first three are about acting -- where the entry
// is, what just broke, what momentum backs -- and the rest are the stages that need a
// look. "Confirmed" is not a chip: it held 171 of 191 rows and split nothing.
type Show = 'all' | 'near' | 'fresh' | 'momentum' | Group;
const FACETS: [Show, string, string][] = [
  ['all', 'All', 'Every stock on the ledger'],
  ['near', 'Near entry', `A confirmed break back at its line, within ${NEAR_ENTRY_BAND * 100}% — the entry with the tightest stop`],
  ['fresh', 'Fresh', `Break confirmed in the last ${FRESH_DAYS} days`],
  ['momentum', 'Momentum', 'Daily RSI backs the setup: 60 or above for a long, 40 or below for a short'],
];
const STAGE_CHIPS: [Group, string, string][] = [
  ['forming', 'Forming', 'No break yet'],
  ['signal', 'Signal', 'Broke out, waiting for the confirming close'],
  ['undone', 'Undone', `Confirmed, then gave back more than ${UNDONE_LIMIT * 100}% — the break has come apart`],
  ['atrisk', 'At risk', 'Closed back past invalidation; a follow-through close fails it'],
  ['update', 'Needs update', 'Closed past a limit while pending; a new drawing is due'],
  ['target', 'Target hit', 'Reached its target'],
  ['failed', 'Failed', 'Invalidated'],
  ['none', 'No data', 'No setup tracked yet'],
];
type Side = 'all' | 'up' | 'down';
type Sort = 'default' | 'entry' | 'target' | 'momentum';
const SORTS: [Sort, string][] = [
  ['default', 'Ledger order'], ['entry', 'Closest to entry'], ['target', 'Room to target'], ['momentum', 'RSI, highest first'],
];

const showsAs = (r: Row, show: Show): boolean => {
  const s = r.setup;
  if (show === 'all') return true;
  if (show === 'near') return isNearEntry(s, s?.price);
  if (show === 'fresh') return isFresh(s, s?.priceDate);
  if (show === 'momentum') return momentumOf(s?.rsi, s?.direction) === 'with';
  return status(s, s?.price).group === show;
};

// ── Rows ──

const toTarget = (s: PatternStock | null) => !s ? -Infinity : s.direction === 'both' && s.goalUp == null ? -Infinity : s.direction === 'both'
  ? Math.max(Math.abs(pct0(s.price, s.goalUp!)), Math.abs(pct0(s.price, s.goalDown!)))
  : Math.abs(pct0(s.price, s.target!));

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** How well a row matches the search box: 0 is no match, higher is better.
 *
 *  A company name only counts at the start of a word. Searching "CAT" used to return
 *  Verizon Communications, because "cat" sits inside the word -- which reads as the
 *  wrong row opening rather than as a search hit. */
function searchRank(r: Row, q: string): number {
  const tk = r.ticker.toLowerCase();
  if (tk === q) return 4;
  if (tk.startsWith(q)) return 3;
  if (new RegExp(`\\b${escapeRe(q)}`, 'i').test(r.name)) return 2;
  return tk.includes(q) ? 1 : 0;
}

const readPref = (key: string, fallback: string) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};
const writePref = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* storage unavailable — non-fatal */ }
};

// ── Page ──

interface PatternWatchlistProps {
  /** Ticker and name for every stock with a valuation page — all this list needs from
   *  them, and ~3 KB against the 555 KB the definitions themselves cost. Built at build
   *  time by `stockCatalog()` in vite.config.ts. */
  catalog: { ticker: string; name: string }[];
  onOpenStock: (ticker: string) => void;
  /** Opens the drawer on the glossary. */
  onOpenGuide?: () => void;
  headerControls?: React.ReactNode;
  /** Pre-fill the search box — the landing page links here filtered to one symbol. */
  initialQuery?: string;
}

// The valuation groups, plus a section for ledger entries with no valuation page.
// From groups.ts, which has no dependencies -- constants.ts would pull every stock file in.
type VGroup = StockGroup | 'UNCOVERED';
const VGROUP_ORDER: VGroup[] = [...GROUP_ORDER, 'UNCOVERED'];
const VGROUP_LABEL: Record<VGroup, string> = {
  ...Object.fromEntries(GROUP_ORDER.map(g => [g, GROUP_META[g].label])) as Record<StockGroup, string>,
  UNCOVERED: 'NOT COVERED',
};

// Valuation groups (PRIME / TURBO / WATCH / AVOID), computed at build time
// (`valuation-groups` in vite.config.ts). This used to import services/universe after first
// paint -- every stock definition and the projection service, 340 KB -- to work out four
// words per stock. A stock with no valuation page (SPY, QQQ and the watchlist-only symbols)
// has no group and lands in "Not covered".
const groupOf = Object.fromEntries(Object.entries(VALUATION).map(([t, v]) => [t, v.group])) as Record<string, VGroup>;

const PatternWatchlist: React.FC<PatternWatchlistProps> = ({ catalog, onOpenStock, onOpenGuide, headerControls, initialQuery = '' }) => {
  const [show, setShow] = useState<Show>(() => readPref('pbw-show', 'all') as Show);
  const [side, setSide] = useState<Side>(() => {
    const p = readPref('pbw-side', 'all');
    return p === 'up' || p === 'down' ? p : 'all';
  });
  const [checkedOnly, setCheckedOnly] = useState(() => readPref('pbw-checked', '0') === '1');
  const [sortBy, setSortBy] = useState<Sort>(() => {
    const p = readPref('pbw-sort', 'default');
    return SORTS.some(([k]) => k === p) ? p as Sort : 'default';
  });
  const [query, setQuery] = useState(initialQuery);
  // `#watchlist/TICKER` names one stock; typing in the box is a search. They used to be
  // the same thing, which worked only while tickers were long: "D" for Dominion matched
  // every ticker containing a d and every company name with a word starting with one, so
  // the landing page's "See D in the watchlist" opened 22 rows. `picked` holds the ticker
  // the route named and is cleared the moment the box is edited, so the link selects and
  // the box still searches.
  const [picked, setPicked] = useState(initialQuery);
  // One row open at a time: opening another closes the last, so the ledger
  // never turns into a stack of panels.
  const [openTicker, setOpenTicker] = useState<string | null>(null);
  const [grouped, setGrouped] = useState(() => readPref('pbw-grouped', '1') !== '0');

  useEffect(() => { setQuery(initialQuery); setPicked(initialQuery); }, [initialQuery]);

  // Escape closes the open row, wherever focus happens to be.
  useEffect(() => {
    if (!openTicker) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenTicker(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openTicker]);

  // Pattern stocks first (in curated order), then every covered stock that has no setup yet.
  const allRows = useMemo<Row[]>(() => {
    const seen = new Set(PATTERN_STOCKS.map(s => s.ticker));
    const named = new Map(catalog.map(c => [c.ticker, c.name]));
    const withSetup = PATTERN_STOCKS.map(s => ({ ticker: s.ticker, name: named.get(s.ticker) ?? s.name, setup: s }));
    const missing = catalog
      .filter(c => !seen.has(c.ticker))
      .sort((a, b) => a.ticker.localeCompare(b.ticker))
      .map(c => ({ ticker: c.ticker, name: c.name, setup: null }));
    return [...withSetup, ...missing];
  }, [catalog]);

  const hasPage = useMemo(() => new Set(catalog.map(c => c.ticker)), [catalog]);

  // Side and "checked only" narrow everything, the counts on the chips included, so a chip
  // always says how many rows it would show.
  const base = useMemo(() => allRows.filter(r =>
    (side === 'all' || r.setup?.direction === side)
    && (!checkedOnly || !!r.setup?.checkedOn)), [allRows, side, checkedOnly]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const [k] of [...FACETS, ...STAGE_CHIPS]) c[k] = base.filter(r => showsAs(r, k)).length;
    return c;
  }, [base]);
  const checkedCount = useMemo(() => allRows.filter(r => r.setup?.checkedOn).length, [allRows]);

  const activeShow: Show = show === 'all' || counts[show] ? show : 'all';

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    // Only when the ledger actually holds that ticker: a route naming a stock that is not
    // here falls back to the search, rather than showing an empty page.
    const sel = picked.trim().toLowerCase();
    const exact = sel && allRows.some(r => r.ticker.toLowerCase() === sel) ? sel : '';
    // A route naming one stock shows it whatever the filters say.
    const out = (exact ? allRows : base).filter(r =>
      exact ? r.ticker.toLowerCase() === exact : showsAs(r, activeShow) && (!q || searchRank(r, q) > 0));
    // With a query and no sort chosen, the best match leads: searching CAT should put
    // Caterpillar first, not leave it under whatever the stored order happened to be.
    if (q && sortBy === 'default') out.sort((a, b) => searchRank(b, q) - searchRank(a, q));
    if (sortBy === 'target') out.sort((a, b) => toTarget(b.setup) - toTarget(a.setup));
    if (sortBy === 'momentum') out.sort((a, b) => (b.setup?.rsi ?? -1) - (a.setup?.rsi ?? -1));
    if (sortBy === 'entry') {
      // Nearest to its line first; a setup past its line or without one goes last.
      const d = (r: Row) => { const x = distanceToLine(r.setup, r.setup?.price); return x == null || x < 0 ? Infinity : x; };
      out.sort((a, b) => d(a) - d(b));
    }
    return out;
  }, [allRows, base, activeShow, query, picked, sortBy]);

  // The filtered, sorted rows split into the four valuation groups, in order, plus the
  // ledger entries that have no valuation page. Order and sort inside each group are
  // whatever `rows` already decided, so the sort chips keep working.
  const sections = useMemo(() => {
    if (!grouped) return null;
    const by: Record<string, typeof rows> = {};
    rows.forEach(r => {
      const g = groupOf[r.ticker] ?? 'UNCOVERED';
      (by[g] ||= []).push(r);
    });
    return VGROUP_ORDER.map(k => [k, VGROUP_LABEL[k], by[k] || []] as const)
      .filter(([, , items]) => items.length > 0);
  }, [rows, grouped]);

  const asOf = useMemo(() => PATTERN_STOCKS.map(s => s.priceDate).sort().pop(), []);

  return (
    <div className="pbw">
      <div className="wrap">
        <header>
          <div>
            {asOf && <div className="asof">Prices as of {day(asOf)}</div>}
          </div>
          {headerControls && <div className="hdr-ctl">{headerControls}</div>}
        </header>

        <div className="tools">
          <div className="summary" role="group" aria-label="Show">
            {FACETS.map(([k, l, help]) => (
              <button key={k} className="chip" aria-pressed={activeShow === k} title={help}
                onClick={() => { setShow(k); writePref('pbw-show', k); }}>
                {k === 'momentum' && <Bolt />}{l}<span className="n">{k === 'all' ? base.length : counts[k]}</span>
              </button>
            ))}
            {STAGE_CHIPS.map(([k, l, help]) => counts[k] ? (
              <button key={k} className="chip stage" aria-pressed={activeShow === k} title={help}
                onClick={() => { setShow(k); writePref('pbw-show', k); }}>
                {l}<span className="n">{counts[k]}</span>
              </button>
            ) : null)}
          </div>
          <div className="tools-row">
            <div className="seg" role="group" aria-label="Direction">
              {(['all', 'up', 'down'] as Side[]).map(k => (
                <button key={k} className="chip" aria-pressed={side === k}
                  onClick={() => { setSide(k); writePref('pbw-side', k); }}>
                  {k === 'all' ? 'Both sides' : k === 'up' ? 'Long' : 'Short'}
                </button>
              ))}
            </div>
            <button className="chip" aria-pressed={checkedOnly}
              title="Only stocks whose setups somebody checked against the charts"
              onClick={() => { const next = !checkedOnly; setCheckedOnly(next); writePref('pbw-checked', next ? '1' : '0'); }}>
              <i className="check-dot" aria-hidden="true" />Checked<span className="n">{checkedCount}</span>
            </button>
            <button className="chip" aria-pressed={grouped}
              title="Split the list into PRIME GROWTH / TURBO GROWTH / WATCH LIST / AVOID"
              onClick={() => { const next = !grouped; setGrouped(next); writePref('pbw-grouped', next ? '1' : '0'); }}>
              Valuation groups
            </button>
            {onOpenGuide && <button className="linkbtn" onClick={onOpenGuide}>What do these mean?</button>}
            <label className="sortsel">
              <span>Sort</span>
              <select value={sortBy} onChange={e => { const v = e.target.value as Sort; setSortBy(v); writePref('pbw-sort', v); }}>
                {SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <input type="search" value={query}
              onChange={e => { setQuery(e.target.value); setPicked(''); }}
              placeholder="Search ticker or company" aria-label="Search ticker or company" />
          </div>
        </div>

        <div className="ledger">
          <div className="head" aria-hidden="true">
            <span>Stock</span><span>Status</span><span className="pc">Pattern</span><span className="r">Target</span><span className="r">Invalidation</span><span></span>
          </div>
          <div className="rows">
            {rows.length === 0
              ? <div className="empty">No stocks match these filters.</div>
              : sections
                ? sections.map(([key, label, items]) => (
                  <React.Fragment key={key}>
                    <div className={`vgroup vg-${key.toLowerCase()}`}>
                      {label}<span className="n">{items.length}</span>
                    </div>
                    {items.map(r => (
                      <LedgerRow key={r.ticker} row={r} hasPage={hasPage.has(r.ticker)}
                        open={openTicker === r.ticker}
                        onToggle={() => setOpenTicker(t => t === r.ticker ? null : r.ticker)}
                        onOpenPage={onOpenStock} />
                    ))}
                  </React.Fragment>
                ))
                : rows.map(r => (
                  <LedgerRow key={r.ticker} row={r} hasPage={hasPage.has(r.ticker)}
                    open={openTicker === r.ticker}
                    onToggle={() => setOpenTicker(t => t === r.ticker ? null : r.ticker)}
                    onOpenPage={onOpenStock} />
                ))}
          </div>
        </div>

        <p className="foot">Percentages are measured from the latest close shown for each stock. Targets are projections, not promises. Nothing here is financial advice.</p>
      </div>
    </div>
  );
};

export default PatternWatchlist;

