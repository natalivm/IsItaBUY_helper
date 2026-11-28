// The right-hand panel of an expanded row: one setup's heading, stage rail, chart and
// Prices & Rules dialog, for each of the three shapes a setup can take.
import React from 'react';
import type { PatternStock, PatternAltSetup, PatternHistoryEntry, PatternStage, PatternAgree } from '../../data/patternWatchlist';
import SetupChart, { ChartLevel, ChartMarker } from '../SetupChart';
import { Icon, Status } from '../setupStatus';
import { usd, pct, cap, day } from '../../format';
import { flagFor } from './marketClock';
import PricesRules from './PricesRules';

const STAGES: PatternStage[] = ['forming', 'signal', 'confirmed', 'target'];

// A setup flagged "update" still renders its levels as of the stage it was in.
export function asPrev<T extends { stage: PatternStage; prevStage?: PatternStage }>(x: T): T {
  return x.stage === 'update' ? { ...x, stage: x.prevStage ?? 'forming' } : x;
}

// Chart levels + stage marker for a single-direction setup (main or alt).
export function chartSpec(s: { direction: string; stage: PatternStage; stageDate?: string; signal?: number; confirm?: number; invalidation?: number; target?: number }) {
  const dn = s.direction === 'down';
  const levels: ChartLevel[] = [];
  if (s.target != null) levels.push({ price: s.target, label: s.stage === 'target' ? 'Reached' : 'Target', tone: 'target' });
  if (s.confirm != null) levels.push({ price: s.confirm, label: 'Confirm', tone: dn ? 'down' : 'up' });
  if (s.signal != null) levels.push({ price: s.signal, label: 'Signal', tone: 'muted' });
  if (s.invalidation != null) levels.push({ price: s.invalidation, label: 'Invalidation', tone: 'down', solid: true });
  const word: Partial<Record<PatternStage, string>> = { signal: 'Signal', confirmed: 'Confirmed', target: 'Target' };
  const marker: ChartMarker | undefined = s.stageDate && word[s.stage]
    ? { date: s.stageDate, text: word[s.stage]!, tone: dn ? 'down' : 'up', above: dn }
    : undefined;
  return { levels, marker };
}

// Several stored setups pointing to the same target (within 5%) mean more confidence.
// The scripts precompute this as `agree` on the shown setups.
export const Agreement: React.FC<{ agree?: PatternAgree }> = ({ agree }) => {
  if (!agree || agree.n < 2) return null;
  const range = agree.lo === agree.hi ? usd(agree.lo) : `${usd(agree.lo)}–${usd(agree.hi)}`;
  return (
    <div className="agree-note">
      <b>{agree.n} patterns agree.</b> {agree.with.join(', ')} {agree.with.length > 1 ? 'point' : 'points'} to a similar target ({range}).
    </div>
  );
};

export const AutoNote: React.FC<{ on?: boolean }> = ({ on }) => on
  ? <div className="auto-note"><i className="auto-dot" />This setup was drawn by the detector. Its lines and levels have not been checked by hand.</div>
  : null;

export const UpdateBanner: React.FC<{ note?: string }> = ({ note }) => (
  <div className="upd-banner">
    <Icon name="refresh" />
    <span><b>Needs updating.</b> {note}</span>
  </div>
);

interface Rung { k: string; cls: string; pcls?: string; v: number; p?: boolean; now?: boolean }

// 'YYYY-MM-DD' → 'MM/DD', matching the `upd` tag on the stock pages.
const updTag = (d: string) => d.slice(5, 7) + '/' + d.slice(8, 10);

const Ladder: React.FC<{ rungs: Rung[]; price: number; priceDate: string }> = ({ rungs, price, priceDate }) => (
  <div className="ladder">
    {rungs.map(r => (
      <div key={r.k} className={`rung ${r.now ? 'now' : ''}`}>
        <span className="kw">
          <span className={`k ${r.cls}`}>{r.k}</span>
          {r.now && <span className="upd" title={`Price updated ${day(priceDate)}`}>upd {updTag(priceDate)}</span>}
        </span>
        <span className="v">{r.p && <small className={r.pcls || r.cls}>{pct(price, r.v)}</small>}<b>{usd(r.v)}</b></span>
      </div>
    ))}
  </div>
);

// `title` because these truncate: the Pattern column cannot hold every row's chips, so a
// crowded row shows a stem and the hover carries the whole text.
export const Flag: React.FC<{ text?: string; keyFlag?: boolean }> = ({ text, keyFlag }) =>
  text ? <span className={`flag${keyFlag ? ' key' : ''}`} title={text}>{text}</span> : null;

