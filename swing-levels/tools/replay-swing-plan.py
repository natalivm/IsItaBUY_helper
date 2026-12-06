#!/usr/bin/env python3
"""Replay of swing-levels.pine's planText parser, re-implemented from the Pine token loop.

Pasted levels are data, not drafts, so the thing worth proving is that every price survives the
round trip into the Pine string literal and back out in the right order, with the right strength.
A mis-parse here silently drops a published level, which is the one failure this project cannot
tolerate.
"""
import re, sys, pathlib

PINE = pathlib.Path(__file__).resolve().parent.parent / 'pine'
src = open(PINE / 'swing-levels.pine', encoding='utf-8').read()

m = re.search(r'planText\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"', src)
assert m, "could not find the planText default"
plan = m.group(1).encode().decode('unicode_escape')

DIGITS = set("0123456789")

def parse_side(s):
    out = []
    for tok in s.split(","):
        try:
            out.append(float(tok.strip()))
        except ValueError:
            pass
    return out

def parse(text, ticker):
    """Mirrors the Pine loop: ^TICKER: a|b lines, TICKER: blocks of levels, bias and if-then rules."""
    me, in_block = ticker.upper(), False
    ups, dns, sr, rules = [], [], [], []
    bias = ""
    for ln in text.split("\n"):
        handled = False
        bare = ln.replace("^", "")
        cp = bare.find(":")
        if cp > 0:
            tk = bare[:cp].replace(" ", "").upper()
            body = bare[cp+1:]
            handled = True
            if any(c in DIGITS for c in body):
                in_block = False
                if tk == me:
                    bs = body.replace(" ", "")
                    bp = bs.find("|")
                    ups += parse_side(bs if bp < 0 else bs[:bp])
                    dns += parse_side("" if bp < 0 else bs[bp+1:])
            else:
                in_block = (tk == me)
        if not handled and in_block:
            lead = ln.lstrip(" ")
            f1 = lead[:1]
            if lead.lower().startswith("bias "):
                bias = lead[5:]
            elif f1 in "<>":
                ap = lead.find("=>")
                if ap > 1:
                    try:
                        tp = float(lead[1:ap].replace(" ", ""))
                    except ValueError:
                        continue
                    r2 = lead[ap+2:].lstrip(" ")
                    sp2 = r2.find(" ")
                    tt = r2 if sp2 < 0 else r2[:sp2]
                    # isPrice in the Pine: only digits and points make a price. Anything else
                    # holding a digit is a zone in words ("780s-810s"), kept as written.
                    has = any(c in DIGITS for c in tt)
                    if has and all(c in "0123456789." for c in tt):
                        tg = float(tt)
                    elif has:
                        tg = tt
                    else:
                        continue
                    rules.append((tp, f1 == "<", tg, "" if sp2 < 0 else r2[sp2+1:].lstrip(" ")))
            else:
                sa, sb = ln.find("*"), ln.find("-")
                sp = sb if sa < 0 else (sa if sb < 0 else min(sa, sb))
                if sp > 0:
                    try:
                        v = float(ln[:sp].replace(" ", ""))
                    except ValueError:
                        continue
                    k, L, stars = sp, len(ln), ""
                    while k < L and ln[k] == "*":
                        stars += "*"; k += 1
                    st = len(stars)
                    if st == 0:
                        k += 1
                    while k < L and ln[k] == " ":
                        k += 1
                    lab = ln[k:] if k < L else ""
                    sr.append((v, st, lab))
    return ups, dns, sr, rules, bias


ok = True
def check(label, cond):
    global ok
    print(("  PASS  " if cond else "  FAIL  ") + label)
    ok = ok and cond

print("plan text as Pine sees it:\n  " + plan.replace("\n", "\n  ") + "\n")
ups, dns, sr, rules, bias = parse(plan, "TSLA")

