// An expanded ledger row: every setup tracked on the stock listed on the left, the selected
// one's panel on the right, and the stock's key level under it.
import React, { useEffect, useMemo, useState } from 'react';
import type { PatternStock, PatternAltSetup, PatternHistoryEntry } from '../../data/patternWatchlist';
import { status, Icon, Status, Group } from '../setupStatus';
import { usd, pct, cap } from '../../format';
import { AnySetup, BothBody, DirBody, HistPanel } from './panels';
import { Chev } from './icons';
import { RatingChip } from './RatingChip';
import { VALUATION } from 'virtual:valuation-groups';
import { GROUP_META } from '../../groups';

// ── Left pane: every setup tracked on this stock ──

type Entry =
  | { kind: 'setup'; key: string; a: AnySetup; st: Status; pattern: string; tf: string; auto?: boolean }
  | { kind: 'hist'; key: string; h: PatternHistoryEntry; st: Status; pattern: string; tf: string; auto?: boolean };

// Setups shown per timeframe in the left list. The data stores up to 5 per timeframe and
// public/setups/TICKER.json carries all of them, so this can be raised on its own.
const MAX_PER_TF = 3;

type Bucket = 'confirmed' | 'attention' | 'pending' | 'update' | 'finished';
const BUCKETS: [Bucket, string][] = [
  ['confirmed', 'Confirmed'], ['attention', 'Undone or at risk'], ['pending', 'Forming or signal'],
  ['update', 'Needs update'], ['finished', 'Finished'],
];
const bucketOf = (g: Group): Bucket =>
  g === 'confirmed' ? 'confirmed' : g === 'undone' || g === 'atrisk' ? 'attention'
    : g === 'update' ? 'update' : g === 'forming' || g === 'signal' || g === 'none' ? 'pending' : 'finished';

const SetupList: React.FC<{ ticker: string; entries: Entry[]; sel: string; onSel: (k: string) => void }> = ({ ticker, entries, sel, onSel }) => (
  <div className="slist">
    <div className="sl-head">Setups on {ticker} · {entries.length}</div>
    {entries.some(e => e.auto) && (
      <div className="sl-legend"><i className="auto-dot" aria-hidden="true" />drawn by the detector, not checked by hand</div>
    )}
    {BUCKETS.map(([b, title]) => {
      const items = entries.filter(e => bucketOf(e.st.group) === b);
      if (!items.length) return null;
      return (
        <div key={b} className="sl-group">
          <div className="sl-gh"><Icon name={items[0].st.icon} />{title} · {items.length}</div>
          {items.map(e => (
            <button key={e.key} type="button" className={`sl-card${sel === e.key ? ' on' : ''}`}
              aria-pressed={sel === e.key} onClick={() => onSel(e.key)}>
              {/* The ticker is on the row above and the panel beside: each card says only
                  what tells it apart -- timeframe, pattern, stage. */}
              <span className="sl-r1">
                <span className="sl-tf">{cap(e.tf)}</span>
                <b className="sl-name">{e.pattern}</b>
                {e.auto && <i className="auto-dot" role="img" aria-label="Machine-drawn" />}
                <Chev />
              </span>
              <span className="sl-r2">
                <span className={e.st.cls}><Icon name={e.st.icon} />{e.st.mid}</span>
              </span>
            </button>
          ))}
        </div>
      );
    })}
  </div>
);

// ── Expanded row ──

// A stock's extra setups are not in the bundle; vite.config.ts writes them to
// public/setups/TICKER.json and an expanded row fetches them, like the candles.
type Extra = { alt?: PatternAltSetup; more?: PatternAltSetup[] };
const extraCache = new Map<string, Extra>();