/** How far price has retraced back past the level that confirmed the break, as a %, or null.
 *
 *  A confirmed break only *fails* on a close past invalidation plus a follow-through close,
 *  and on a wide pattern that level can sit 50-90% away -- so a break can give back
 *  everything it gained and still read "Break confirmed". A third of the confirmed setups
 *  on the ledger are in that state. This says so on the row; it changes no stage and no
 *  level, and the setup is still the one the rules say it is. */
export function undoneBy(
  a: { direction: string; stage: PatternStage; confirm?: number } | null | undefined,
  price?: number,
): number | null {
  if (!a || price == null || a.confirm == null) return null;
  if (a.stage !== 'confirmed' && a.stage !== 'retest' && a.stage !== 'atRisk') return null;
  if (a.direction !== 'up' && a.direction !== 'down') return null;
  const past = a.direction === 'up' ? a.confirm - price : price - a.confirm;
  return past > 0 ? (past / a.confirm) * 100 : null;
}

export const Undone: React.FC<{ pct: number | null; tf?: string }> = ({ pct, tf }) =>
  pct == null ? null : (
    <span
      className="flag undone"
      title={`Price has given back the whole break — it sits ${pct.toFixed(1)}% back past the ${tf || 'daily'} close that confirmed it. The setup has not formally failed, but it is not working.`}
    >
      Break undone {pct.toFixed(0)}%
    </span>
  );

// ── Expanded row: the stock's setups on the left, the selected one on the right ──

// Main setup and alt setups share these fields; the main one also carries
// hand-written signal / confirm rules.
export type AnySetup = PatternAltSetup & { signalRule?: string; confirmRule?: string };

const PanelHead: React.FC<{
  s: PatternStock; st: Status; pattern: string; tf: string; date?: string; extra?: string; flag?: string;
  undone?: number | null; right?: React.ReactNode;
}> = ({ s, st, pattern, tf, date, extra, flag, undone, right }) => (
  <div className="ptop">
  <div className="phead">
    <div className="ph-top"><b className="ph-tk">{s.ticker}</b><span className="ph-name">{s.name}</span></div>
    <div className={`ph-st ${st.cls}`}><Icon name={st.icon} />{st.label}</div>
    <div className="ph-sub">
      {pattern} · {cap(tf)} chart{date ? ` · ${day(date)}` : ''}{extra ? ` · ${extra}` : ''}
    </div>
    <Flag text={flag} />
    <Undone pct={undone ?? null} tf={tf} />
  </div>
  {right}
  </div>
);

// ── Panel: either-direction setup ("both") ──

export const BothBody: React.FC<{ s: PatternStock; a: AnySetup; st: Status }> = ({ s, a, st }) => {
  const tf = a.timeframe || 'daily';
  const pattern = a.pattern ?? s.pattern;
  if (a.breakUp == null || a.breakDown == null || a.goalUp == null || a.goalDown == null) {
    // Pending with no clear pattern yet: just the candles.
    return (
      <div className="detail" style={{ '--tone': 'var(--wait)' } as React.CSSProperties}>
        <PanelHead s={s} st={st} pattern={pattern} tf={tf} flag={flagFor(tf, a.flag)} />
        <AutoNote on={a.auto} />
        <SetupChart ticker={s.ticker} price={s.price} timeframe={tf} levels={[]} />
        {a.note && <p className="note">{a.note}</p>}
      </div>
    );
  }
  const rungs: Rung[] = [
    { k: 'Goal up', cls: 'k-tgt', v: a.goalUp!, p: true },
    { k: 'Breaks up', cls: 'k-tgt', v: a.breakUp!, p: true },
    { k: 'Now', cls: '', v: s.price, now: true },
    { k: 'Breaks down', cls: 'k-inv', v: a.breakDown!, p: true },
    { k: 'Goal down', cls: 'k-tgt', pcls: 'k-inv', v: a.goalDown!, p: true },
  ];
  return (
    <div className="detail" style={{ '--tone': 'var(--wait)' } as React.CSSProperties}>
      <PanelHead s={s} st={st} pattern={pattern} tf={tf} extra="Either direction" flag={flagFor(tf, a.flag)}
        right={<PricesRules label={`${cap(tf)} prices & rules`}>
      <div>
        <h3>Prices that matter</h3>
        <Ladder rungs={rungs} price={s.price} priceDate={s.priceDate} />
        <p className="note">Latest close {usd(s.price)} on {day(s.priceDate)}. Goals are projections, not promises.</p>
      </div>
      <div>
        <h3>Rules</h3>
        <ul className="rules" style={{ color: 'var(--fg)' }}>
          <li><Icon name="up" color="var(--up)" /><span><b>Breaks up:</b> a completed {tf} close above {usd(a.breakUp!)} starts a signal.</span></li>
          <li><Icon name="down" color="var(--down)" /><span><b>Breaks down:</b> a completed {tf} close below {usd(a.breakDown!)} starts a signal.</span></li>
          <li><Icon name="check" color="var(--muted)" /><span><b>Confirms:</b> a later completed {tf} close beyond that signal candle's extreme.</span></li>
        </ul>
        {a.note && <p className="thesis">{a.note}</p>}
      </div>
        </PricesRules>} />
      <Agreement agree={a.agree} />
      <AutoNote on={a.auto} />
      {a.stage === 'update' && <UpdateBanner note={a.updateNote} />}
      <div className="stepper" aria-label="Pattern stage">
        {['Forming', 'Signal', 'Confirmed', 'Target'].map((l, i) => (
          <div key={l} className={`step ${i === 0 ? 'now' : ''}`}><i></i><span>{l}</span></div>
        ))}
      </div>
      <SetupChart ticker={s.ticker} price={s.price} timeframe={tf} lines={a.lines} levels={[
        { price: a.goalUp!, label: 'Goal up', tone: 'target' },
        { price: a.breakUp!, label: 'Breaks up', tone: 'up' },
        { price: a.breakDown!, label: 'Breaks down', tone: 'down' },
        { price: a.goalDown!, label: 'Goal down', tone: 'target' },
      ]} />
    </div>
  );
};