# --- the retired ^TSLA swing plan ---
# Retired from this script's paste box on 6 Dec, and Scalp Levels dropped its copy the same day,
# so it is live nowhere. This folder's archive is the record and must hold all 20 prices, in
# order, to the cent. Scalp Levels' full-reset archive of that day holds a second copy; where
# that folder sits beside this one, the two are checked against each other.
DOCS = pathlib.Path(__file__).resolve().parent.parent / 'docs'
ARCH = DOCS / 'tsla_swing_plan_retired_dec06.txt'
FULL = DOCS.parent.parent / 'scalp-levels' / 'docs' / 'levels_dec06_pre_full_reset_archive.txt'

def swing_line(text):
    m = re.search(r'\^TSLA: ([0-9, ]+)\|([0-9, ]+)', text)
    if not m:
        return None
    side = lambda s: [float(x) for x in s.replace(" ", "").strip(",").split(",") if x]
    return side(m.group(1)), side(m.group(2))

print("^TSLA swing plan (retired)")
check("gone from the paste box", ups == [] and dns == [])
a = swing_line(open(ARCH, encoding='utf-8').read())
check("the archive holds a ^TSLA line", a is not None)
if a:
    check("all 20 prices, 11 up and 9 down", len(a[0]) == 11 and len(a[1]) == 9)
    print("    archived: %s | %s" % (", ".join("%g" % v for v in a[0]),
                                     ", ".join("%g" % v for v in a[1])))
if FULL.exists():
    check("Scalp Levels' full-reset archive holds the same 20, in order, to the cent",
          swing_line(open(FULL, encoding='utf-8').read()) == a)
else:
    print("  skip  Scalp Levels' full-reset archive is not beside this folder")

# --- the pasted support-and-resistance list ---
print("\nTSLA: support-and-resistance block")
for v, st, tag in sr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
check("25 levels parsed (19 panel + 6 unrated from the report)", len(sr) == 25)
panel = sr[:19]
check("the 19 panel prices come first and descend, as printed",
      all(panel[i][0] > panel[i+1][0] for i in range(18)))
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in sr))
stars = {v: st for v, st, _ in sr}
check("428.14 and 417.83 carry 4 stars", stars.get(428.14) == 4 and stars.get(417.83) == 4)
check("350.13 carries 3 stars", stars.get(350.13) == 3)
check("the other 16 panel levels carry 1 star", sum(1 for _, st, _ in panel if st == 1) == 16)
unrated = [v for v, st, _ in sr if st == 0]
check("6 unrated levels, none given a star rating here",
      unrated == [557.42, 498.83, 428.79, 352.71, 270.88, 231.16])
check("453.40 and 417.83 match the lines drawn on the chart",
      453.40 in stars and 417.83 in stars)
check("the label on 432.42 survives whole",
      any(t.endswith("(1% above 428.14)") for _, _, t in sr))
# 428.14 is the DAILY channel top and 428.79 the WEEKLY one. They are two different lines that
# happen to sit 0.65 apart, so the one thing that must never happen is them collapsing into one.
check("428.14 and 428.79 both present, neither merged into the other",
      428.14 in stars and 428.79 in stars and stars[428.14] == 4 and stars[428.79] == 0)

# --- nothing leaks between tickers ---
print("\nisolation")
leaks = [s for s in ("M", "MUU", "SPY", "TSL", "TSLAA", "SUPPORT", "MET", "METAA", "SPC", "SPCXX", "GOOG", "GOOGLL", "AMZ", "AMZNN")
         if any(parse(plan, s)[i] for i in range(4))]
check("no other ticker picks anything up (%s)" % ", ".join(leaks) if leaks else
      "no other ticker picks anything up", not leaks)

