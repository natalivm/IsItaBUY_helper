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
# Read off GOAT's own ladders, 10-21 Dec 2026 (RULES.md, 22 Dec): u = 0.15 x the SIMPLE 14-day
# ATR, exact to 0.5% on all 32; triggers BUF u outside the pre-market high and low (gen_pm.py) or,
# with no pre-market, GAP u apart around the close (gen_close_yf.py); T1/T3 are GOAT's medians.
UNIT,GAP,T1U,T1D,T3U,T3D = 0.15, 1.98, 1.35, 1.27, 5.23, 4.99
BUF = 0.16
# A pre-market high or low more than SPIKE u past the next bar's is one bad print and is skipped
# (23 Dec 2026: SPY's 718.35 at 08:30, 5.3 u under every other bar). `spikeCut` in the Pine.
SPIKE = 3.0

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

    # The other five constants are the Pine's computed-ladder defaults. Only autoUnit was checked
    # until 21 Dec 2026, and the Pine's other five had sat at an October calibration the whole
    # time - gap 2.3, T1 1.2 on both sides, T3 4.2 / 5.8 - so a gray ladder drawn on the chart
    # and a ~line from this file disagreed by up to 0.33 u on the same anchor.
    off=[]
    for name,want in (('autoTrigGap',GAP),('autoT1',T1U),('autoT1Dn',T1D),('autoT3',T3U),('autoT3Dn',T3D),('autoBuf',BUF),('spikeCut',SPIKE)):
        m=re.search(r'\b%s\s*=\s*input\.float\(\s*([\d.]+)'%name,pine)
        if not m: off.append('%s not found'%name)
        elif abs(float(m.group(1))-want)>1e-9: off.append('%s %s there, %s here'%(name,m.group(1),want))
    if off:
        raise SystemExit("the indicator's computed-ladder defaults differ from this file: %s. "
                         "Change both or neither."%'; '.join(off))

def get(url,tries=5):
    for i in range(tries):
        try:
            return json.loads(urllib.request.urlopen(
                urllib.request.Request(url,headers=H),timeout=30).read().decode())
        except Exception:
            if i==tries-1: raise
            time.sleep(2*(i+1))          # Yahoo 429s under a burst of symbols

def fill_last_session(sym, out):
    """Yahoo's daily feed can hold the last session with a null close well into the next morning:
    on 23 Dec 2026 at 09:18 ET its 22 Dec bar was still None, so the ATR silently stopped at 21 Dec
    and a ~line drawn from it disagreed with the chart, whose daily bar was complete. Rebuild any
    completed session the daily feed is missing from its regular-hours 5m bars instead."""
    r=get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=5d&interval=5m&includePrePost=false"%sym)
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]
    today=datetime.now(ET).date(); last=out[-1][0] if out else None; days={}
    for ts,h,l,c in zip(res["timestamp"],q["high"],q["low"],q["close"]):
        if None in (h,l,c): continue
        t=datetime.fromtimestamp(ts,tz=ET)
        if not (9,30)<=(t.hour,t.minute)<(16,0): continue
        d=t.date()
        if d>=today or (last is not None and d<=last): continue
        days.setdefault(d,[]).append((float(h),float(l),float(c)))
    for d in sorted(days):
        b=days[d]
        if len(b)>=70:                    # a whole session: 78 five-minute bars, a half day 42
            out.append((d,max(x[0] for x in b),min(x[1] for x in b),b[-1][2]))
            print('   # %s: daily bar for %s missing from the feed, rebuilt from 5m bars'%(sym,d), file=sys.stderr)
    return out

def daily(sym):
    r=get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=3mo&interval=1d"%sym)
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]
    today=datetime.now(ET).date(); out=[]
    for ts,o,h,l,c in zip(res["timestamp"],q["open"],q["high"],q["low"],q["close"]):
        if None in (o,h,l,c): continue
        d=datetime.fromtimestamp(ts,tz=ET).date()
        if d>=today: continue             # never let today's partial bar in
        out.append((d,float(h),float(l),float(c)))
    return fill_last_session(sym, out)

def atr14(bars,n=14):
    """SIMPLE average of the last n true ranges - Pine's ta.sma(ta.tr(true), 14), not Wilder's
    ta.atr. GOAT's u is 0.15 of this to within 0.5%; Wilder's sat a median 12% off (22 Dec 2026)."""
    tr=[max(bars[i][1]-bars[i][2],abs(bars[i][1]-bars[i-1][3]),abs(bars[i][2]-bars[i-1][3]))
        for i in range(1,len(bars))]
    return sum(tr[-n:])/n