// ── Panel: single-direction setup ──

export const DirBody: React.FC<{ s: PatternStock; a: AnySetup; st: Status }> = ({ s, a: raw, st }) => {
  const a = asPrev(raw);
  const dn = a.direction === 'down';
  const tone = a.stage === 'failed' ? 'var(--fail)' : (dn ? 'var(--down)' : 'var(--up)');
  const hasSig = a.signal != null;
  const SL = hasSig ? ['Forming', 'Signal', 'Confirmed', 'Target'] : ['Forming', 'Confirmed', 'Target'];
  const SK: PatternStage[] = hasSig ? STAGES : ['forming', 'confirmed', 'target'];
  // A retest sits on the Confirmed node of the rail -- it is the break being tested, not a step past it.
  const railStage = a.stage === 'retest' || a.stage === 'atRisk' ? 'confirmed'
    : a.stage === 'signal' && !hasSig ? 'forming' : a.stage;
  const idx = a.stage === 'failed' ? -1 : SK.indexOf(railStage);
  const pending = a.stage === 'forming' || a.stage === 'signal';
  const target = a.target!, invalidation = a.invalidation!;
  const tf = a.timeframe || 'daily', T = cap(tf);
  const pattern = a.pattern ?? s.pattern;

  const rungs = ([
    { k: 'Invalidation', cls: 'k-inv', v: invalidation, p: true },
    hasSig ? { k: 'Signal ' + (dn ? 'below' : 'above'), cls: a.stage === 'forming' ? (dn ? 'k-inv' : 'k-tgt') : 'k-lvl', v: a.signal!, p: a.stage === 'forming' } : null,
    a.confirm != null ? { k: (pending ? 'Confirm ' : 'Confirmed ') + (dn ? 'below' : 'above'), cls: pending ? (dn ? 'k-inv' : 'k-tgt') : 'k-lvl', v: a.confirm, p: pending } : null,
    { k: 'Now', cls: '', v: s.price, now: true },
    { k: a.stage === 'target' ? 'Reached' : 'Target', cls: 'k-tgt', pcls: target < s.price ? 'k-inv' : 'k-tgt', v: target, p: a.stage !== 'target' },
  ].filter(Boolean) as Rung[]).sort((x, y) => y.v - x.v);

  const sideWord = dn ? 'below' : 'above', backWord = dn ? 'above' : 'below';
  const reached = (i: number) => a.stage !== 'failed' && idx >= i;

  return (
    <div className="detail" style={{ '--tone': tone } as React.CSSProperties}>
      <PanelHead s={s} st={st} pattern={pattern} tf={tf} date={a.stageDate} flag={flagFor(tf, a.flag)}
        undone={undoneBy(a, s.price)}
        right={<PricesRules label={`${T} prices & rules`}>
      <div>
        <h3>Prices that matter</h3>
        <Ladder rungs={rungs} price={s.price} priceDate={s.priceDate} />
        <p className="note">Latest close {usd(s.price)} on {day(s.priceDate)}. Target is a projection, not a promise.</p>
      </div>
      <div>
        <h3>Rules</h3>
        <ul className="rules" style={{ color: 'var(--fg)' }}>
          {hasSig ? (
            <>
              <li className={reached(1) ? '' : 'off'}><Icon name={dn ? 'down' : 'up'} color={tone} /><span><b>Signal:</b> {a.signalRule || `a completed ${tf} close ${sideWord} ${usd(a.signal!)}.`}</span></li>
              <li className={reached(2) ? '' : 'off'}><Icon name="check" color={tone} /><span><b>{reached(2) ? 'Confirmed' : 'Confirms'}:</b> {a.confirmRule || (a.confirm != null
                ? `a later completed ${tf} close ${sideWord} ${usd(a.confirm)}, beyond the signal candle's ${dn ? 'low' : 'high'}.`
                : `a later completed ${tf} close beyond that signal candle's ${dn ? 'low' : 'high'}.`)}</span></li>
            </>
          ) : (
            <li className={reached(1) ? '' : 'off'}><Icon name="check" color={tone} /><span><b>{reached(1) ? 'Confirmed' : 'Confirms'}:</b> a completed {tf} close {sideWord} {usd(a.confirm!)}.</span></li>
          )}
          {a.stage === 'target' ? (
            <li><Icon name="target" color={tone} /><span><b>Reached:</b> {usd(target)} was hit. A completed move, not a new entry.</span></li>
          ) : (
            <>
              <li><Icon name="target" color={tone} /><span><b>Target:</b> projected move to {usd(target)}, {pct(s.price, target)} from the latest close.</span></li>
              <li><Icon name="x" color={tone} /><span><b>Fails:</b> {a.failRule || `a completed ${tf} close back inside the broken boundary, ${backWord} ${usd(invalidation)}.`}</span></li>
            </>
          )}
        </ul>
        {a.note && <p className="thesis">{a.note}</p>}
      </div>
        </PricesRules>} />
      <Agreement agree={raw.agree} />
      <AutoNote on={raw.auto} />
      {raw.stage === 'update' && <UpdateBanner note={raw.updateNote} />}
      <div className="stepper" aria-label="Pattern stage" style={{ gridTemplateColumns: `repeat(${SL.length},1fr)` }}>
        {SL.map((l, i) => {
          const c = a.stage === 'failed' ? '' : i < idx ? 'done' : i === idx ? 'now' : '';
          return (
            <div key={l} className={`step ${c}`}><i></i><span>{l}</span>{i === idx && a.stageDate && <em>{day(a.stageDate)}</em>}</div>
          );
        })}
      </div>
      <SetupChart ticker={s.ticker} price={s.price} timeframe={tf} lines={a.lines} {...chartSpec(a)} />
    </div>
  );
};

