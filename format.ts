// Number and date formatting for every page. One money format: the stock pages printed
// "$1392.38" (services/stockMetrics `usd`) while the ledger printed "$1,392.38"
// (setupStatus `fmt`), for the same price, a click apart.

/** "$1,392.38" */
export const usd = (n: number) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** A value in $M: "$1.25B" from 1250, "-$340M" from -340. */
export const usdMillions = (v: number) => {
  const abs = Math.abs(v);
  const sign = v < 0 ? '-' : '';
  return abs >= 1000 ? `${sign}$${(abs / 1000).toFixed(2)}B` : `${sign}$${abs.toFixed(0)}M`;
};

/** A fraction as a percentage: 0.123 → "12.3%". */
export const pctFmt = (n: number) => (n * 100).toFixed(1) + '%';

/** Percentage change from `from` to `to`, as a number. */
export const pct0 = (from: number, to: number) => (to - from) / from * 100;

/** Percentage change from `from` to `to`, signed: "+13.7%" / "-7.1%". */
export const pct = (from: number, to: number) => {
  const p = pct0(from, to);
  return (p > 0 ? '+' : '') + p.toFixed(1) + '%';
};

export const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

/** 'YYYY-MM-DD' → "Nov 27, 2026". Noon keeps the date the same in every time zone. */
export const day = (s: string) =>
  new Date(s + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/** Monday..Friday of the week starting `monday`, as 'YYYY-MM-DD'.
 *
 *  All in UTC. The first version took local noon and called toISOString(), which is a
 *  different calendar day anywhere more than 12 hours ahead of UTC (New Zealand in
 *  summer): every column moved back a day and the reports landed under the wrong date. */
export function weekDays(monday: string): string[] {
  const t0 = Date.parse(monday + 'T00:00:00Z');
  return [0, 1, 2, 3, 4].map(i => new Date(t0 + i * 86_400_000).toISOString().slice(0, 10));
}
