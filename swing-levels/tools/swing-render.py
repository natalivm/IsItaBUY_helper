#!/usr/bin/env python3
# Draw what the Pine would draw, as an SVG, so the lines can be eyeballed against the candles.
import json, importlib.util, sys, pathlib
spec = importlib.util.spec_from_file_location("algo", str(pathlib.Path(__file__).resolve().parent / "swing-algo.py"))
# algo.py runs its report at import; silence it
import io, contextlib
algo = importlib.util.module_from_spec(spec)
with contextlib.redirect_stdout(io.StringIO()):
    spec.loader.exec_module(algo)

SYMS = [("TSLA","2y","1d",10), ("SPY","2y","1d",10)]
panels = []
for sym, rng, iv, pv in SYMS:
    bars = algo.chart(sym, rng, iv)[-260:]
    atr  = algo.atr14(bars)[-1]
    ph, pl = algo.pivots(bars, pv)
    last = bars[-1][4]
    r = algo.find_tl(ph, bars, True,  atr, 5)
    s = algo.find_tl(pl, bars, False, atr, 5)
    cl = algo.clusters(ph, pl, atr, 0.5, 2, close=last)[:8]
    panels.append(dict(sym=sym, bars=[[b[1],b[2],b[3],b[4]] for b in bars], ph=ph, pl=pl,
                       res=r, sup=s, lv=[[c[0],c[1],c[2]] for c in cl], atr=atr, close=last))

W, H, PAD = 1180, 430, 56
def svg(p):
    bars = p["bars"]; n = len(bars)
    lo = min(b[2] for b in bars); hi = max(b[1] for b in bars)
    # make room for lines that sit off-chart
    for t in (p["res"], p["sup"]):
        if t:
            x1,y1,sl,tc = t
            for k in (0, n-1):
                v = y1 + sl*(k-x1)
                lo = min(lo, v); hi = max(hi, v)
    rng = hi-lo or 1; lo -= rng*0.04; hi += rng*0.04; rng = hi-lo
    X = lambda i: PAD + (W-PAD-150) * i/(n-1)
    Y = lambda v: PAD + (H-PAD*2) * (1-(v-lo)/rng)
    TAGS = []
    o = [f'<rect width="{W}" height="{H}" fill="#121417"/>',
         f'<text x="{PAD}" y="30" fill="#e6e6e6" font-family="monospace" font-size="17">{p["sym"]} daily &#183; close {p["close"]:.2f} &#183; ATR14 {p["atr"]:.2f}</text>']
    bw = max(1.4, (W-PAD-150)/n*0.62)
    for i,(op,h,l,c) in enumerate(bars):
        col = "#26a69a" if c>=op else "#ef5350"
        o.append(f'<line x1="{X(i):.1f}" y1="{Y(h):.1f}" x2="{X(i):.1f}" y2="{Y(l):.1f}" stroke="{col}" stroke-width="1" opacity=".85"/>')
        y0,y1b = Y(max(op,c)), Y(min(op,c))
        o.append(f'<rect x="{X(i)-bw/2:.1f}" y="{y0:.1f}" width="{bw:.1f}" height="{max(1,y1b-y0):.1f}" fill="{col}" opacity=".85"/>')
    for px,cnt,mb in p["lv"]:
        x0 = X(max(0,mb))
        o.append(f'<line x1="{x0:.1f}" y1="{Y(px):.1f}" x2="{W-150:.1f}" y2="{Y(px):.1f}" stroke="#4db6ac" stroke-width="1" opacity=".9"/>')
        TAGS.append((px, "#4db6ac", "%.2f &#215;%d" % (px, cnt)))
    for t,col,nm,sign in ((p["res"],"#ef5350","R",-1),(p["sup"],"#26a69a","S",1)):
        if not t: 
            continue
        x1,y1,sl,tc = t
        a,b = max(0,x1), n-1
        o.append(f'<line x1="{X(a):.1f}" y1="{Y(y1+sl*(a-x1)):.1f}" x2="{X(b):.1f}" y2="{Y(y1+sl*(b-x1)):.1f}" stroke="{col}" stroke-width="2.2"/>')
        TAGS.append((y1+sl*(b-x1), col, "%s %.2f &#215;%d" % (nm, y1+sl*(b-x1), tc)))
        # channel parallel
        opp = p["pl"] if nm=="R" else p["ph"]
        far = 0.0
        for xm,pm in opp:
            if xm < x1: continue          # channel width from the line's own era only
            d = (y1+sl*(xm-x1)) - pm if nm=="R" else pm - (y1+sl*(xm-x1))
            far = max(far, d)
        if far>0:
            off = -far if nm=="R" else far
            o.append(f'<line x1="{X(a):.1f}" y1="{Y(y1+sl*(a-x1)+off):.1f}" x2="{X(b):.1f}" y2="{Y(y1+sl*(b-x1)+off):.1f}" stroke="{col}" stroke-width="1.3" stroke-dasharray="3 4" opacity=".65"/>')
    for xm,pm in p["ph"]:
        if xm>=0: o.append(f'<circle cx="{X(xm):.1f}" cy="{Y(pm):.1f}" r="2.6" fill="#9e9e9e"/>')
    for xm,pm in p["pl"]:
        if xm>=0: o.append(f'<circle cx="{X(xm):.1f}" cy="{Y(pm):.1f}" r="2.6" fill="#9e9e9e"/>')
    TAGS.sort(key=lambda z: -z[0])
    if TAGS:
        hi_, lo_ = TAGS[0][0], TAGS[-1][0]
        cl_ = p["close"]
        gap = max((hi_-lo_)/12.0, cl_*0.002) if hi_ > lo_ else cl_*0.002
        prev = None; step = 0
        for px, col, txt in TAGS:
            step = (step+1) % 4 if (prev is not None and prev-px < gap) else 0
            prev = px
            o.append("<text x='%d' y='%.1f' fill='%s' font-family='monospace' font-size='12'>%s</text>" % (W-146+step*11, Y(px)+4, col, txt))
    return f'<svg width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg">' + "".join(o) + "</svg>"

open("chart.html","w").write('<body style="margin:0;background:#121417">' + "".join(svg(p) for p in panels) + "</body>")
print("ok", [p["sym"] for p in panels])
