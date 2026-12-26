#!/usr/bin/env python3
"""
RS rating: how strong a stock is against the rest of the US market, 1-99.

IBD ranks every stock in its database on 12-month price performance, the latest quarter
weighted heaviest. It is a rank against all other stocks, not against the S&P 500, QQQ or the
sector. This does the same over ~5,000 listed US common stocks, and writes the yardstick that
indicators/rs_rating.pine carries, since a Pine script sees one chart and never the market.

    python3 rs_rating.py                # today's rating for every stock in stocks/, next to the stored one
    python3 rs_rating.py NVDA IREN      # just these
    python3 rs_rating.py --check        # score it against the dated IBD numbers in data/ibdRatings.json
    python3 rs_rating.py --apply        # refresh the yardstick inside the Pine file
    python3 rs_rating.py --stocks       # write rsRating and rsTrend into stocks/*.ts

--stocks moves ratings and home-page groups, so read the diff. An IBD rating read off the site beats
an estimate of it: add it to data/ibdRatings.json, and --stocks uses it for FRESH_DAYS.

Two numbers come out of one score:
  beats  the plain rank: the % of US stocks this one is ahead of
  rs     the same rank moved onto IBD's scale. IBD's numbers sit higher than a plain rank does
         through the middle, whichever universe is used (listed, listed + OTC, OTC alone were
         tried). IBD_SHIFT is that gap, one constant fitted to its published ratings.
"""
import bisect, datetime, glob, gzip, json, math, os, re, statistics, sys, time
import urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
UNIVERSE = os.path.join(HERE, 'data', 'rsUniverse.txt')
IBD = os.path.join(HERE, 'data', 'ibdRatings.json')
PINE = os.path.join(HERE, 'indicators', 'rs_rating.pine')
BEGIN, END = '// <yardstick>', '// </yardstick>'

LEG = 63                              # a quarter, in sessions
# Newest quarter first. Fitted: monthly returns regressed on 94 dated IBD ratings put ~0.2 on each
# of the last three months, ~0.08 on the next five and about nothing before. The common
# 40/20/20/20 clone misses those ratings by more.
WEIGHTS = (0.55, 0.25, 0.15, 0.05)
IBD_SHIFT = 0.74                      # on the logit scale; `--check` refits and prints it
ANCHORS = ('SPY', 'IWM')              # averaged: tracks the median stock better than SPY alone
FRESH_DAYS = 14                       # how long a real IBD rating outranks the estimate
TREND_MOVE = 5                        # points over a month that make rsTrend rising or falling
QS = [.01, .025] + [i / 20 for i in range(1, 20)] + [.975, .99]


def covered():
    """Tickers with a file in stocks/ (index.ts and defineStock.ts are not stocks)."""
    names = (os.path.basename(f)[:-3] for f in glob.glob(os.path.join(HERE, 'stocks', '*.ts')))
    return sorted(n for n in names if n not in ('index', 'defineStock'))


def fetch(symbols, rng='5y'):
    """{symbol: {date: close}} from Yahoo's spark endpoint, 20 symbols a request."""
    def get(chunk):
        url = 'https://query1.finance.yahoo.com/v7/finance/spark?' + urllib.parse.urlencode(
            {'symbols': ','.join(chunk), 'range': rng, 'interval': '1d'})
        for attempt in range(4):
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Accept-Encoding': 'gzip'})
                body = urllib.request.urlopen(req, timeout=60).read()
                body = gzip.decompress(body) if body[:2] == b'\x1f\x8b' else body
                out = {}
                for row in json.loads(body)['spark']['result'] or []:
                    r = row['response'][0]
                    closes = r['indicators']['quote'][0].get('close') or []
                    # A daily bar is stamped 9:30 ET, so UTC's date is the session's date.
                    out[row['symbol']] = {time.strftime('%Y-%m-%d', time.gmtime(t)): c
                                          for t, c in zip(r.get('timestamp', []), closes) if c}
                return out
            except Exception as e:           # noqa: BLE001 - network, retried then reported
                err = e
                time.sleep(2 * (attempt + 1))
        print(f'  ! {chunk[0]}..{chunk[-1]}: {err}', file=sys.stderr)
        return {}
    chunks = [symbols[i:i + 20] for i in range(0, len(symbols), 20)]
    data = {}
    with ThreadPoolExecutor(3) as ex:
        for part in ex.map(get, chunks):
            data.update(part)
    return data


def align(closes, days):
    """Closes on `days` as logs. A gap of up to 5 sessions carries the last close."""
    out, last, gap = [], None, 0
    for d in days:
        c = closes.get(d)
        if c:
            last, gap = math.log(c), 0
        else:
            gap += 1
        out.append(last if gap <= 5 else None)
    return out


