# Ladders anchored on the 09:15 ET pre-market price. Use this on a trading morning, when the
# overnight gap is already known; tools/gen_close_yf.py is the same ladder anchored on the last
# completed close, for when no pre-market print exists yet.
#
# It is gen_close_yf.py with one difference, the anchor. Same frozen constants, same Yahoo
# daily bars for ATR, same zero offset: the ladder centre IS the anchor.
#
# It used to calibrate itself on every run, from a hardcoded block of four real ladders, and on
# 7 Dec 2026 that silently produced ladders sitting entirely above price - MU's lowest trigger
# 711.21 against a 685.00 pre-market, 26 points clear, and AMD and GOOGL the same way. The
# block held ladders from late November while pm915() fetched TODAY's prices, so it measured
# a three-week-old centre against a current price and read the difference as an anchor offset:
# +3.12 u, where the settled value is 0, with the trigger gap collapsing to 1.46 u against
# 2.33. Nothing failed; the numbers just came out plausible and wrong, which is why the
# calibration is gone rather than refreshed. `Calibration` in the indicator reads u and the
# multiples off a pasted ladder when they need measuring again, on real levels rather than
# on a copy that goes stale in a file.
import json, re, sys, time, urllib.request
from datetime import datetime, timezone, timedelta
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
UNIT,GAP,T1U,T1D,T3U,T3D = 0.1569, 2.33, 1.14, 1.51, 3.95, 5.69

def check_constants():
    """u/ATR is written down three times: here, in the other generator, and as `autoUnit` in
    pine/scalp-levels.pine. They have to agree. Until 9 Dec 2026 they did not - the Pine read
    0.165 and both generators 0.1569 - and two sessions generating ladders for the same tickers
    published numbers 5% apart in u, with whichever published the artifact last deciding what
    the chart showed. Fail loudly rather than quietly emit a second opinion."""
    here=__file__.rsplit('/',1)[0]
    try: src=open(here+'/gen_close_yf.py',encoding='utf-8').read()
    except OSError: src=''
    m=re.search(r'UNIT,GAP,T1U,T1D,T3U,T3D\s*=\s*([-\d.,\s]+)',src)
    if m:
        theirs=tuple(float(x) for x in m.group(1).split(','))
        if theirs!=(UNIT,GAP,T1U,T1D,T3U,T3D):
            raise SystemExit("constants differ from gen_close_yf.py: %s here, %s there. "
                             "Change both or neither."%((UNIT,GAP,T1U,T1D,T3U,T3D),theirs))
    try: pine=open(here+'/../pine/scalp-levels.pine',encoding='utf-8').read()
    except OSError: return
    m=re.search(r'autoUnit\s*=\s*input\.float\(\s*([\d.]+)',pine)
    if m and abs(float(m.group(1))-UNIT)>1e-9:
        raise SystemExit("u/ATR differs from the indicator: autoUnit %s in pine/scalp-levels.pine, "
                         "UNIT %s here - %.1f%% apart in u, so the two draw different ladders for "
                         "the same ticker. Change both or neither."
                         %(m.group(1),UNIT,100*abs(float(m.group(1))/UNIT-1)))

def get(url,tries=5):
    for i in range(tries):
        try:
            return json.loads(urllib.request.urlopen(
                urllib.request.Request(url,headers=H),timeout=30).read().decode())
        except Exception:
            if i==tries-1: raise
            time.sleep(2*(i+1))          # Yahoo 429s under a burst of symbols

def daily(sym):
    r=get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=3mo&interval=1d"%sym)
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]
    today=datetime.now(ET).date(); out=[]
    for ts,o,h,l,c in zip(res["timestamp"],q["open"],q["high"],q["low"],q["close"]):
        if None in (o,h,l,c): continue
        d=datetime.fromtimestamp(ts,tz=ET).date()
        if d>=today: continue             # never let today's partial bar in
        out.append((d,float(h),float(l),float(c)))
    return out

def atr14(bars,n=14):
    tr=[max(bars[i][1]-bars[i][2],abs(bars[i][1]-bars[i-1][3]),abs(bars[i][2]-bars[i-1][3]))
        for i in range(1,len(bars))]
    a=sum(tr[:n])/n
    for x in tr[n:]: a=(a*(n-1)+x)/n
    return a

def pm915(sym, day=None):
    """The close of the 09:15-09:20 ET pre-market bar on `day` (default: today, ET).

    NOT "at or before 09:15", which is what this said until 10 Dec 2026. Yahoo stamps a 5m bar
    with its START - the series opens at 04:00, when the pre-market session does - so the bar
    matched by (hour,minute) <= (9,15) runs from 09:15 to 09:20 and its close is five minutes
    after the stated anchor. Measured on 10 Dec across the nine computed tickers, those five
    minutes moved the anchor by a median 0.29 u and up to 0.58 u (AVGO), all nine the same way
    on a down morning. That is the size of the median 0.36 u the computed trigger is recorded as
    landing from the real one, so it is not a rounding detail.

    The behaviour is left as it is on purpose: it has been this way for every ladder ever
    measured, so the accuracy figures in RULES.md are self-consistent with it, and a close nearer
    the open is the more useful anchor anyway. Only the description was wrong. Changing the cutoff
    to < (9,15) would make the name true and invalidate the comparison; that is a decision, not a
    fix.

    The date guard is the point. Without it the hour/minute filter happily matches 09:15 on an
    OLDER session when the feed has nothing for today yet, and the caller gets a stale price with
    no indication anything is wrong — which is exactly what happened on 27 Nov 2026, when Yahoo's
    newest bar was still 25 Nov and the implied anchor offset came out at +7.7 u instead of +0.4 u.
    Fail loudly instead."""
    if day is None:
        day = datetime.now(ET).date()
    r=get("https://query1.finance.yahoo.com/v8/finance/chart/%s"
          "?range=5d&interval=5m&includePrePost=true"%sym)
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]; last=None; newest=None
    for ts,c in zip(res["timestamp"],q["close"]):
        if c is None: continue
        t=datetime.fromtimestamp(ts,tz=ET)
        newest = t if newest is None or t > newest else newest
        if t.date()==day and (t.hour,t.minute)<=(9,15): last=float(c)
    if last is None:
        raise SystemExit("%s: no pre-market bar for %s (newest bar the feed has is %s). "
                         "Refusing to anchor on an older session."
                         % (sym, day, newest.strftime('%Y-%m-%d %H:%M ET') if newest else 'none'))
    return last

check_constants()
print('09:15 ET anchor, no offset: u/ATR %.4f  gap %.2fu  T1 %.2f/%.2f  T3 %.2f/%.2f'
      %(UNIT,GAP,T1U,T1D,T3U,T3D), file=sys.stderr)
for t in sys.argv[1:]:
    b=daily(t); a=atr14(b); d,_,_,c=b[-1]; p=pm915(t)
    u=UNIT*a; bt,st=p+GAP/2*u, p-GAP/2*u
    f=lambda xs:', '.join('%.2f'%x for x in xs)
    print('~%s: %s | %s'%(t,f([bt]+[bt+k*u for k in (T1U,T1U+1,T3U)]),
                            f([st]+[st-k*u for k in (T1D,T1D+1,T3D)])))
    print('   # %s close %.2f -> pm09:15 %.2f (%+.2f%%)  ATR %.2f  u %.2f'
          %(d,c,p,100*(p-c)/c,a,u), file=sys.stderr)