def pm_mid(sym, day=None):
    """Pre-market RANGE MIDPOINT on `day`: (highest high + lowest low) / 2 over every 5m bar
    before 09:15 ET. Returns (midpoint, high, low, spot_0915) - the last three for reporting.

    Replaced the 09:15 spot anchor on 10 Dec 2026. Measured over all 32 real A+ ladders on
    record (SPY TSLA NVDA QQQ x 1,2,3,4,7,8,9,10 Dec), distance from the anchor to the real
    ladder's centre in that ladder's own u: **0.241 u against the spot anchor's 0.528**, train
    0.234 and holdout 0.251 on a split fixed in advance, closer on 6 of 8 dates and on all four
    tickers separately. Full workings and caveats in RULES.md.

    Why a midpoint rather than a better clock time: the A+ message publishes at 09:15 ET
    (16:15 Kyiv), and GOAT derives its levels from volume clusters on the 1h chart - so the
    centre of its ladder is where the session has traded, not the spot price at publication.
    By 09:15 price has usually drifted to one edge of the pre-market range. An 08:00 spot
    measured just as well and was rejected: it was the best of eleven swept clock times, while
    a range midpoint has no parameter to tune and so cannot be overfitted the same way.

    The cutoff is STRICT. Yahoo stamps a 5m bar with its start, so the bar stamped 09:15 runs
    to 09:20 and holds five minutes the publisher had not seen; `< (9,15)` stops at 09:10-09:15.

    The date guard is kept from the old pm915 and is the point of it. Without it the time
    filter happily matches an OLDER session when the feed has nothing for today yet, and the
    caller gets a stale anchor with no indication anything is wrong - which is what happened on
    27 Nov 2026, when Yahoo's newest bar was still 25 Nov and the implied offset came out at
    +7.7 u instead of +0.4 u. Fail loudly instead.

    Known weakness: a midpoint of a high and a low is moved by a single spike in a thin
    pre-market session. A trimmed or quartile centre would be steadier and would put a
    parameter back in; not done.
    """
    if day is None:
        day = datetime.now(ET).date()
    r=get("https://query1.finance.yahoo.com/v8/finance/chart/%s"
          "?range=5d&interval=5m&includePrePost=true"%sym)
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]
    his=[]; los=[]; spot=None; newest=None
    for ts,h,l,c in zip(res["timestamp"],q["high"],q["low"],q["close"]):
        if h is None or l is None: continue
        t=datetime.fromtimestamp(ts,tz=ET)
        newest = t if newest is None or t > newest else newest
        if t.date()==day and (t.hour,t.minute)<(9,15):
            his.append(float(h)); los.append(float(l))
            if c is not None: spot=float(c)
    if not his:
        raise SystemExit("%s: no pre-market bar before 09:15 ET for %s (newest bar the feed has "
                         "is %s). Refusing to anchor on an older session."
                         % (sym, day, newest.strftime('%Y-%m-%d %H:%M ET') if newest else 'none'))
    hs, ls = sorted(his, reverse=True), sorted(los)
    hi, lo = hs[0], ls[0]
    # the second value of each is the next bar's, for the SPIKE cut the caller makes with its u
    return (hi+lo)/2.0, hi, lo, spot, (hs[1] if len(hs)>1 else None), (ls[1] if len(ls)>1 else None)

check_constants()
print('triggers %.2fu outside the pre-market high / low (bars before 09:15 ET): '
      'u = %.2f x simple ATR14  T1 %.2f/%.2f  T3 %.2f/%.2f'
      %(BUF,UNIT,T1U,T1D,T3U,T3D), file=sys.stderr)
for t in sys.argv[1:]:
    b=daily(t); a=atr14(b); d,_,_,c=b[-1]; p,hi,lo,spot,hi2,lo2=pm_mid(t)
    u=UNIT*a
    if SPIKE>0 and hi2 is not None and hi-hi2>SPIKE*u:
        print('   # %s: pre-market high %.2f is %.1f u over the next bar\'s %.2f, skipped as one print'%(t,hi,(hi-hi2)/u,hi2), file=sys.stderr)
        hi=hi2
    if SPIKE>0 and lo2 is not None and lo2-lo>SPIKE*u:
        print('   # %s: pre-market low %.2f is %.1f u under the next bar\'s %.2f, skipped as one print'%(t,lo,(lo2-lo)/u,lo2), file=sys.stderr)
        lo=lo2
    p=(hi+lo)/2.0
    bt,st=hi+BUF*u, lo-BUF*u
    f=lambda xs:', '.join('%.2f'%x for x in xs)
    print('~%s: %s | %s'%(t,f([bt]+[bt+k*u for k in (T1U,T1U+1,T3U)]),
                            f([st]+[st-k*u for k in (T1D,T1D+1,T3D)])))
    # the old 09:15 spot is printed alongside so a surprising ladder can be read against the
    # anchor this tool used until 10 Dec 2026.
    print('   # %s close %.2f -> pm range %.2f-%.2f mid %.2f (%+.2f%%)  '
          '[09:15 spot %s]  ATR %.2f  u %.2f'
          %(d,c,lo,hi,p,100*(p-c)/c,'%.2f'%spot if spot is not None else 'n/a',a,u),
          file=sys.stderr)
