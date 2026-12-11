import re,json,urllib.request,statistics as st
from datetime import datetime,timezone,timedelta,date
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
def g(u): return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read().decode())

CORE={'SPY','TSLA','NVDA','QQQ'}
_bars={}
def bars(t):
    if t not in _bars:
        d=g("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=1y&interval=1d"%t)["chart"]["result"][0]
        ts=d["timestamp"]; q=d["indicators"]["quote"][0]
        _bars[t]=[(datetime.fromtimestamp(x,ET).date(),q["high"][i],q["low"][i],q["close"][i])
                  for i,x in enumerate(ts) if q["close"][i] is not None]
    return _bars[t]
def atr14(t,before):
    r=[z for z in bars(t) if z[0]<before]
    tr=[max(r[i][1]-r[i][2],abs(r[i][1]-r[i-1][3]),abs(r[i][2]-r[i-1][3])) for i in range(1,len(r))]
    a=sum(tr[:14])/14
    for x in tr[14:]: a=(a*13+x)/14
    return a

# ---- A+ ladders: both sides of every message on record ----
UP=re.compile(r'Breakout\s+([\d.]+).*?([\d.]+),\s*([\d.]+),\s*([\d.]+)')
DN=re.compile(r'Breakdown\s+([\d.]+).*?([\d.]+),\s*([\d.]+),\s*([\d.]+)')
def aplus(text):
    out={}; tk=None
    for ln in text.split('\n'):
        s=ln.strip()
        if re.fullmatch(r'[A-Z]{2,6}',s): tk=s; out.setdefault(tk,{})
        if tk and 'Breakout' in s:
            m=UP.search(s)
            if m: out[tk]['up']=float(m.group(3))-float(m.group(2))
        if tk and 'Breakdown' in s:
            m=DN.search(s)
            if m: out[tk]['dn']=float(m.group(2))-float(m.group(3))
    return {k:v for k,v in out.items() if 'up' in v or 'dn' in v}

import os
rows=[]   # (date, ticker, source, u)
MSG={'msg_nov20.txt':date(2026,11,20),'msg_nov25.txt':date(2026,11,25),'msg_nov27.txt':date(2026,11,27),
     'msg_nov30.txt':date(2026,11,30),'msg_dec01.txt':date(2026,12,1),'msg_dec02.txt':date(2026,12,2),
     'msg_dec03.txt':date(2026,12,3),'msg_dec04.txt':date(2026,12,4)}
for f,d in MSG.items():
    for tk,v in aplus(open('docs/'+f).read()).items():
        for side in ('up','dn'):
            if side in v: rows.append((d,tk,'A+',v[side]))
# 7-10 Dec A+ blocks live in the archives; 11 Dec is the live box
ARCH={'docs/levels_dec08_pre_aplus_archive.txt':date(2026,12,7),
      'docs/levels_dec09_pre_aplus_archive.txt':date(2026,12,8),
      'docs/levels_dec10_pre_aplus_archive.txt':date(2026,12,9),
      'docs/levels_dec11_pre_aplus_archive.txt':date(2026,12,10)}
for f,d in ARCH.items():
    t=open(f).read()
    i=t.find('A+ Scalp Setups'); 
    if i<0: continue
    seg=t[i:i+4000]
    for tk,v in aplus(seg).items():
        if tk not in CORE: continue
        for side in ('up','dn'):
            if side in v: rows.append((d,tk,'A+',v[side]))
# 7 Dec SPY is missing from that archive (it was swapped for a computed ladder) - it is in dec07's
t=open('docs/levels_dec07_pre_aplus_archive.txt').read()
pine=open('pine/scalp-levels.pine').read()
i=pine.index('levelsText = input.text_area'); j=pine.index('\n',i)
m=re.search(r'input\.text_area\("((?:[^"\\]|\\.)*)"',pine[i:j])
box=m.group(1).replace('\\n','\n').replace('\\"','"').replace('\\\\','\\')
for tk,v in aplus(box).items():
    if tk not in CORE: continue
    for side in ('up','dn'): 
        if side in v: rows.append((date(2026,12,11),tk,'A+',v[side]))

