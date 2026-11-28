// Is a setup's own candle still open? Read in New York time, the clock the closes run on.
import { cap } from '../../format';

// "Daily / Weekly / Monthly close pending" is shown only while that candle is still open
// (New York time): a setup on that timeframe is provisional until the close validates it.
function nyNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hour12: false, weekday: 'short',
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, mins: (+p.hour % 24) * 60 + +p.minute, wd: p.weekday };
}
export function closePending(tf: string): boolean {
  const n = nyNow();
  const weekend = n.wd === 'Sat' || n.wd === 'Sun';
  const afterClose = n.mins >= 16 * 60;
  if (tf === 'weekly') return !weekend && !(n.wd === 'Fri' && afterClose);
  if (tf === 'monthly') {
    const lastDay = new Date(Date.UTC(n.y, n.m, 0));
    while ([0, 6].includes(lastDay.getUTCDay())) lastDay.setUTCDate(lastDay.getUTCDate() - 1);
    return !(n.d > lastDay.getUTCDate() || (n.d === lastDay.getUTCDate() && afterClose));
  }
  return !weekend && n.mins >= 9 * 60 + 30 && !afterClose;
}
export function flagFor(timeframe: string | undefined, stored?: string) {
  const tf = timeframe || 'daily';
  if (stored && !/close pending/i.test(stored)) return stored;
  if (tf === 'daily' && !stored) return undefined;
  return closePending(tf) ? `${cap(tf)} close pending` : undefined;
}
