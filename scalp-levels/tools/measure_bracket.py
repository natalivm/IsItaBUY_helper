# Do GOAT's two break triggers sit OUTSIDE the pre-market range, and does that say where the
# ladder's centre is?
#
# Found 18 Dec 2026 while checking an anchor that scored exactly 0.000 u on two ladders - this
# project's rule being that a scheme scoring exactly zero is a bug until proven otherwise. It
# was not a bug. When both triggers sit just outside the range the session has already traded,
# the midpoint of that range IS the ladder centre, by construction, and the anchor is near
# exact. When they do not, the midpoint means nothing.
#
# Over the 52 real ladders on record at the time: median |centre - pm mid| of 0.017 u for the
# twenty that bracket, worst 0.078, against 0.522 u for the thirty-two that do not.
#
# WHAT THIS TOOL IS ALSO FOR, and read this before quoting its width table. The same 18 Dec
# run found that pre-market width under 0.35 ATR predicted bracketing 19 times in 20 with no
# false alarms, and that threshold was chosen on the same 52 ladders it was scored against.
# Tested out of sample on 21 Dec it went 2 of 4, one false alarm and one miss - a coin flip.
# The CONDITION is corroborated and the THRESHOLD is an in-sample artifact. The width columns
# below are printed so the threshold can keep being tested, not so it can be used.
#
# tools/measure_u_by_date.py is the sibling that reads u/ATR off the same blocks; the SRC list
# here is kept in step with it.
import re,json,urllib.request,statistics as st,time,sys
from datetime import datetime,timezone,timedelta,date
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
CORE={'SPY','TSLA','NVDA','QQQ'}
PINE='pine/scalp-levels.pine'

def g(u,t=5):
    for i in range(t):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read().decode())
        except Exception:
            if i==t-1: raise
            time.sleep(2*(i+1))

_d={}
def daily(t):
    if t not in _d:
        r=g("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=1y&interval=1d"%t)["chart"]["result"][0]
        q=r["indicators"]["quote"][0]
        _d[t]=[(datetime.fromtimestamp(x,ET).date(),q["high"][i],q["low"][i],q["close"][i])
               for i,x in enumerate(r["timestamp"]) if q["close"][i] is not None]
    return _d[t]
def atr14(t,before):
    r=[z for z in daily(t) if z[0]<before]
    tr=[max(r[i][1]-r[i][2],abs(r[i][1]-r[i-1][3]),abs(r[i][2]-r[i-1][3])) for i in range(1,len(r))]
    a=sum(tr[:14])/14
    for x in tr[14:]: a=(a*13+x)/14
    return a

_p={}
def premkt(t,day):
    """High and low over every 5m bar DATED `day` and stamped strictly before 09:15 ET.

    The date guard is the one added after the 27 Nov failure, where a stale read went
    unnoticed. The cutoff is strict: Yahoo stamps a 5m bar with its START, so `< (9,15)`
    takes the bar ending at 09:15 and no price the publisher had not seen."""
    if t not in _p:
        r=g("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=60d&interval=5m&includePrePost=true"%t)["chart"]["result"][0]
        q=r["indicators"]["quote"][0]; out={}
        for i,x in enumerate(r["timestamp"]):
            dt=datetime.fromtimestamp(x,ET)
            if (dt.hour,dt.minute)>=(9,15): continue
            if q["low"][i] is None: continue
            k=dt.date()
            hi,lo,n=out.get(k,(q["high"][i],q["low"][i],0))
            out[k]=(max(hi,q["high"][i]),min(lo,q["low"][i]),n+1)
        _p[t]=out
    return _p[t].get(day)

UP=re.compile(r'Breakout\s+([\d.]+).*?([\d.]+),\s*([\d.]+),\s*([\d.]+)')
DN=re.compile(r'Breakdown\s+([\d.]+).*?([\d.]+),\s*([\d.]+),\s*([\d.]+)')
def aplus(x):
    """Per ticker: the two break triggers, and u read as T2 - T1 on each side."""
    out={};tk=None
    for ln in x.split('\n'):
        s=ln.strip()
        if re.fullmatch(r'[A-Z]{2,6}',s): tk=s;out.setdefault(tk,{})
        if tk and 'Breakout' in s:
            m=UP.search(s)
            if m: out[tk]['tu']=float(m.group(1)); out[tk]['uu']=float(m.group(3))-float(m.group(2))
        if tk and 'Breakdown' in s:
            m=DN.search(s)
            if m: out[tk]['td']=float(m.group(1)); out[tk]['ud']=float(m.group(2))-float(m.group(3))
    return out

