# Parser replay: unescape the Pine string literal and re-implement the token loop from
# scalp-levels.pine, so a mis-parse that would silently drop a ticker's setups is caught here
# rather than on the chart.
import io, re, sys

import os
SRC = os.environ.get('SCALP_PINE', '/home/user/scalp-levels.pine')
s = io.open(SRC, encoding='utf-8').read()

# ---- pull the levelsText literal out of the input.text_area( "..." , "Pasted levels" ...) call
m = re.search(r'levelsText = input\.text_area\("', s)
assert m, 'levelsText not found'
i = m.end()
buf = []
while True:
    c = s[i]
    if c == '\\':
        buf.append(s[i:i+2]); i += 2; continue
    if c == '"':
        break
    buf.append(c); i += 1
lit = ''.join(buf)
text = lit.replace(r'\n', '\n').replace(r'\"', '"').replace('\\\\', '\\')

# ---- lint: an odd number of unescaped quotes on a line means a broken string literal (CE10017)
bad = 0
for n, l in enumerate(io.open(SRC, encoding='utf-8'), 1):
    if len(re.findall(r'(?<!\\)"', l)) % 2:
        print('LINT line %d odd quotes: %s' % (n, l[:90])); bad += 1
# A comment line inside levelsText goes through the setup token loop like anything else, so a
# setup word in prose opens a phantom setup and swallows the next number as its trigger. That bit
# on 30 Nov 2026: "A+'s own 411.80 breakdown" produced a Breakdown setup with a trigger of 1.5,
# taken from "1.5 daily ATR" further along the sentence.
SETUP_EMOJI = '\u274c\U0001f53b\U0001f53c\U0001f504'
for n, l in enumerate(text.split('\n'), 1):
    st = l.strip()
    if not st:
        continue
    is_level = bool(re.match(r'^[~+^]?[A-Z0-9._!]{1,6}(:[A-Z0-9._!]+)?:\s*[0-9]', st))
    is_setup = st[0] in SETUP_EMOJI
    is_bias  = st.startswith('Bias') or st.startswith('(after') or st.startswith('(before')
    if is_level or is_setup or is_bias:
        continue
    low = st.lower()
    for w in ('breakdown', 'breakout', 'rejection', 'bounce'):
        if w in low:
            print('LINT levelsText line %d: prose contains %r, which opens a phantom setup: %s'
                  % (n, w, st[:70]))
            bad += 1
print('lint %s' % ('FAIL' if bad else 'OK'))

# ---- parser, mirroring the Pine
def setup_kind(u):
    for k, v in (('REJECT','Rejection'),('BREAKDOWN','Breakdown'),('BREAKOUT','Breakout'),('BOUNCE','Bounce')):
        if k in u: return v
    return ''
def setup_emoji(t):
    for k, v in (('❌','Rejection'),('\U0001f504','Bounce'),('\U0001f53b','Breakdown'),('\U0001f53c','Breakout')):
        if k in t: return v
    return ''
SKIPWORDS = {"VWAP","ORB","ARB","EMA","RSI","ATH","HOD","LOD","ET","AM","PM"}

def tonum(t):
    # Mirrors parseSide in the Pine: the number is matched out of the token rather than the
    # whole token being converted, so a carriage return left by a CRLF paste cannot drop a
    # level. Pine has no way to write a CR, so it is ignored rather than stripped.
    m = re.search(r'[0-9.]+', t)
    try: return float(m.group(0)) if m else None
    except Exception: return None

class Setup:
    def __init__(s, k): s.kind, s.trig, s.tgts, s.counter = k, None, [], False

