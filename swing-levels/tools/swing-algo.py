#!/usr/bin/env python3
# Port of swing-levels.pine's pivot / cluster / trendline logic, run against real bars so the
# algorithm can be checked on data rather than only compiled.
import json, urllib.request, math, sys

PROXY_OK = True
def chart(sym, rng="2y", iv="1d"):
    u = ("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=%s&interval=%s" % (sym, rng, iv))
    req = urllib.request.Request(u, headers={"User-Agent": "chart-client/1.0"})
    d = json.load(urllib.request.urlopen(req, timeout=30))["chart"]["result"][0]
    q = d["indicators"]["quote"][0]
    bars = []
    for i, t in enumerate(d["timestamp"]):
        o, h, l, c = q["open"][i], q["high"][i], q["low"][i], q["close"][i]
        if None in (o, h, l, c): continue
        bars.append((t, o, h, l, c))
    return bars

def atr14(bars):
    tr = []
    for i in range(1, len(bars)):
        _,o,h,l,c = bars[i]; pc = bars[i-1][4]
        tr.append(max(h-l, abs(h-pc), abs(l-pc)))
    # Wilder
    a = sum(tr[:14])/14
    out = [None]*15
    for x in tr[14:]:
        a = (a*13 + x)/14
        out.append(a)
    return out + [a]*(len(bars)-len(out))

def pivots(bars, n):
    ph, pl = [], []            # (bar_index, price)
    for i in range(n, len(bars)-n):
        h = bars[i][2]; l = bars[i][3]
        if all(bars[k][2] <= h for k in range(i-n, i+n+1) if k != i): ph.append((i, h))
        if all(bars[k][3] >= l for k in range(i-n, i+n+1) if k != i): pl.append((i, l))
    return ph[-60:], pl[-60:]

def find_tl(piv, bars, is_high, atr, look, body=True, tol_m=0.10, touch_m=0.30, cap=400, maxd=6.0, far=None, prev=None):
    """findTl on the last bar, every bar closed. far is how far from the close a line may be, maxd ATR
    unless given: under 1D the Pine also allows 1.5 daily ATR. prev is the line drawn before, kept
    while it holds unless a new one touches more pivots. tools/fast-check.py replays it bar by bar."""
    n = len(piv); last = len(bars)-1
    if n < 2: return None
    tol, ttol = atr*tol_m, atr*touch_m
    far = atr*maxd if far is None else far
    best = None; bestT = -1
    if prev is not None:
        x1, y1, sl = prev[:3]
        ok = all(not ((is_high and ((max(bars[k][1], bars[k][4]) if body else bars[k][2]) > y1 + sl*(k-x1) + tol))
                      or (not is_high and ((min(bars[k][1], bars[k][4]) if body else bars[k][3]) < y1 + sl*(k-x1) - tol)))
                 for k in range(max(x1, last-cap), last+1))
        if ok and abs(y1 + sl*(last-x1) - bars[last][4]) <= far:
            bestT = sum(1 for (xm,pm) in piv if abs(pm-(y1+sl*(xm-x1))) <= ttol)
            best = (x1, y1, sl, bestT)
    for jj in (0, 1, 2):
        j = n-1-jj
        if j < 1: continue
        for i in range(max(0, j-look), j):
            x1,y1 = piv[i]; x2,y2 = piv[j]
            if x2 <= x1: continue
            sl = (y2-y1)/(x2-x1)
            ok = True
            for k in range(max(x1, last-cap), last+1):
                la = y1 + sl*(k-x1)
                o,h,l,c = bars[k][1], bars[k][2], bars[k][3], bars[k][4]
                v = (max(o,c) if body else h) if is_high else (min(o,c) if body else l)
                if is_high and v > la+tol: ok = False; break
                if not is_high and v < la-tol: ok = False; break
            if not ok: continue
            line_now = y1 + sl*(last-x1)
            if abs(line_now - bars[last][4]) > far: continue
            tc = sum(1 for (xm,pm) in piv if abs(pm-(y1+sl*(xm-x1))) <= ttol)
            if tc > bestT:
                bestT = tc; best = (x1,y1,sl,tc)
    return best

def clusters(ph, pl, atr, tol_m, min_t, close=None, maxd=8.0):
    allp = sorted([(p,x) for (x,p) in ph] + [(p,x) for (x,p) in pl])
    atr_pct = atr/close
    out = []
    if not allp: return out
    start = allp[0][0]; s = 0.0; n = 0; mb = 10**9
    for p,x in allp:
        tol = start*atr_pct*tol_m
        if p-start <= tol:
            s += p; n += 1; mb = min(mb, x)
        else:
            out.append((s/n, n, mb)); start = p; s = p; n = 1; mb = x
    out.append((s/n, n, mb))
    return sorted([c for c in out if c[1] >= min_t and abs(c[0]-close) <= atr*maxd], key=lambda c: -c[1])

for sym, rng, iv, piv in ([] if __name__ != "__main__" else [("TSLA","2y","1d",10), ("MU","2y","1d",10), ("SPY","2y","1d",10), ("QQQ","1y","1d",8)]):
    bars = chart(sym, rng, iv)
    atr = atr14(bars)[-1]
    ph, pl = pivots(bars, piv)
    last = bars[-1][4]
    print("=== %s  %s %s  bars=%d  close=%.2f  ATR14=%.2f  pivots %dH/%dL" % (sym, rng, iv, len(bars), last, atr, len(ph), len(pl)))
    r = find_tl(ph, bars, True,  atr, 5)
    s = find_tl(pl, bars, False, atr, 5)
    for nm, t, sign in (("resistance", r, +1), ("support", s, -1)):
        if not t: print("   %-11s none valid" % nm); continue
        x1,y1,sl,tc = t
        now = y1 + sl*(len(bars)-1-x1)
        print("   %-11s anchor bar %d @ %.2f  slope %+.3f/bar  touches %d  now %.2f  (%+.1f ATR from close)"
              % (nm, x1, y1, sl, tc, now, (now-last)/atr))
    cl = clusters(ph, pl, atr, 0.5, 2, close=last)
    print("   levels: " + ", ".join("%.2f x%d" % (p,n) for p,n,_ in cl[:8]))
    print()