# ---- chart reads off the GOAT indicator, dates taken from each archive note ----
CHART=[
 (date(2026,11,25),'META',[581.92,586.70,590.06,596.50],[574.09,569.01,565.65]),
 (date(2026,11,25),'MSFT',[490.75,493.04,495.85,501.75],[477.28,470.88,468.07]),
 (date(2026,11,25),'PLTR',[155.87,157.61,159.21,162.19],[152.14,150.24,148.63]),
 (date(2026,11,25),'NFLX',[58.50,59.40,59.70,60.47],[57.83,57.23,56.93,55.87]),
 (date(2026,11,25),'AAPL',[353.41,355.38,356.78,359.37],[350.12,348.60,347.20,344.01]),
 (date(2026,12,2), 'AMD', [456.72,467.60,476.18,489.24],[442.02,434.68,426.10]),
 (date(2026,12,3), 'AMD', [466.13,472.58,480.42,496.01],[447.83,440.50,432.66,414.31]),
 (date(2026,12,3), 'MU',  [746.46,756.24,766.46,818.67],[718.43,708.70,698.48,679.01]),
 (date(2026,12,4), 'GOOGL',[280.68,282.59,284.32,288.26],[]),
 (date(2026,12,7), 'MU',  [685.71,715.98,726.80,760.01],[645.33,635.72,624.91,607.43]),
 (date(2026,12,11),'META',[664.82,668.60,672.67,679.71],[657.00,653.05,648.98,640.74]),
 (date(2026,12,11),'AMZN',[252.25,253.55,254.92,257.84],[250.26,249.05,247.67,245.31]),
 (date(2026,12,11),'AAPL',[342.95,344.08,345.24,348.15],[339.74,338.70,337.54]),
 (date(2026,12,11),'PLTR',[180.18,182.43,183.81,187.02],[178.20,176.50,175.12,172.34]),
]
for d,tk,up,dn in CHART:
    if len(up)>=3: rows.append((d,tk,'chart',up[2]-up[1]))
    if len(dn)>=3: rows.append((d,tk,'chart',dn[1]-dn[2]))
# AMZN read Sat 6 Dec for Mon 7 Dec: u 1.755, confirmed both sides at 1.76 and 1.75 (RULES)
rows.append((date(2026,12,7),'AMZN','chart',1.76)); rows.append((date(2026,12,7),'AMZN','chart',1.75))

out=[]
for d,tk,src,u in rows:
    a=atr14(tk,d)
    out.append({'date':d.isoformat(),'ticker':tk,'src':src,'u':u,'atr':a,'r':u/a})
json.dump(out,open('/tmp/claude-0/-home-user/eed23cd7-c71d-5453-95e7-f4394e709ec5/scratchpad/split.json','w'),indent=1)

A=[o for o in out if o['src']=='A+']; C=[o for o in out if o['src']=='chart']
print("A+ message readings: %d over %d dates   chart readings: %d over %d dates"%(
  len(A),len(set(o['date'] for o in A)),len(C),len(set(o['date'] for o in C))))
print("A+ median u/ATR   %.4f   (range %.4f - %.4f)"%(st.median([o['r'] for o in A]),min(o['r'] for o in A),max(o['r'] for o in A)))
print("chart median      %.4f   (range %.4f - %.4f)"%(st.median([o['r'] for o in C]),min(o['r'] for o in C),max(o['r'] for o in C)))
print("\n--- paired by date (only dates holding both) ---")
print("%-12s %8s %8s %8s   %s"%("date","A+ med","chart","diff","chart tickers"))
d1=[]
for dd in sorted(set(o['date'] for o in C)):
    a=[o['r'] for o in A if o['date']==dd]; c=[o['r'] for o in C if o['date']==dd]
    tks=sorted(set(o['ticker'] for o in C if o['date']==dd))
    if a:
        d1.append(st.median(c)-st.median(a))
        print("%-12s %8.4f %8.4f %+8.4f   %s"%(dd,st.median(a),st.median(c),d1[-1]," ".join(tks)))
    else:
        print("%-12s %8s %8.4f %8s   %s"%(dd,"-",st.median(c),"-"," ".join(tks)))
print("\npaired dates n=%d  median diff %+.4f  signs %s"%(len(d1),st.median(d1),"".join('+' if x>0 else '-' for x in d1)))