SRC=[('docs/msg_dec01.txt',date(2026,12,1)),('docs/msg_dec02.txt',date(2026,12,2)),
     ('docs/msg_dec03.txt',date(2026,12,3)),('docs/msg_dec04.txt',date(2026,12,4)),
     ('docs/levels_dec07_pre_aplus_archive.txt',date(2026,12,7)),
     ('docs/levels_dec08_pre_aplus_archive.txt',date(2026,12,7)),
     ('docs/levels_dec09_pre_aplus_archive.txt',date(2026,12,8)),
     ('docs/levels_dec10_pre_aplus_archive.txt',date(2026,12,9)),
     ('docs/levels_dec11_pre_aplus_archive.txt',date(2026,12,10)),
     ('docs/levels_dec14_pre_aplus_archive.txt',date(2026,12,11)),
     ('docs/levels_dec15_pre_aplus_archive.txt',date(2026,12,14)),
     ('docs/levels_dec16_pre_aplus_archive.txt',date(2026,12,15)),
     ('docs/levels_dec18_pre_aplus_archive.txt',date(2026,12,16)),
     ('docs/levels_dec21_pre_aplus_archive.txt',date(2026,12,18)),
     (PINE,date(2026,12,21))]

def text_of(f):
    raw=open(f,encoding='utf-8').read()
    if not f.endswith('.pine'): return raw
    ln=[l for l in raw.split('\n') if l.startswith('levelsText')][0]
    a=ln.index('input.text_area("')+len('input.text_area("'); b=ln.index('", "Pasted levels"')
    s=ln[a:b]; out=[];i=0
    # Hand-rolled: s.encode().decode('unicode_escape') reads the UTF-8 emoji as latin-1.
    while i<len(s):
        if s[i]=='\\' and i+1<len(s):
            out.append({'n':'\n','t':'\t','\\':'\\','"':'"',"'":"'"}.get(s[i+1],'\\'+s[i+1])); i+=2
        else: out.append(s[i]); i+=1
    return ''.join(out)

rows=[]
for f,d in SRC:
    t=text_of(f)
    segs=[t[m.start():m.start()+4000] for m in re.finditer(r'A\+ Scalp Setups', t)] or [t]
    merged={}
    for seg in segs:
        for k,v in aplus(seg).items(): merged.setdefault(k,{}).update(v)
    for tk,v in merged.items():
        if tk not in CORE or not {'tu','td','uu','ud'} <= set(v): continue
        pm=premkt(tk,d)
        if not pm: continue
        hi,lo,n=pm
        u=(v['uu']+v['ud'])/2; a=atr14(tk,d)
        ctr=(v['tu']+v['td'])/2; mid=(hi+lo)/2
        rows.append(dict(d=d,tk=tk,u=u,atr=a,trigUp=v['tu'],trigDn=v['td'],pmHi=hi,pmLo=lo,
                         upOut=v['tu']-hi, dnOut=lo-v['td'],
                         brackets=(v['tu']-hi>=0 and lo-v['td']>=0),
                         err=abs(ctr-mid)/u, width=(hi-lo)/a))

print("%-12s %-5s %8s %8s  %7s %7s  %-9s %8s %8s"%(
    "date","tkr","pm_lo","pm_hi","up_out","dn_out","verdict","err_u","pmW/ATR"))
for r in sorted(rows,key=lambda r:(r['d'],r['tk'])):
    print("%-12s %-5s %8.2f %8.2f  %+7.2f %+7.2f  %-9s %8.3f %8.2f"%(
        r['d'],r['tk'],r['pmLo'],r['pmHi'],r['upOut'],r['dnOut'],
        "BRACKETS" if r['brackets'] else "-",r['err'],r['width']))

B=[r for r in rows if r['brackets']]; N=[r for r in rows if not r['brackets']]
print("\nn=%d ladders over %d dates"%(len(rows),len({r['d'] for r in rows})))
print("%-34s %3s %10s %10s %10s"%("","n","median err","worst","median pmW"))
for name,grp in (("both triggers OUTSIDE the pm range",B),("not",N)):
    if grp:
        print("%-34s %3d %10.3f %10.3f %10.2f"%(name,len(grp),
            st.median([r['err'] for r in grp]),max(r['err'] for r in grp),
            st.median([r['width'] for r in grp])))

print("\nwidth as a predictor of bracketing -- SEE THE HEADER: this failed out of sample")
print("%-18s %10s %12s %9s"%("threshold","caught","false alarms","accuracy"))
for th in (0.25,0.30,0.35,0.40,0.50):
    c=sum(1 for r in B if r['width']<th); fa=sum(1 for r in N if r['width']<th)
    print("  width < %.2f ATR %7d/%-3d %8d/%-4d %8.1f%%"%(
        th,c,len(B),fa,len(N),100*(c+len(N)-fa)/len(rows)))

if len(sys.argv)>1:
    d0=date.fromisoformat(sys.argv[1])
    out=[r for r in rows if r['d']>=d0]
    if out:
        print("\nOUT OF SAMPLE, %s onward -- n=%d"%(d0,len(out)))
        ok=sum(1 for r in out if (r['width']<0.35)==r['brackets'])
        print("  width<0.35 agrees with bracketing on %d of %d"%(ok,len(out)))
        if [r for r in out if r['brackets']]:
            print("  median err, bracketing     %.3f u"%st.median([r['err'] for r in out if r['brackets']]))
        if [r for r in out if not r['brackets']]:
            print("  median err, not bracketing %.3f u"%st.median([r['err'] for r in out if not r['brackets']]))