print("\nif-then rules")
for tp, dn, tg, note in rules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:58]))
check("5 rules parsed", len(rules) == 5)
check("3 down and 2 up", sum(1 for _, d, _, _ in rules if d) == 3)
check("every rule's note survives", all(n for _, _, _, n in rules))
check("404.11 leads to 388.02", (404.11, True, 388.02) in [(a,b,c) for a,b,c,_ in rules])
check("388.02 leads to 350.13", (388.02, True, 350.13) in [(a,b,c) for a,b,c,_ in rules])
check("350.13 leads to 270.88", (350.13, True, 270.88) in [(a,b,c) for a,b,c,_ in rules])
check("432.42 leads to 453.40", (432.42, False, 453.40) in [(a,b,c) for a,b,c,_ in rules])
check("428.79 leads to 498.83", (428.79, False, 498.83) in [(a,b,c) for a,b,c,_ in rules])
check("bias captured", bias.startswith("Bearish"))
print("    bias: " + bias)

# --- MSFT, added 6 Dec from the Wicked Market Leaders weekly report ---
# No star-rated panel was published with it, so every level must come back unrated (0 stars).
# A level silently given a rating here would be an invented one, which is the same class of
# failure as dropping a price.
print("\nMSFT: level block")
mups, mdns, msr, mrules, mbias = parse(plan, "MSFT")
for v, st, tag in msr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
MSFT_WANT = [536.96, 495.90, 451.13, 448.98, 428.40, 398.01, 350.55, 349.67, 344.79]
check("9 levels parsed", len(msr) == 9)
check("all nine prices present, in the order published",
      [v for v, _, _ in msr] == MSFT_WANT)
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in msr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in msr))
check("every level kept its label", all(tag for _, _, tag in msr))
check("no ^MSFT one-line form leaked in", mups == [] and mdns == [])

print("\nMSFT: if-then rules")
for tp, dn, tg, note in mrules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
check("4 rules parsed", len(mrules) == 4)
check("3 down and 1 up", sum(1 for _, d, _, _ in mrules if d) == 3)
check("every rule's note survives", all(n for _, _, _, n in mrules))
for a, b, c in ((448.98, True, 428.40), (448.98, True, 398.01),
                (448.98, True, 350.55), (495.90, False, 536.96)):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in mrules])
check("bias captured", mbias.startswith("Bottom picking"))
print("    bias: " + mbias)

# --- the trigger dedupe, replayed from the Pine helpers ---
# isFirstTrig / trigTargets exist because MSFT's 448.98 carries three calls on three horizons.
# Drawn naively that is three arrows stacked on one price; the helpers draw one and list the
# targets. What must hold is that the collapse loses nothing -- every target still named.
def first_trig(rules, i):
    return not any(rules[j][0] == rules[i][0] and rules[j][1] == rules[i][1]
                   for j in range(i))
def trig_targets(rules, px, dn):
    return " / ".join(tg if isinstance(tg, str) else "%g" % tg
                      for tp, d, tg, _ in rules if tp == px and d == dn)

print("\ntrigger dedupe")
drawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(mrules) if first_trig(mrules, i)]
for tp, dn in drawn:
    print("    %s %-7s =>  %s" % ("<" if dn else ">", tp, trig_targets(mrules, tp, dn)))
check("4 MSFT rules collapse to 2 drawn triggers", len(drawn) == 2)
check("448.98 draws once, not three times",
      sum(1 for tp, _ in drawn if tp == 448.98) == 1)
check("its arrow lists all three targets",
      trig_targets(mrules, 448.98, True) == "428.4 / 398.01 / 350.55")
check("no target is lost in the collapse",
      sorted(float(x) for tp, dn in drawn
             for x in trig_targets(mrules, tp, dn).split(" / "))
      == sorted(tg for _, _, tg, _ in mrules))
# TSLA's five rules have five distinct triggers, so the helper must leave them alone.
tdrawn = [i for i in range(len(rules)) if first_trig(rules, i)]
check("TSLA's 5 rules still draw as 5 separate triggers", len(tdrawn) == 5)