def score(lp, i, partial=False):
    """Weighted sum of four quarterly log returns ending at bar i, or None.
    `partial` lets a stock with under a year of history through, a missing quarter counting as flat."""
    pts = [lp[i - LEG * n] if i - LEG * n >= 0 else None for n in range(5)]
    if pts[0] is None or pts[1] is None or (not partial and None in pts):
        return None
    return sum(w * (pts[n] - pts[n + 1]) for n, w in enumerate(WEIGHTS) if pts[n + 1] is not None)


def quantile(xs, q):
    p = q * (len(xs) - 1)
    lo = int(p)
    return xs[lo] + (xs[min(lo + 1, len(xs) - 1)] - xs[lo]) * (p - lo)


def interp(x, xs, ys):
    if x <= xs[0]:
        return ys[0]
    if x >= xs[-1]:
        return ys[-1]
    j = bisect.bisect_right(xs, x)
    return ys[j - 1] + (ys[j] - ys[j - 1]) * (x - xs[j - 1]) / (xs[j] - xs[j - 1])


def to_rating(p):
    return max(1, min(99, math.ceil(99 * p)))


def ibd_scale(p, shift=IBD_SHIFT):
    p = min(max(p, .001), .999)
    return 1 / (1 + math.exp(-(math.log(p / (1 - p)) + shift)))


class Market:
    def __init__(self, extra=()):
        self.universe = open(UNIVERSE).read().split()
        # The anchors first: with Yahoo down this stops in seconds, not after retrying every chunk.
        raw = fetch(list(ANCHORS))
        for a in ANCHORS:
            if a not in raw:
                sys.exit(f'No candles for {a}: nothing to measure against.')
        raw.update(fetch(sorted((set(self.universe) | set(extra)) - set(ANCHORS))))
        self.days = sorted(raw['SPY'])
        self.lp = {s: align(c, self.days) for s, c in raw.items()}
        got = sum(s in raw for s in self.universe)
        print(f'{got}/{len(self.universe)} stocks, {self.days[0]} to {self.days[-1]}')
        if got < 0.8 * len(self.universe):
            sys.exit('Too few came back to call this the market; nothing written.')
        self._ranked = {}

    def anchor(self, i):
        return sum(score(self.lp[a], i) for a in ANCHORS) / len(ANCHORS)

    def ranked(self, i):
        if i not in self._ranked:
            xs = (score(self.lp[s], i) for s in self.universe if s in self.lp)
            self._ranked[i] = sorted(x for x in xs if x is not None)
        return self._ranked[i]

    def beats(self, sym, i):
        """Exact share of the universe behind `sym` at bar i."""
        s = score(self.lp[sym], i, partial=True) if sym in self.lp else None
        xs = self.ranked(i)
        return None if s is None else bisect.bisect_left(xs, s) / len(xs)

    def bar(self, date):
        return bisect.bisect_right(self.days, date) - 1

    def yardstick(self):
        """Month-end centre and width of the market, plus the shape of the field: the median
        month's for history, and the latest month's for now, which is where it is read."""
        ends = [i for i in range(LEG * 4, len(self.days))
                if i == len(self.days) - 1 or self.days[i][:7] != self.days[i + 1][:7]]
        rows, shapes = [], []
        for i in ends:
            q = [quantile(self.ranked(i), p) for p in QS]
            mid, width = q[QS.index(.5)], q[QS.index(.8)] - q[QS.index(.2)]
            rows.append((self.days[i], mid - self.anchor(i), width))
            shapes.append([(v - mid) / width for v in q])
        return rows, [statistics.median(c) for c in zip(*shapes)], shapes[-1]


def pine_block(rows, past, now):
    def lit(name, kind, vals):
        return f'var array<{kind}> {name} = array.from({", ".join(vals)})'
    return '\n'.join([
        BEGIN + ' written by rs_rating.py --apply; do not edit by hand',
        f'const string YARD_DATE = "{rows[-1][0]}"',
        f'const float IBD_SHIFT = {IBD_SHIFT}',
        lit('yardDay', 'int', [d.replace('-', '') for d, _, _ in rows]),
        lit('yardMid', 'float', [f'{m:.4f}' for _, m, _ in rows]),
        lit('yardWidth', 'float', [f'{w:.4f}' for _, _, w in rows]),
        lit('shapePast', 'float', [f'{x:.3f}' for x in past]),
        lit('shapeNow', 'float', [f'{x:.3f}' for x in now]),
        lit('shapeP', 'float', [f'{p:g}' if p != int(p) else f'{p:.1f}' for p in QS]),
        END])


def labels():
    """IBD's own ratings, read off its site by hand, each with the day it was read."""
    return [(r['ticker'], r['rs'], r['date']) for r in json.load(open(IBD))]


