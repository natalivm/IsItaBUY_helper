# What do TODAY's four published ladders imply for u/ATR, the trigger gap and the anchor?
import json
BARS='/home/user/natalivm/isitabuy_helper/public/bars/%s_daily.json'
def atr14(d,n=14):
    h,l,c=d['h'],d['l'],d['c']
    tr=[max(h[i]-l[i],abs(h[i]-c[i-1]),abs(l[i]-c[i-1])) for i in range(1,len(c))]
    a=sum(tr[:n])/n
    for x in tr[n:]: a=(a*(n-1)+x)/n
    return a
# ticker: (breakout trig,[t1,t2,t3]), (breakdown trig,[t1,t2,t3])
LAD={
 'SPY' :((705.90,[709.29,711.64,717.84]),(703.08,[692.15,689.80,681.71])),
 'TSLA':((375.31,[378.32,381.29,386.16]),(368.75,[366.05,363.08,354.46])),
 'NVDA':((149.63,[151.86,153.82,157.00]),(144.72,[141.80,139.84,124.51])),
 'QQQ' :((620.80,[624.28,627.61,633.33]),(616.39,[610.38,607.05,600.28])),
}
print('%-5s %7s %7s %7s | %6s %6s | %5s %5s | %7s %7s %6s'%(
      'tkr','u_bull','u_bear','ATR14','u/ATR','gap_u','T1up','T1dn','centre','close','off_u'))
us,gaps,offs,t1u,t1d,t3u,t3d=[],[],[],[],[],[],[]
for t,((bt,bg),(st,sg)) in LAD.items():
    d=json.load(open(BARS%t)); a=atr14(d); c=d['c'][len(d['t'])-1]
    ub=round(bg[1]-bg[0],4); ud=round(sg[0]-sg[1],4); u=ub
    gap=(bt-st)/u; ctr=(bt+st)/2; off=(ctr-c)/u
    print('%-5s %7.2f %7.2f %7.2f | %6.4f %6.3f | %5.2f %5.2f | %7.2f %7.2f %+6.2f'%(
          t,ub,ud,a,u/a,gap,(bg[0]-bt)/u,(st-sg[0])/u,ctr,c,off))
    us.append(u/a); gaps.append(gap); offs.append(off)
    t1u.append((bg[0]-bt)/u); t1d.append((st-sg[0])/u)
    t3u.append((bg[2]-bt)/u); t3d.append((st-sg[2])/u)
med=lambda v: sorted(v)[len(v)//2] if len(v)%2 else (sorted(v)[len(v)//2-1]+sorted(v)[len(v)//2])/2
print()
print('medians today  u/ATR %.4f   gap %.2f u   anchor offset %+.2f u   T1 %.2f/%.2f   T3 %.2f/%.2f'%(
      med(us),med(gaps),med(offs),med(t1u),med(t1d),med(t3u),med(t3d)))
print('script now     u/ATR 0.1500   gap 2.30 u   anchor offset  0.00 u   T1 1.20/1.20   T3 4.20/5.80')
