# Ladders anchored on the last COMPLETED daily close, taken from Yahoo rather than the repo
# (whose price commit can lag). Used when no pre-market print exists yet. No +0.42u offset:
# that was measured against a pre-market anchor, not a close.
import json, re, sys, urllib.request
from datetime import datetime, timezone, timedelta
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
# Read off GOAT's own ladders, 10-21 Dec 2026 (RULES.md, 22 Dec): u = 0.15 x the SIMPLE 14-day
# ATR, exact to 0.5% on all 32; triggers BUF u outside the pre-market high and low (gen_pm.py) or,
# with no pre-market, GAP u apart around the close (gen_close_yf.py); T1/T3 are GOAT's medians.
UNIT,GAP,T1U,T1D,T3U,T3D = 0.15, 1.98, 1.35, 1.27, 5.23, 4.99
BUF = 0.16

def check_constants():
    """Same three-way check gen_pm.py makes: this file, the other generator, and the
    indicator's `autoUnit`. See the note there for what a silent split cost."""
    here=__file__.rsplit('/',1)[0]
    try: src=open(here+'/gen_pm.py',encoding='utf-8').read()
    except OSError: src=''
    m=re.search(r'UNIT,GAP,T1U,T1D,T3U,T3D\s*=\s*([-\d.,\s]+)',src)
    if m:
        theirs=tuple(float(x) for x in m.group(1).split(','))
        if theirs!=(UNIT,GAP,T1U,T1D,T3U,T3D):
            raise SystemExit("constants differ from gen_pm.py: %s here, %s there. "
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
    for name,want in (('autoTrigGap',GAP),('autoT1',T1U),('autoT1Dn',T1D),('autoT3',T3U),('autoT3Dn',T3D),('autoBuf',BUF)):
        m=re.search(r'\b%s\s*=\s*input\.float\(\s*([\d.]+)'%name,pine)
        if not m: off.append('%s not found'%name)
        elif abs(float(m.group(1))-want)>1e-9: off.append('%s %s there, %s here'%(name,m.group(1),want))
    if off:
        raise SystemExit("the indicator's computed-ladder defaults differ from this file: %s. "
                         "Change both or neither."%'; '.join(off))

def get(url):
    return json.loads(urllib.request.urlopen(urllib.request.Request(url,headers=H),timeout=25).read().decode())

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
    u=("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=3mo&interval=1d"%sym)
    r=json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=25).read().decode())
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]
    today=datetime.now(ET).date()
    out=[]
    for ts,o,h,l,c in zip(res["timestamp"],q["open"],q["high"],q["low"],q["close"]):
        if None in (o,h,l,c): continue
        d=datetime.fromtimestamp(ts,tz=ET).date()
        if d>=today: continue          # never let today's partial bar in
        out.append((d,float(h),float(l),float(c)))
    return fill_last_session(sym, out)

def atr14(bars,n=14):
    """SIMPLE average of the last n true ranges - Pine's ta.sma(ta.tr(true), 14), not Wilder's
    ta.atr. GOAT's u is 0.15 of this to within 0.5%; Wilder's sat a median 12% off (22 Dec 2026)."""
    tr=[max(bars[i][1]-bars[i][2],abs(bars[i][1]-bars[i-1][3]),abs(bars[i][2]-bars[i-1][3]))
        for i in range(1,len(bars))]
    return sum(tr[-n:])/n

check_constants()
print('last completed close anchor, no offset: u/ATR %.4f  gap %.2fu  T1 %.2f/%.2f  T3 %.2f/%.2f'
      %(UNIT,GAP,T1U,T1D,T3U,T3D), file=sys.stderr)
for t in sys.argv[1:]:
    b=daily(t); a=atr14(b); d,_,_,c = b[-1]
    u=UNIT*a; bt,st=c+GAP/2*u, c-GAP/2*u
    f=lambda xs:', '.join('%.2f'%x for x in xs)
    print('~%s: %s | %s'%(t,f([bt]+[bt+k*u for k in (T1U,T1U+1,T3U)]),
                            f([st]+[st-k*u for k in (T1D,T1D+1,T3D)])))
    print('   # %s close %.2f  ATR %.2f  u %.2f'%(d,c,a,u), file=sys.stderr)
