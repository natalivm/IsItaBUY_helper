// The pieces of the ledger that the landing page also renders: a setup's status and the
// pill that shows it. The formatters that used to sit here are in format.ts.
//
// They lived in PatternWatchlist.tsx, and importing them from Landing made the ledger a
// static dependency of the landing page — so `data/patternWatchlist.ts` and the whole
// 52 KB component shipped in the first chunk however hard App tried to lazy-load the
// route ("dynamically imported ... but also statically imported", said rollup, and gave
// up on the split). Five helpers in their own module is what the split costs.
import React from 'react';
import type { PatternStage } from '../data/patternWatchlist';
import { isUndone, FacetSetup } from '../setupFacets';
import './tokens.css';
import './PatternWatchlist.css';


export type IconName = 'down' | 'up' | 'check' | 'x' | 'target' | 'clock' | 'dash' | 'refresh' | 'alert';

export const Icon: React.FC<{ name: IconName; color?: string }> = ({ name, color }) => {
  const style = color ? { color } : undefined;
  const knock = { stroke: 'var(--surface)' };
  switch (name) {
    case 'down':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="M8 4.5v6.5M5.2 8.3 8 11l2.8-2.7" style={knock} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case 'up':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="M8 11.5V5M5.2 7.7 8 5l2.8 2.7" style={knock} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case 'check':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="m4.8 8.2 2.2 2.2 4.2-4.4" style={knock} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case 'x':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="m5.5 5.5 5 5m0-5-5 5" style={knock} strokeWidth="1.7" strokeLinecap="round" /></svg>;
    case 'target':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.6" /><circle cx="8" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.6" /><circle cx="8" cy="8" r="1.2" fill="currentColor" /></svg>;
    case 'clock':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.6" /><path d="M8 4.8V8l2.2 1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
    case 'alert':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="M8 4.4v4.3" style={knock} strokeWidth="1.8" strokeLinecap="round" /><circle cx="8" cy="11.3" r="1" style={{ fill: 'var(--surface)' }} /></svg>;
    case 'refresh':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="M10.9 6.2A3.3 3.3 0 0 0 5 6.6M5.1 9.8a3.3 3.3 0 0 0 5.9-.4M10.9 4.2v2h-2M5.1 11.8v-2h2" style={knock} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case 'dash':
      return <svg viewBox="0 0 16 16" fill="none" style={style}><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.6" /><path d="M5.5 8h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>;
  }
};

// One word per stage, everywhere: the row pill (`short`), the setup cards and landing pills
// (`mid`, the word with its direction) and the panel heading (`label`, the word in a
// sentence). It used to be "Waiting" on a row, "Forming" on the stage rail and "Pending" in
// the filter for the same stage. Help > Guide carries the glossary.
export type Group = 'confirmed' | 'atrisk' | 'forming' | 'signal' | 'undone' | 'update' | 'target' | 'failed' | 'none';
export interface Status { label: string; mid: string; short: string; cls: string; icon: IconName; group: Group }

/** A setup's status. Pass `price` to let a confirmed break that has come apart read as
 *  "Undone" rather than "Confirmed" (setupFacets.isUndone). */
export function status(s: FacetSetup & { stage: PatternStage } | null, price?: number): Status {
  if (!s) return { label: 'No pattern data yet', mid: 'No data', short: 'No data', cls: 'st-fail', icon: 'dash', group: 'none' };
  const dn = s.direction === 'down', side = dn ? 'Down' : 'Up';
  const tone = dn ? 'st-down' : 'st-up', arrow: IconName = dn ? 'down' : 'up';
  // Only a confirmed break or a retest can read as undone: an at-risk setup has closed past
  // its line, which is worse, and keeps its own name.
  if (price != null && (s.stage === 'confirmed' || s.stage === 'retest') && isUndone(s, price)) {
    return { label: `${side} break undone`, mid: `${side} undone`, short: 'Undone', cls: 'st-fail', icon: 'alert', group: 'undone' };
  }
  switch (s.stage) {
    case 'forming':   return { label: s.direction === 'both' ? 'Forming — could break either way' : 'Forming — no break yet', mid: 'Forming', short: 'Forming', cls: 'st-wait', icon: 'clock', group: 'forming' };
    case 'signal':    return { label: `${side} signal — awaiting confirmation`, mid: `${side} signal`, short: 'Signal', cls: 'st-wait', icon: arrow, group: 'signal' };
    case 'confirmed': return { label: `${side} break confirmed`, mid: `${side} confirmed`, short: 'Confirmed', cls: tone, icon: 'check', group: 'confirmed' };
    // A confirmed break back on its boundary: still confirmed, grouped and coloured as such.
    case 'retest':    return { label: `${side} break — retest`, mid: `${side} retest`, short: 'Retest', cls: tone, icon: 'check', group: 'confirmed' };
    // The first leg of the failure test has fired: its own timeframe closed back past
    // invalidation and only the follow-through close is outstanding. Amber, not red --
    // the break has not failed, and the levels and the target are unchanged.
    case 'atRisk':    return { label: `${side} break at risk`, mid: `${side} at risk`, short: 'At risk', cls: 'st-risk', icon: 'alert', group: 'atrisk' };
    case 'target':    return { label: 'Target hit', mid: 'Target hit', short: 'Target hit', cls: tone, icon: 'target', group: 'target' };
    case 'failed':    return { label: 'Failed', mid: 'Failed', short: 'Failed', cls: 'st-fail', icon: 'x', group: 'failed' };
    case 'update':    return { label: 'Needs update', mid: 'Needs update', short: 'Needs update', cls: 'st-upd', icon: 'refresh', group: 'update' };
  }
}

// `text` overrides the sentence-long label for narrow layouts (the landing
// page's weekday columns pass st.mid).
export const Pill: React.FC<{ st: Status; text?: string }> = ({ st, text }) => (
  <span className={`pill ${st.cls}`}><Icon name={st.icon} />{text ?? st.label}</span>
);
