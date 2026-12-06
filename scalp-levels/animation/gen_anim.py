# Будує дані для анімації: 1-хв бари дня + RSI(14) по Вайлдеру на кожному таймфреймі,
# перерахований щохвилини з урахуванням формувальної свічки.
# Вищі таймфрейми прогріваються історією, інакше RSI(14) просто не має 14 барів.
import json, sys, urllib.request
from datetime import datetime, timezone, timedelta
H={"User-Agent":"Mozilla/5.0"}; ET=timezone(timedelta(hours=-5))
DAY="2026-12-04"

def chart(sym, rng, iv, prepost=False):
    u=("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=%s&interval=%s&includePrePost=%s"
       %(sym,rng,iv,"true" if prepost else "false"))
    r=json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=40).read().decode())
    res=r["chart"]["result"][0]; q=res["indicators"]["quote"][0]
    out=[]
    for ts,o,h,l,c,v in zip(res["timestamp"],q["open"],q["high"],q["low"],q["close"],q["volume"]):
        if None in (o,h,l,c): continue
        out.append((datetime.fromtimestamp(ts,tz=ET),float(o),float(h),float(l),float(c),int(v or 0)))
    out.sort(key=lambda x:x[0]); return out

def wilder(closes, n=14):
    """RSI(14) за Вайлдером; повертає список тієї ж довжини (None поки не прогрілось)."""
    if len(closes)<n+1: return [None]*len(closes)
    g=l=0.0
    for i in range(1,n+1):
        d=closes[i]-closes[i-1]
        g+=max(d,0); l+=max(-d,0)
    ag,al=g/n,l/n
    out=[None]*n
    out.append(100.0 if al==0 else 100-100/(1+ag/al))
    for i in range(n+1,len(closes)):
        d=closes[i]-closes[i-1]
        ag=(ag*(n-1)+max(d,0))/n; al=(al*(n-1)+max(-d,0))/n
        out.append(100.0 if al==0 else 100-100/(1+ag/al))
    return out

def bucket(bars, minutes):
    """Групує бари у свічки по N хвилин від початку кожної сесії."""
    out=[]; cur=None; key=None
    for b in bars:
        d=b[0]; k=(d.date(), (d.hour*60+d.minute)//minutes)
        if k!=key: 
            if cur: out.append(cur)
            key=k; cur=[d,b[1],b[2],b[3],b[4],b[5]]
        else:
            cur[2]=max(cur[2],b[2]); cur[3]=min(cur[3],b[3]); cur[4]=b[4]; cur[5]+=b[5]
    if cur: out.append(cur)
    return out

def rsi_series(hist_m1, day_m1, minutes):
    """Для кожної хвилини дня: RSI таймфрейму з формувальною свічкою всередині."""
    prior=[c[4] for c in bucket(hist_m1, minutes)]      # завершені свічки до дня
    out=[]
    for i in range(len(day_m1)):
        done=bucket(day_m1[:i+1], minutes)
        closes=prior+[c[4] for c in done]               # остання — формувальна
        r=wilder(closes)[-1]
        out.append(round(r,1) if r is not None else None)
    return out

def rsi_series_hourly(hist_h, day_m1, hours):
    prior=[c[4] for c in bucket(hist_h, hours*60)]
    out=[]
    for i in range(len(day_m1)):
        closes=prior+[day_m1[i][4]]                     # формувальна година/4г
        r=wilder(closes)[-1]
        out.append(round(r,1) if r is not None else None)
    return out

def build(sym):
    m1=chart(sym,"7d","1m")
    day=[b for b in m1 if b[0].date().isoformat()==DAY and "09:30"<=b[0].strftime("%H:%M")<="15:59"]
    hist=[b for b in m1 if b[0].date().isoformat()<DAY]
    h1=chart(sym,"3mo","1h")
    h1h=[b for b in h1 if b[0].date().isoformat()<DAY]
    rsi={}
    for lbl,mins in (("2m",2),("5m",5),("10m",10),("15m",15)):
        rsi[lbl]=rsi_series(hist,day,mins)
    rsi["1H"]=rsi_series_hourly(h1h,day,1)
    rsi["4H"]=rsi_series_hourly(h1h,day,4)
    return {"sym":sym,"date":DAY,
            "m1":[[b[0].strftime("%H:%M"),round(b[1],4),round(b[2],4),round(b[3],4),round(b[4],4),b[5]] for b in day],
            "rsi":rsi}

if __name__=="__main__":
    for sym in sys.argv[1:]:
        d=build(sym)
        json.dump(d,open("/tmp/claude-0/-home-user/eed23cd7-c71d-5453-95e7-f4394e709ec5/scratchpad/anim/%s.json"%sym,"w"))
        print("%-5s барів %d | RSI 5m %.1f->%.1f  4H %.1f->%.1f"%(
            sym,len(d["m1"]),d["rsi"]["5m"][0],d["rsi"]["5m"][-1],d["rsi"]["4H"][0],d["rsi"]["4H"][-1]))
