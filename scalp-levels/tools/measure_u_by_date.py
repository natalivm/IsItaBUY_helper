# u / ATR14 for every core A+ ladder on record, broken down BY DATE and BY TICKER.
#
# The question it answers is the one that keeps coming back: should `autoUnit` move? The
# answer has been no every time, and the reason is in the two breakdowns - across ten
# December sessions the daily medians span 19.5% while the four tickers span 4.3%, so
# u/ATR is a property of the day and no constant is right on a given one.
#
# u is read as T2 - T1 on each side of a ladder, against Wilder ATR14 on daily bars
# STRICTLY BEFORE the date, since the levels publish pre-market at 09:15 ET.
#
# It scans EVERY `A+ Scalp Setups` block in each file, not a window from the first one.
# That is not a detail: SPY's 7 Dec ladder sits at line 105 of its archive, under a note
# that names the phrase near the top, so a first-block scan silently dropped it and
# reported n=78 with that date reading 0.1534 against its recorded 0.1503. Check the n.
#
# tools/measure_u_atr.py is the sibling that splits A+ readings from chart reads.
import re,json,urllib.request,statistics as st,time
from datetime import datetime,timezone,timedelta,date
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
def g(u,t=5):
    for i in range(t):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read().decode())
        except Exception:
            if i==t-1: raise
            time.sleep(2*(i+1))
CORE={'SPY','TSLA','NVDA','QQQ'}
_b={}
def bars(t):
    if t not in _b:
        d=g("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=1y&interval=1d"%t)["chart"]["result"][0]
        q=d["indicators"]["quote"][0]
        _b[t]=[(datetime.fromtimestamp(x,ET).date(),q["high"][i],q["low"][i],q["close"][i])
               for i,x in enumerate(d["timestamp"]) if q["close"][i] is not None]
    return _b[t]
def atr14(t,before):
    r=[z for z in bars(t) if z[0]<before]
    tr=[max(r[i][1]-r[i][2],abs(r[i][1]-r[i-1][3]),abs(r[i][2]-r[i-1][3])) for i in range(1,len(r))]
    a=sum(tr[:14])/14
    for x in tr[14:]: a=(a*13+x)/14
    return a
UP=re.compile(r'Breakout\s+([\d.]+).*?([\d.]+),\s*([\d.]+),\s*([\d.]+)')
DN=re.compile(r'Breakdown\s+([\d.]+).*?([\d.]+),\s*([\d.]+),\s*([\d.]+)')
def aplus(x):
    out={};tk=None
    for ln in x.split('\n'):
        s=ln.strip()
        if re.fullmatch(r'[A-Z]{2,6}',s): tk=s;out.setdefault(tk,{})
        if tk and 'Breakout' in s:
            m=UP.search(s)
            if m: out[tk]['up']=float(m.group(3))-float(m.group(2))
        if tk and 'Breakdown' in s:
            m=DN.search(s)
            if m: out[tk]['dn']=float(m.group(2))-float(m.group(3))
    return out
rows=[]
SRC=[('docs/msg_dec01.txt',date(2026,12,1)),('docs/msg_dec02.txt',date(2026,12,2)),
     ('docs/msg_dec03.txt',date(2026,12,3)),('docs/msg_dec04.txt',date(2026,12,4)),
     ('docs/levels_dec07_pre_aplus_archive.txt',date(2026,12,7)),
     ('docs/levels_dec08_pre_aplus_archive.txt',date(2026,12,7)),
     ('docs/levels_dec09_pre_aplus_archive.txt',date(2026,12,8)),
     ('docs/levels_dec10_pre_aplus_archive.txt',date(2026,12,9)),
     ('docs/levels_dec11_pre_aplus_archive.txt',date(2026,12,10)),
     ('docs/levels_dec14_pre_aplus_archive.txt',date(2026,12,11))]
for f,d in SRC:
    t=open(f).read()
    segs=[]
    for m in re.finditer(r'A\+ Scalp Setups', t): segs.append(t[m.start():m.start()+4000])
    if not segs: segs=[t]
    merged={}
    for seg in segs:
        for k,v in aplus(seg).items(): merged.setdefault(k,{}).update(v)
    for tk,v in merged.items():
        if tk not in CORE: continue
        a=atr14(tk,d)
        for s in ('up','dn'):
            if s in v: rows.append((d,tk,v[s]/a))
T14={'SPY':1.99,'TSLA':3.14,'NVDA':1.69,'QQQ':2.73}
for tk,u in T14.items():
    a=atr14(tk,date(2026,12,14)); rows.append((date(2026,12,14),tk,u/a)); rows.append((date(2026,12,14),tk,u/a))
v=[r[2] for r in rows]
print("ALL core A+ readings n=%d  median %.4f  range %.4f-%.4f"%(len(v),st.median(v),min(v),max(v)))
print("\nby date:")
for d in sorted({r[0] for r in rows}):
    x=[r[2] for r in rows if r[0]==d]
    print("  %s  n=%2d  median %.4f"%(d,len(x),st.median(x)))
print("\nby ticker:")
for tk in sorted(CORE):
    x=[r[2] for r in rows if r[1]==tk]
    print("  %-5s n=%2d  median %.4f"%(tk,len(x),st.median(x)))