def check(mkt):
    pairs = [(t, rs, mkt.beats(t, mkt.bar(d))) for t, rs, d in labels()]
    pairs = [p for p in pairs if p[2] is not None]
    logit = lambda p: math.log(p / (1 - p))
    fit = statistics.median(logit(min(rs, 99) / 100) - logit(min(max(p, .001), .999)) for _, rs, p in pairs)
    print(f'\n{len(pairs)} IBD ratings, each scored on its own date')
    for name, f in (('plain rank', lambda p: p), ('IBD scale ', ibd_scale)):
        e = sorted(abs(to_rating(f(p)) - rs) for _, rs, p in pairs)
        print(f'  {name}: median miss {statistics.median(e):.0f}, mean {statistics.mean(e):.1f}, '
              f'within 5 on {sum(x <= 5 for x in e)}, within 10 on {sum(x <= 10 for x in e)}')
    print(f'  IBD_SHIFT refits to {fit:.2f} (stored {IBD_SHIFT})')


def show(mkt, only):
    last = len(mkt.days) - 1
    rows = []
    for t in only or covered():
        p, was = mkt.beats(t, last), mkt.beats(t, last - 21)
        f = os.path.join(HERE, 'stocks', t + '.ts')
        m = re.search(r'rsRating: (\d+)', open(f).read()) if os.path.exists(f) else None
        if p is None:
            print(f'  {t}: no candles, or under a quarter of history')
            continue
        rows.append((t, to_rating(ibd_scale(p)), to_rating(p),
                     to_rating(ibd_scale(was)) if was is not None else None, int(m[1]) if m else None))
    print(f'\n{"":6}{"rs":>5}{"beats":>7}{"1mo ago":>9}{"stored":>8}{"gap":>6}')
    for t, rs, b, was, st in sorted(rows, key=lambda r: -r[1]):
        print(f'{t:6}{rs:5}{b:6}%{was if was is not None else "-":>9}{st if st is not None else "-":>8}'
              f'{rs - st if st is not None else 0:+6}')


def write_stocks(mkt, only):
    """rsRating and rsTrend in stocks/*.ts, from the last close."""
    last, day = len(mkt.days) - 1, mkt.days[-1]
    since = (datetime.date.fromisoformat(day) - datetime.timedelta(days=FRESH_DAYS)).isoformat()
    ibd = {}
    for t, rs, d in sorted(labels(), key=lambda r: r[2]):
        ibd[t] = (rs, d)
    wrote, kept, skipped = 0, [], []
    for t in only or covered():
        path = os.path.join(HERE, 'stocks', t + '.ts')
        p, was = mkt.beats(t, last), mkt.beats(t, last - 21)
        if t in ibd and ibd[t][1] >= since:
            kept.append(f'{t} {ibd[t][0]}')          # the file already says what IBD said
            if re.search(rf'^\s*rsRating: {ibd[t][0]},', open(path).read(), re.M):
                continue
            rs, trend, note = ibd[t][0], None, f'IBD, {ibd[t][1]}'
        elif p is None:
            skipped.append(t)
            continue
        else:
            rs = to_rating(ibd_scale(p))
            move = rs - to_rating(ibd_scale(was)) if was is not None else 0
            trend = 'rising' if move >= TREND_MOVE else 'falling' if move <= -TREND_MOVE else 'flat'
            note = f'estimated by rs_rating.py, {day}' + (f' (IBD {ibd[t][0]} on {ibd[t][1]})' if t in ibd else '')
        lines, out, field = open(path).read().split('\n'), [], False
        for line in lines:
            # A comment aligned under a value carries on that value's note, and goes with it.
            if field and re.match(r'\s{10,}//', line):
                continue
            field = False
            if re.match(r'  rsRating:', line):
                line, field = f'  rsRating: {rs},  // {note}', True
            elif trend and re.match(r'  rsTrend:', line):
                line, field = f"  rsTrend: '{trend}',", True
            out.append(line)
        if out != lines:
            open(path, 'w').write('\n'.join(out))
            wrote += 1
    print(f'Wrote {wrote} stock files from the {day} close.')
    if kept:
        print(f"Kept IBD's own rating, under {FRESH_DAYS} days old: {', '.join(kept)}")
    if skipped:
        print(f"Left alone, no rating possible: {', '.join(skipped)}")


def main():
    args = sys.argv[1:]
    only = [a.upper() for a in args if not a.startswith('--')]
    unknown = [a for a in args if a.startswith('--') and a not in ('--check', '--apply', '--stocks')]
    if unknown:
        sys.exit(f'Unknown option {unknown[0]}\n{__doc__}')
    mkt = Market(extra=only + covered())
    if '--check' in args:
        check(mkt)
    elif '--apply' in args:
        src = open(PINE).read()
        a, b = src.index(BEGIN), src.index(END) + len(END)
        rows, past, now = mkt.yardstick()
        open(PINE, 'w').write(src[:a] + pine_block(rows, past, now) + src[b:])
        print(f'Wrote {len(rows)} months to {os.path.relpath(PINE, HERE)}. Paste it into the Pine Editor again.')
    elif '--stocks' in args:
        write_stocks(mkt, only)
    else:
        show(mkt, only)


if __name__ == '__main__':
    main()
