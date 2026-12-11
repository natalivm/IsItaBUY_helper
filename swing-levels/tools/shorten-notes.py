#!/usr/bin/env python3
"""Shorten the plan's notes with symbols, the way every ticker's notes were written on 8 Dec 2026.

    python3 tools/shorten-notes.py           dry run: print each line it would change
    python3 tools/shorten-notes.py --apply   write the shortened notes into pine/swing-levels.pine

Only the words around the prices change. A close above or below a level is ▲ / ▼, trading above or
below it is > / <, up to and down to are ↑ / ↓, the stop is ✕, ranges take an en dash and drop the
band, zone or area after them, and about, cents, percent, times, weeks, months and weekly read ~,
¢, %, ×, wk, mo and wkly. README.md has the full key.

Prices, level markers, call syntax and the TSLA star panel's printed labels are never touched,
and the script proves it before writing: every line must keep the same leading price, marker or
call, and the same decimal prices in the same numbers. If one does not, nothing is written.
Running it on notes already shortened changes nothing, which is what the replay checks.
"""
import re, sys, pathlib

N = r'\d+(?:\.\d+)?'
W = {'one': '1', 'two': '2', 'three': '3', 'four': '4', 'five': '5', 'six': '6', 'seven': '7',
     'eight': '8', 'nine': '9', 'ten': '10', 'twelve': '12'}
NW = '(?:' + '|'.join(W) + ')'
MONTHS = [('January', 'Jan'), ('February', 'Feb'), ('March', 'Mar'), ('April', 'Apr'), ('June', 'Jun'),
          ('July', 'Jul'), ('August', 'Aug'), ('September', 'Sep'), ('October', 'Oct'),
          ('November', 'Nov'), ('December', 'Dec')]
UNIT = {'weeks': 'wk', 'week': 'wk', 'months': 'mo', 'month': 'mo', 'days': 'd', 'day': 'd',
        'sessions': 'sessions', 'years': 'yr', 'year': 'yr'}
# Comment continuation lines may not start with a digit, < or >; the arrows and the cross are kept
# off the start of one too, to be safe.
NO_LEAD = '<>▲▼↑↓✕'


def num(w):
    return W.get(w.lower(), w)


