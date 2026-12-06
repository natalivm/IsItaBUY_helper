# Ladders anchored on the last COMPLETED daily close, taken from Yahoo rather than the repo
# (whose price commit can lag). Used when no pre-market print exists yet. No +0.42u offset:
# that was measured against a pre-market anchor, not a close.
import json, sys, urllib.request
from datetime import datetime, timezone, timedelta
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
UNIT,GAP,T1U,T1D,T3U,T3D = 0.1569, 2.33, 1.14, 1.51, 3.95, 5.69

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
    return out

def atr14(bars,n=14):
    tr=[max(bars[i][1]-bars[i][2],abs(bars[i][1]-bars[i-1][3]),abs(bars[i][2]-bars[i-1][3]))
        for i in range(1,len(bars))]
    a=sum(tr[:n])/n
    for x in tr[n:]: a=(a*(n-1)+x)/n
    return a

for t in sys.argv[1:]:
    b=daily(t); a=atr14(b); d,_,_,c = b[-1]
    u=UNIT*a; bt,st=c+GAP/2*u, c-GAP/2*u
    f=lambda xs:', '.join('%.2f'%x for x in xs)
    print('~%s: %s | %s'%(t,f([bt]+[bt+k*u for k in (T1U,T1U+1,T3U)]),
                            f([st]+[st-k*u for k in (T1D,T1D+1,T3D)])))
    print('   # %s close %.2f  ATR %.2f  u %.2f'%(d,c,a,u), file=sys.stderr)
