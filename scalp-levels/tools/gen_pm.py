# Ladders anchored on the 09:15 ET pre-market price, calibrated on today's six real ladders.
import json, sys, urllib.request, statistics as S
from datetime import datetime, timezone, timedelta
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
BARS='/home/user/natalivm/isitabuy_helper/public/bars/%s_daily.json'
REAL={'SPY' :((729.27,[739.90,742.31,749.53]),(726.36,[722.59,720.18,715.96])),
      'TSLA':((392.36,[396.23,399.31,406.59]),(387.18,[384.02,380.94,375.50])),
      'NVDA':((154.40,[156.95,158.94,163.47]),(150.77,[148.80,146.81,141.37])),
      'QQQ' :((649.64,[653.20,656.47,664.43]),(645.61,[638.14,634.87,631.15]))}
def atr14(d,n=14):
    h,l,c=d['h'],d['l'],d['c']
    tr=[max(h[i]-l[i],abs(h[i]-c[i-1]),abs(l[i]-c[i-1])) for i in range(1,len(c))]
    a=sum(tr[:n])/n
    for x in tr[n:]: a=(a*(n-1)+x)/n
    return a
def pm915(sym, day=None):
    """Last pre-market print at or before 09:15 ET on `day` (default: today, ET).

    The date guard is the point. Without it the hour/minute filter happily matches 09:15 on an
    OLDER session when the feed has nothing for today yet, and the caller gets a stale price with
    no indication anything is wrong — which is exactly what happened on 27 Nov 2026, when Yahoo's
    newest bar was still 25 Nov and the implied anchor offset came out at +7.7 u instead of +0.4 u.
    Fail loudly instead."""
    if day is None:
        day = datetime.now(ET).date()
    url=("https://query1.finance.yahoo.com/v8/finance/chart/%s"
         "?range=5d&interval=5m&includePrePost=true"%sym)
    r=json.loads(urllib.request.urlopen(urllib.request.Request(url,headers=H),timeout=25).read().decode())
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
uA,gp,off,t1u,t1d,t3u,t3d=[],[],[],[],[],[],[]
for t,((bt,bg),(st,sg)) in REAL.items():
    u=round(bg[1]-bg[0],4); a=atr14(json.load(open(BARS%t))); p=pm915(t)
    uA.append(u/a); gp.append((bt-st)/u); off.append(((bt+st)/2-p)/u)
    t1u.append((bg[0]-bt)/u); t1d.append((st-sg[0])/u); t3u.append((bg[2]-bt)/u)
    if sg[2] is not None: t3d.append((st-sg[2])/u)
m=S.median
UNIT,GAP,OFF,T1U,T1D,T3U,T3D=m(uA),m(gp),m(off),m(t1u),m(t1d),m(t3u),m(t3d)
print('calibrated on %d ladders, 09:15 ET anchor: u/ATR %.4f  gap %.2fu  offset %+.2fu  T1 %.2f/%.2f  T3 %.2f/%.2f'
      %(len(REAL),UNIT,GAP,OFF,T1U,T1D,T3U,T3D), file=sys.stderr)
for t in sys.argv[1:]:
    a=atr14(json.load(open(BARS%t))); u=UNIT*a; p=pm915(t)
    ctr=p+OFF*u; bt,st=ctr+GAP/2*u, ctr-GAP/2*u
    f=lambda xs:', '.join('%.2f'%x for x in xs)
    print('~%s: %s | %s'%(t,f([bt]+[bt+k*u for k in (T1U,T1U+1,T3U)]),
                            f([st]+[st-k*u for k in (T1D,T1D+1,T3D)])))
    print('   # pm09:15 %.2f  ATR %.2f  u %.2f'%(p,a,u), file=sys.stderr)