export const Detail: React.FC<{ s: PatternStock; st: Status; onOpenPage?: (ticker: string) => void }> = ({ s, st, onOpenPage }) => {
  // In dev the data is served unsplit, so fall back to whatever is already on `s`.
  const inline: Extra = { alt: s.alt, more: s.more };
  const [extra, setExtra] = useState<Extra>(() => extraCache.get(s.ticker) ?? inline);

  useEffect(() => {
    if (s.alt || s.more) return;                 // unsplit build: nothing to fetch
    const hit = extraCache.get(s.ticker);
    if (hit) { setExtra(hit); return; }
    let live = true;
    setExtra({});
    fetch(`${import.meta.env.BASE_URL}setups/${s.ticker}.json`)
      .then(r => (r.ok ? r.json() : {}))
      .then((d: Extra) => { extraCache.set(s.ticker, d); if (live) setExtra(d); })
      .catch(() => { /* the main setup still renders without them */ });
    return () => { live = false; };
  }, [s.ticker, s.alt, s.more]);

  const entries = useMemo<Entry[]>(() => {
    const live: Entry[] = [{
      kind: 'setup', key: 'main', a: s as AnySetup, st: status(s, s.price),
      pattern: s.pattern, tf: s.timeframe || 'daily', auto: s.auto,
    }];
    if (extra.alt) live.push({
      kind: 'setup', key: 'alt', a: extra.alt, st: status(extra.alt, s.price),
      pattern: extra.alt.pattern ?? s.pattern, tf: extra.alt.timeframe, auto: extra.alt.auto,
    });
    (extra.more ?? []).forEach((m, i) => live.push({
      kind: 'setup', key: 'm' + i, a: m, st: status(m, s.price),
      pattern: m.pattern ?? s.pattern, tf: m.timeframe, auto: m.auto,
    }));

    // Shelved readings are kept in the data and out of the list: still valid, but old
    // enough and far enough undone that showing them says something about the stock that
    // nobody believes. They come back when the break does.
    const awake = live.filter(e => !(e.kind === 'setup' && e.a.dormant));

    // more[] can repeat a setup that is already the main one or the alt.
    const seen = new Set<string>();
    const unique = awake.filter(e => {
      const a = e.kind === 'setup' ? e.a : null;
      const sig = [e.pattern, e.tf, a?.direction, a?.stage, a?.confirm ?? a?.breakUp].join('|');
      return seen.has(sig) ? false : (seen.add(sig), true);
    });

    // Setups pointing the same way as the stock's own trend come first, so a
    // falling stock leads with its short setups and a rising one with its longs.
    // A 'both' setup sits between the two; on a flat or unknown trend nothing
    // is reordered and the stored order stands.
    const rank = (e: Entry) => {
      const d = e.kind === 'setup' ? e.a.direction : undefined;
      if (s.trend === 'up') return d === 'up' ? 0 : d === 'both' ? 1 : 2;
      if (s.trend === 'down') return d === 'down' ? 0 : d === 'both' ? 1 : 2;
      return 1;
    };

    const order: string[] = [];
    const byTf = new Map<string, Entry[]>();
    unique.forEach(e => {
      const k = e.tf || 'daily';
      if (!byTf.has(k)) { byTf.set(k, []); order.push(k); }
      byTf.get(k)!.push(e);
    });

    const out: Entry[] = [];
    order.forEach(tf => {
      const list = byTf.get(tf)!;
      out.push(...list
        .map((e, i) => ({ e, i, r: rank(e) }))
        .sort((a, b) => a.r - b.r || a.i - b.i)   // ties keep the stored order
        .slice(0, MAX_PER_TF)
        .map(x => x.e));
    });

    (s.history ?? []).forEach((h, i) => out.push({
      kind: 'hist', key: 'h' + i, h, st: status(h), pattern: h.pattern, tf: h.timeframe,
    }));
    return out;
  }, [s, extra]);

  // Counted but not listed: the point of shelving is that the reading is out of the way.
  // A line saying how many exist keeps them from disappearing without trace.
  const shelved = useMemo(() => {
    const all: AnySetup[] = [s as AnySetup, ...(extra.alt ? [extra.alt] : []), ...(extra.more ?? [])];
    return all.filter(a => a.dormant);
  }, [s, extra]);

  const [sel, setSel] = useState(entries[0].key);
  const cur = entries.find(e => e.key === sel) ?? entries[0];

  const panel = cur.kind === 'hist'
    ? <HistPanel s={s} h={cur.h} st={cur.st} />
    : cur.a.direction === 'both'
      ? <BothBody s={s} a={cur.a} st={cur.st} />
      : <DirBody s={s} a={cur.a} st={cur.st} />;

  return (
    <div className="dsplit">
      <div className="dlist">
        <SetupList ticker={s.ticker} entries={entries} sel={cur.key} onSel={setSel} />
        {shelved.length > 0 && (
          <p className="shelved" title={shelved.map(a => a.dormantNote).filter(Boolean).join('\n\n')}>
            {shelved.length} shelved reading{shelved.length > 1 ? 's' : ''} — still valid, long
            since undone, and waiting for the break to re-form.
          </p>
        )}
      </div>
      <div className="dpanel">
        {/* The valuation verdict in the panel, so a setup and the case for owning the stock
            are read together; the full model is one click away. */}
        {VALUATION[s.ticker] && onOpenPage && (
          <div className="valbar">
            <RatingChip rating={VALUATION[s.ticker].rating} />
            <span>{GROUP_META[VALUATION[s.ticker].group].label} · five-year valuation model</span>
            <button type="button" onClick={() => onOpenPage(s.ticker)}>Open valuation →</button>
          </div>
        )}
        {panel}
        {s.keyLevel && (
          <div className="callout">
            <div className="cl-k">Key level <b className="num">{usd(s.keyLevel.price)}</b> <span>{pct(s.price, s.keyLevel.price)} from now</span></div>
            <p>{s.keyLevel.text}</p>
          </div>
        )}
      </div>
    </div>
  );
};