def prose(t):
    """The words of one note, shortened. Never sees a leading price, marker or call."""
    # Events first, while the words around them are still words: a close through a level is the
    # chart's own ▲ / ▼, but only when a price or "the" follows, so a close named without one stays
    # in words ("the close below three weeks ago" must not read as a close below 3).
    def tfw(m):
        w = m.group(1)
        lead = {'daily': 'daily ', 'weekly': 'wkly ', 'monthly': 'mthly '}[w.lower()] if w else ''
        return lead.capitalize() if lead and m.group(0)[0].isupper() else lead
    nxt = r'(?= (?:\d|the |its |this |that ))'
    for word, sym in (('above', '▲'), ('(?:below|under)', '▼')):
        t = re.sub(r'\b(?:[Aa] )?(?:([Dd]aily|[Ww]eekly|[Mm]onthly) )?'
                   r'(?:[Cc]lose|[Cc]loses|[Cc]losing|[Ss]ettlement) (?:back )?%s\b%s' % (word, nxt),
                   lambda m, sym=sym: tfw(m) + sym, t)
    # States against a price
    t = re.sub(r'\b[Aa]bove (?=\d)', '> ', t)
    t = re.sub(r'\b(?:[Bb]elow|[Uu]nder) (?=\d)', '< ', t)
    # Spans of time, and number words, never straight after a comparison
    guard = r'(?<!above )(?<!below )(?<!under )(?<!▲ )(?<!▼ )(?<!> )(?<!< )'
    t = re.sub(guard + r'\b(%s|\d+)\s+(?:to|or)\s+(%s|\d+)\s+(weeks|months|days|years|week|month|day|year)\b'
               % (NW, NW),
               lambda m: f"{num(m.group(1))}–{num(m.group(2))} {UNIT[m.group(3).lower()]}", t, flags=re.I)
    # A bare range of number words ("a two to three, three to five week trade") reads as one too.
    t = re.sub(guard + r'\b(%s) to (%s)\b' % (NW, NW),
               lambda m: f"{num(m.group(1))}–{num(m.group(2))}", t, flags=re.I)
    t = re.sub(guard + r'\b(%s|\d+)\s+(weeks|months|days|years|sessions|week|month|day|year)\b' % NW,
               lambda m: f"{num(m.group(1))} {UNIT[m.group(2).lower()]}", t, flags=re.I)
    t = re.sub(r'\ba couple of (weeks|months|days)\b', lambda m: f"~2 {UNIT[m.group(1)]}", t)
    t = re.sub(r'\ba (week|month) or two\b', lambda m: f"1–2 {UNIT[m.group(1)]}", t)
    # Spans of price
    t = re.sub(r'\bfrom (%s) to (%s)\b' % (N, N), r'\1→\2', t)
    t = re.sub(r'\bbetween (%s) and (%s)\b' % (N, N), r'\1–\2', t)
    t = re.sub(r'(?<![\d.])(%s) to (%s)\b' % (N, N), r'\1–\2', t)
    # Money and multiples
    t = re.sub(r'\b(%s|\d+) cents?\b' % NW, lambda m: num(m.group(1)) + '¢', t)
    t = re.sub(r'\ba cent\b', '1¢', t)
    t = re.sub(r'(\d) percent\b', r'\1%', t)
    t = re.sub(r'\b(%s) percent\b' % NW, lambda m: num(m.group(1)) + '%', t)
    t = re.sub(r'(\d(?:\.\d+)?) times\b', r'\1×', t)
    # Words
    for a, b in [(r'\ball-time high\b', 'ATH'), (r'\bhigher high, higher low\b', 'HH/HL'),
                 (r'\bapproximately\b', '~'), (r'\babout\b', '~'), (r'\baround\b', '~'),
                 (r'\baverage\b', 'avg'), (r'\bweekly\b', 'wkly'), (r'\bWeekly\b', 'Wkly'),
                 (r'\bmonthly\b', 'mthly'), (r'\bMonthly\b', 'Mthly'),
                 (r'\bleads to\b', '→'), (r'\bpoints to\b', '→'), (r'\bheads for\b', '→'),
                 (r'\bopens\b(?= \d)', '→'), (r'\bwithout\b', 'w/o'), (r'\bwith\b', 'w/'),
                 (r'\bMonday\b', 'Mon'), (r'\bTuesday\b', 'Tue'), (r'\bWednesday\b', 'Wed'),
                 (r'\bThursday\b', 'Thu'), (r'\bFriday\b', 'Fri'),
                 (r' and ', ' & ')]:
        t = re.sub(a, b, t)
    t = re.sub(r'~ (?=\d)', '~', t)
    # Direction to a level: an arrow, and "the" goes before a price
    t = re.sub(r'\b(?:round )?up to (?:the (?=\d))?(?=\d|the )', '↑ ', t)
    t = re.sub(r'\bdown to (?:the (?=\d))?(?=\d|the )', '↓ ', t)
    # A price range is already a band, so the noun after it goes (not in an aside after a comma)
    t = re.sub(r'(?<![\d.])(?<!, )(?<!, the )\b(?:[Tt]he )?(%s–%s) (?:band|zone|area)\b' % (N, N), r'\1', t)
    # The stop is a cross; "the next stop" is a destination, not a stop
    t = re.sub(r'(?<!next )\b(?:[Tt]he |[Aa] )?[Ss]top\b', '✕', t)
    for a, b in MONTHS:
        t = re.sub(r'\b%s\b' % a, b, t)
    return t


CALL = re.compile(r'^([<>]\s*%s\s*=>\s*\S+(?:\s+@\S+)?)(\s+)(.*)$' % N)
LEVEL = re.compile(r'^(%s\s+)(\*+|-)(\s+)(.*)$' % N)