// ── Panel: a finished setup from the stock's history ──

export const HistPanel: React.FC<{ s: PatternStock; h: PatternHistoryEntry; st: Status }> = ({ s, h, st }) => (
  <div className="detail" style={{ '--tone': h.direction === 'down' ? 'var(--down)' : 'var(--up)' } as React.CSSProperties}>
    <PanelHead s={s} st={st} pattern={h.pattern} tf={h.timeframe} date={h.stageDate}
      extra={`${h.direction === 'down' ? 'Downward' : 'Upward'} break`} />
    <SetupChart ticker={s.ticker} price={s.price} timeframe={h.timeframe} {...chartSpec(h)} />
    <p className="hnums num">{h.confirm != null && h.target != null
      ? <>Confirmed {h.direction === 'down' ? 'below' : 'above'} {usd(h.confirm)} → reached {usd(h.target)}</>
      /* Confirmed, then failed before the measured move: the confirm level is known and
         the target never was, so it does not belong in the "never signalled" line below. */
      : h.confirm != null
      ? <>Confirmed {h.direction === 'down' ? 'below' : 'above'} {usd(h.confirm)} → failed at {usd(h.invalidation)}</>
      /* Failed while forming: there is no confirm and no target to show, only the level
         it died on and the signal it never reached. */
      : <>Never signalled {h.direction === 'down' ? 'below' : 'above'} {h.signal != null ? usd(h.signal) : '—'} → failed at {usd(h.invalidation)}</>}</p>
    {h.note && <p className="thesis">{h.note}</p>}
  </div>
);