def parse(me):
    manBull = manBear = extBull = extBear = []
    manAuto = False
    swgBull = swgBear = []
    stream = ''
    for ln0 in text.replace('\r','').split('\n'):
        lnRaw = ln0.replace(' ','').replace('\t','')
        isGen, isExt = lnRaw.startswith('~'), lnRaw.startswith('+')
        isSwg = lnRaw.startswith('^')
        ln = (lnRaw[1:] if (isGen or isExt or isSwg) else lnRaw).upper()
        if re.match(r'^[A-Z0-9._!]+(:[A-Z0-9._!]+)?:[0-9]', ln):
            parts = ln.split(':'); n = len(parts)
            if n >= 2 and parts[n-2] == me:
                sides = parts[n-1].split('|')
                side = lambda x: [v for v in (tonum(t) for t in x.split(',')) if v is not None]
                if isExt:
                    if len(sides) > 0: extBull = side(sides[0])
                    if len(sides) > 1: extBear = side(sides[1])
                elif isSwg:
                    if len(sides) > 0: swgBull = side(sides[0])
                    if len(sides) > 1: swgBear = side(sides[1])
                else:
                    if len(sides) > 0: manBull = side(sides[0])
                    if len(sides) > 1: manBear = side(sides[1])
                    manAuto = isGen
        else:
            stream += ' |NL| ' + ln0

    setups, cur, mode, part, skip, nlRun, cs = [], '', '', '', '', 0, None
    biasPre = biasPost = ''
    for tok0 in stream.replace('\t',' ').split(' '):
        tok = tok0.replace(',','')
        if tok == '':
            continue
        if tok == '|NL|':
            nlRun += 1
            if mode == 'bias' and part == 'post' and nlRun >= 2: mode = ''
            continue
        nlRun = 0
        skipIn, skip = skip, ''
        isNum = tonum(tok) is not None
        hasWord = re.search(r'[A-Za-z]{3,}', tok) is not None
        emo = setup_emoji(tok)
        word = '' if mode == 'bias' else setup_kind(tok.upper())
        opn = ''
        if re.match(r'^[A-Z]{1,6}$', tok) and tok not in SKIPWORDS:
            cur, mode, part, cs = tok, '', '', None
        elif emo and (emo in ('Rejection','Bounce') or hasWord or cs is None or len(cs.tgts) > 0 or mode != 'setup'):
            opn = emo; skip = emo
        elif emo:
            pass
        elif word and word != skipIn:
            opn = word
        elif word and word == skipIn:
            pass
        elif 'counter-trend' in tok:
            if cs is not None: cs.counter = True
        elif tok == 'Bias':
            mode, cs = 'bias', None
        elif mode == 'bias':
            if '(before' in tok: part = 'pre'
            elif '(after' in tok: part = 'post'
            elif cur == me and not re.match(r'^[0-9]{1,2}:[0-9]{2}\)?$', tok):
                if part == 'pre':  biasPre  = tok if not biasPre  else biasPre  + ' ' + tok
                elif part == 'post': biasPost = tok if not biasPost else biasPost + ' ' + tok
        elif mode == 'setup' and cs is not None and isNum:
            v = tonum(tok)
            if cs.trig is None: cs.trig = v
            else: cs.tgts.append(v)
        if opn:
            mode, cs = 'setup', None
            if cur == me:
                cs = Setup(opn); setups.append(cs)
    return setups, manBull, manBear, manAuto, extBull, extBear, biasPre, biasPost, swgBull, swgBear

TICKERS = ["SPY","TSLA","NVDA","QQQ","MSFT","GOOGL","AAPL","MU","AMD","PLTR","META","AMZN","NFLX","AVGO","GOOG"]
if len(sys.argv) > 1: TICKERS = sys.argv[1:]
print()
for t in TICKERS:
    st, mb, mr, auto, eb, er, bp, bq, sb, sr = parse(t)
    if st:
        cells = '  '.join('%s %s+%d%s' % (s.kind[:4], s.trig, len(s.tgts), '⚠' if s.counter else '') for s in st)
        # A ticker with setups can still carry +extra and ^swing lines, and the Pine draws them
        # beside the setups. This branch used to print neither, so 30 extra SPY levels were
        # invisible here on 8 Dec while the chart drew all of them. Report them.
        more = ''
        if eb or er: more += '  +extra \u25b2%d \u25bc%d' % (len(eb), len(er))
        if sb or sr: more += '  ^swing \u25b2%d \u25bc%d' % (len(sb), len(sr))
        print('%-6s %s%s | bias: %s / %s' % (t, cells, more, bp, bq))
    elif mb or mr or eb or er or sb or sr:
        u = round(mb[2] - mb[1], 4) if len(mb) > 2 else None
        print('%-6s %-9s ▲%d ▼%d  u=%s  +extra ▲%d ▼%d'
              % (t, '~computed' if auto else 'published', len(mb), len(mr), u, len(eb), len(er))
              + ('  ^swing \u25b2%d \u25bc%d' % (len(sb), len(sr)) if sb or sr else ''))
    else:
        print('%-6s -- no levels' % t)