# --- META, added 6 Dec from a weekly chart and the commentary read over it ---
# Like MSFT, no star panel came with it, so every level must come back unrated. Two things are
# new here: two calls share the 509.77 trigger, and the call above 679.60 names a zone in words
# ("780s-810s") rather than a price. The zone must survive as those exact words. Turned into a
# number it would be a level nobody published; dropped, the call would vanish.
print("\nMETA: level block")
eups, edns, esr, erules, ebias = parse(plan, "META")
for v, st, tag in esr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
META_WANT = [679.60, 640.70, 543.58, 509.77, 384.33, 358.61, 327]
check("7 levels parsed", len(esr) == 7)
check("all seven prices present, highest first", [v for v, _, _ in esr] == META_WANT)
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in esr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in esr))
check("every level kept its label", all(tag for _, _, tag in esr))
check("327 entered as spoken, a whole number, unrated, with its note",
      [(v, st) for v, st, tag in esr if v == 327 and "long-term support" in tag] == [(327, 0)])
check("no ^META one-line form leaked in", eups == [] and edns == [])

print("\nMETA: if-then rules")
for tp, dn, tg, note in erules:
    print("    %s %-7s =>  %-9s  %s" % ("<" if dn else ">", tp, tg, note[:54]))
check("4 rules parsed", len(erules) == 4)
check("2 down and 2 up", sum(1 for _, d, _, _ in erules if d) == 2)
check("every rule's note survives", all(n for _, _, _, n in erules))
for a, b, c in ((509.77, True, 384.33), (509.77, True, 358.61),
                (640.70, False, 679.60), (679.60, False, "780s-810s")):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in erules])
check("the zone target is kept as the words, not a number",
      [tg for _, _, tg, _ in erules if isinstance(tg, str)] == ["780s-810s"])
check("bias captured", ebias.startswith("Congestive"))
print("    bias: " + ebias)
edrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(erules) if first_trig(erules, i)]
check("4 META rules collapse to 3 drawn triggers", len(edrawn) == 3)
check("509.77 draws once and names both targets",
      trig_targets(erules, 509.77, True) == "384.33 / 358.61")
check("679.60 is labelled with the zone", trig_targets(erules, 679.60, False) == "780s-810s")

# --- MU, added 6 Dec from a weekly chart and the commentary read over it ---
# Unrated like MSFT and META. 487.89, the charting tool's cursor readout in the yellow box, must NOT
# appear: it is not in the commentary. 727.08 (last week's close) and 725 (the channel top, "725 and
# change", recalled from memory) are spoken, so they are entered exactly as said.
print("\nMU: level block")
uups, udns, usr, urules, ubias = parse(plan, "MU")
for v, st, tag in usr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
MU_WANT = [1255.00, 996.38, 786.26, 727.08, 725, 720.69, 691.75, 538.38, 311.49]
check("9 levels parsed", len(usr) == 9)
check("all nine prices present, highest first", [v for v, _, _ in usr] == MU_WANT)
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in usr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in usr))
check("every level kept its label", all(tag for _, _, tag in usr))
check("487.89 (cursor readout, not in the commentary) was not entered",
      all(round(v) != 488 for v, _, _ in usr)
      and all(round(x) != 488 for tp, _, tg, _ in urules for x in (tp, tg)))
check("725 entered as said, its note saying it is from memory and not exact",
      [st for v, st, tag in usr if v == 725 and "725 and change" in tag] == [0])
check("no ^MU one-line form leaked in", uups == [] and udns == [])

print("\nMU: if-then rules")
for tp, dn, tg, note in urules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
check("4 rules parsed", len(urules) == 4)
check("2 down and 2 up", sum(1 for _, d, _, _ in urules if d) == 2)
check("every rule's note survives", all(n for _, _, _, n in urules))
for a, b, c in ((720.69, False, 786.26), (786.26, False, 996.38),
                (691.75, True, 538.38), (538.38, True, 311.49)):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in urules])