def line(ln, inside):
    """One line of the plan. inside: the line continues a comment opened on an earlier line."""
    if inside or ln.startswith('('):
        new = prose(ln)
        head = new.lstrip()[:1]
        if not ln.startswith('(') and (head.isdigit() or head in NO_LEAD):
            return ln
        return new
    if ln.startswith('bias '):
        return 'bias ' + prose(ln[5:])
    m = CALL.match(ln)
    if m:
        return m.group(1) + m.group(2) + prose(m.group(3))
    m = LEVEL.match(ln)
    if m:
        if '*' in m.group(2):          # the TSLA star panel, printed labels: as printed
            return ln
        return m.group(1) + m.group(2) + m.group(3) + prose(m.group(4))
    return ln                          # TICKER: and anything else


def shorten(txt):
    out, inside = [], False
    for ln in txt.split('\n'):
        out.append(line(ln, inside))
        if ln.startswith('('):
            inside = True
        if inside and ln.rstrip().endswith(')'):
            inside = False
    return '\n'.join(out)


LEAD = re.compile(r'^([<>]\s*%s\s*=>\s*\S+(?:\s+@\S+)?|%s\s+(?:\*+|-)|[A-Z]+:|bias )' % (N, N))


def faults(old, new):
    """Every way the shortened text could have touched something it must not."""
    a, b = old.split('\n'), new.split('\n')
    if len(a) != len(b):
        return ["line count changed: %d -> %d" % (len(a), len(b))]
    out = []
    for i, (x, y) in enumerate(zip(a, b), 1):
        lx, ly = LEAD.match(x), LEAD.match(y)
        if (lx and lx.group(0)) != (ly and ly.group(0)):
            out.append("line %d: the leading price, marker or call changed" % i)
        if sorted(re.findall(r'\d+\.\d+', x)) != sorted(re.findall(r'\d+\.\d+', y)):
            out.append("line %d: a decimal price changed" % i)
        if LEVEL.match(x) and '*' in LEVEL.match(x).group(2) and x != y:
            out.append("line %d: a star-panel label changed" % i)
        if '"' in y or '\\' in y:
            out.append("line %d: a quote or backslash, which the Pine string cannot hold" % i)
    return out


PINE = pathlib.Path(__file__).resolve().parent.parent / 'pine' / 'swing-levels.pine'
# The two paste boxes. "planText" cannot match "planText2", the 2 standing where \s*= is wanted.
BOXES = ('planText', 'planText2')


def plan_re(name):
    return re.compile(r'(%s\s*=\s*input\.text_area\(")((?:[^"\\]|\\.)*)(")' % name)


PLAN = plan_re('planText')


def read_plan(src, name='planText'):
    m = plan_re(name).search(src)
    assert m, "could not find the %s default" % name
    # Non-ASCII notes are escaped first so unicode_escape reads them as characters.
    return m, m.group(2).encode('latin-1', 'backslashreplace').decode('unicode_escape')


def main(argv):
    apply = '--apply' in argv
    src = PINE.read_text(encoding='utf-8')
    edits, total = [], 0
    for name in BOXES:
        m, old = read_plan(src, name)
        new = shorten(old)
        bad = faults(old, new)
        for f in bad:
            print("REFUSED  %s %s" % (name, f))
        if bad:
            print("nothing written")
            return 1
        changed = [(i, x, y) for i, (x, y) in enumerate(zip(old.split('\n'), new.split('\n')), 1) if x != y]
        print("%s:" % name)
        for i, x, y in changed:
            print("%4d  %s\n   →  %s" % (i, x, y))
        print("%d of %d lines shorter, %d -> %d characters\n" %
              (len(changed), old.count('\n') + 1, len(old), len(new)))
        if changed:
            edits.append((m.start(2), m.end(2), new.replace('\n', '\\n')))
        total += len(changed)
    if apply and total:
        out = src
        for a, b, txt in sorted(edits, reverse=True):   # from the end, so earlier offsets hold
            out = out[:a] + txt + out[b:]
        PINE.write_text(out, encoding='utf-8')
        print("written to %s; run the replay, check-pine and preflight next" % PINE.name)
    elif total:
        print("dry run: --apply to write")
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