check("bias captured", ubias.startswith("Tested channel support"))
print("    bias: " + ubias)
udrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(urules) if first_trig(urules, i)]
check("4 MU rules draw as 4 triggers, none sharing a price", len(udrawn) == 4)

# --- SPCX (SpaceX), from its weekly chart and the commentary read over it, added 6 Dec ---
# The commentary moves on to a second chart that was not shared; its numbers are entered as spoken.
# It gives the descending channel top twice, as 139.83 and then 149.83: both are entered as said.
# The H/L/delta box at the top left of the chart is the tool's readout for the last bar: not levels.
# Checked against public/bars/: 141.87 is the week of 23 Nov high, 185.00 the week of 15 Jun close.
print("\nSPCX: level block")
xups, xdns, xsr, xrules, xbias = parse(plan, "SPCX")
for v, st, tag in xsr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
SPCX_WANT = [225.64, 185.00, 180.97, 165.15, 149.83, 141.87, 139.83, 104.83, 98.11]
check("9 levels parsed", len(xsr) == 9)
check("all nine prices present, highest first", [v for v, _, _ in xsr] == SPCX_WANT)
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in xsr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in xsr))
check("every level kept its label", all(tag for _, _, tag in xsr))
check("both spoken channel tops are in, 149.83 noted as the second telling",
      [v for v, _, tag in xsr if v == 149.83 and "139.83" in tag] == [149.83])
check("the chart's data readout (137.68, 130.69, 132.01, 6.73) was not entered",
      all(x not in (137.68, 130.69, 132.01, 6.73) for v, _, _ in xsr for x in (v,))
      and all(x not in (137.68, 130.69, 132.01, 6.73) for tp, _, tg, _ in xrules for x in (tp, tg)))
check("no ^SPCX one-line form leaked in", xups == [] and xdns == [])

print("\nSPCX: if-then rules")
for tp, dn, tg, note in xrules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
check("4 rules parsed", len(xrules) == 4)
check("3 down and 1 up", sum(1 for _, d, _, _ in xrules if d) == 3)
check("every rule's note survives", all(n for _, _, _, n in xrules))
for a, b, c in ((165.15, True, 104.83), (139.83, True, 104.83),
                (139.83, True, 98.11), (141.87, False, 180.97)):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in xrules])
check("bias captured", xbias.startswith("Sell signal since the week of October 26"))
print("    bias: " + xbias)
xdrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(xrules) if first_trig(xrules, i)]
check("4 SPCX rules collapse to 3 drawn triggers", len(xdrawn) == 3)
check("139.83 draws once and names both ends of the target area",
      trig_targets(xrules, 139.83, True) == "104.83 / 98.11")

def ticker_section(tk, want, rules_want, drawn_n, bias_start, absent=(), collapse=None):
    print("\n%s: level block" % tk)
    ups, dns, sr, rules, bias = parse(plan, tk)
    for v, st, tag in sr:
        print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
    check("%d levels parsed" % len(want), len(sr) == len(want))
    check("every price present, highest first", [v for v, _, _ in sr] == want)
    check("every price has 2 decimals preserved",
          all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in sr))
    check("not one level was given a star rating", all(st == 0 for _, st, _ in sr))
    check("every level kept its label", all(tag for _, _, tag in sr))
    check("no ^%s one-line form leaked in" % tk, ups == [] and dns == [])
    if absent:
        check("not entered: %s" % ", ".join(str(a) for a in absent),
              all(x not in absent for v, _, _ in sr for x in (v,))
              and all(x not in absent for tp, _, tg, _ in rules for x in (tp, tg)))
    print("\n%s: if-then rules" % tk)
    for tp, dn, tg, note in rules:
        print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
    check("%d rules parsed" % len(rules_want), len(rules) == len(rules_want))
    check("every rule's note survives", all(n for _, _, _, n in rules))
    for a, b, c in rules_want:
        check("%s %s leads to %s" % ("<" if b else ">", a, c),
              (a, b, c) in [(x, y, z) for x, y, z, _ in rules])
    check("bias captured", bias.startswith(bias_start))
    print("    bias: " + bias)
    drawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(rules) if first_trig(rules, i)]
    check("%d rules draw as %d triggers" % (len(rules), drawn_n), len(drawn) == drawn_n)
    if collapse:
        px, dn, txt = collapse
        check("%s draws once and names %s" % (px, txt), trig_targets(rules, px, dn) == txt)
    return rules

# --- GOOGL, added 6 Dec from two weekly charts and the commentary read over them ---
# The charts print 363.23 and 181.70, the commentary's lower 180s. The yellow box on the first chart
# (286.36, 287.61) is the tool's channel readout and the top-left box (294.42, 283.34, 285.39, 6.32)
# its data for the last bar: neither is a level. 295.14 carries a call each way, and the call above
# 335.55 names a zone in words.
grules = ticker_section("GOOGL", [363.23, 335.55, 295.14, 252.48, 181.70],
    [(295.14, True, 252.48), (295.14, False, 335.55), (252.48, True, 181.70), (335.55, False, "450s")],
    4, "Sell signal since the week of October 19",
    absent=(286.36, 287.61, 294.42, 283.34, 285.39, 6.32, 248, 3355))
check("the 450s zone is kept as the word", [tg for _, _, tg, _ in grules if isinstance(tg, str)] == ["450s"])

# --- AMZN, added 6 Dec from two weekly charts and the commentary read over them ---
# 274.48 is the all-time high weekly close the commentary names without a number; public/bars/
# agrees. 307.04 is printed on the second chart and not discussed. The transcript's 1184 and 30841
# are 211.84 and 308.41, both printed on the charts.
ticker_section("AMZN", [308.41, 307.04, 281.94, 274.48, 238.79, 211.84, 198.29],
    [(238.79, True, 211.84), (238.79, True, 198.29), (281.94, False, 308.41)],
    2, "Tested the channel bottom a couple of weeks ago",
    absent=(259.43, 252.33, 254.52, 4.26, 1184, 30841), collapse=(238.79, True, "211.84 / 198.29"))

# --- which charts the plan covers: the dashboard's top row and the onlyPlan switch ---
# planTickers() in the Pine, mirrored: every TICKER: in order of first appearance, short names of
# ticker characters only. The note under the (i) of "Show the dashboard" in the settings is a
# constant string and cannot read the box, so it is checked here against the box instead: add a
# ticker to the plan without adding it there and this fails.
print("\ncoverage")
def plan_tickers(text):
    out = []
    for ln in text.split("\n"):
        bare = ln.replace("^", "")
        cp = bare.find(":")
        if cp > 0:
            tk = bare[:cp].replace(" ", "").upper()
            if 0 < len(tk) <= 12 and all(c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._!" for c in tk) \
                    and tk not in out:
                out.append(tk)
    return out
tks = plan_tickers(plan)
print("    plan covers: " + ", ".join(tks))
check("the plan covers exactly TSLA, MSFT, META, MU, SPCX, GOOGL, AMZN",
      tks == ["TSLA", "MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN"])
mt = re.search(r'showDash = input\.bool\(.*?as shipped: ([A-Z0-9., !_]+?)\.\\n', src)
check("the settings note lists the same tickers, in the same order",
      bool(mt) and [t.strip() for t in mt.group(1).split(",")] == tks)
check("a heading with a colon is not taken for a ticker",
      plan_tickers("Support and Resistance:\nTSLA:\n1 *  x") == ["TSLA"])
for gate, n in (("if showPiv and active", 2), ("if showTl and active and", 1),
                ("useAuto   = showLv and active and", 1), ("if not active", 1)):
    check("gate present: %s (x%d)" % (gate, n), src.count(gate) == n)

print("\nRESULT:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
