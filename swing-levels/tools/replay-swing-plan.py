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
# Non-ASCII notes (arrows, dashes) are escaped first so unicode_escape reads them as characters,
# not as the UTF-8 bytes it would otherwise take for Latin-1.
plan = m.group(1).encode('latin-1', 'backslashreplace').decode('unicode_escape')

DIGITS = set("0123456789")

def parse_side(s):
    out = []
    for tok in s.split(","):
        try:
            out.append(float(tok.strip()))
        except ValueError:
            pass
    return out

MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
UNIT_MS = {"d": 86400000, "w": 604800000, "m": 2629800000}

def num(x):
    """str.tonumber, for the shapes a tag can hold: None where the Pine would get na."""
    try:
        return float(x)
    except ValueError:
        return None

def parse_win(t):
    """parseWin in the Pine: "2-3w" -> (lo ms, hi ms, None, "2–3 wk"), "1w" -> (0, hi, None, "≤1 wk"),
    "2027-01-31" -> (None, None, (2027, 1, 31), "by 31 Jan"). Anything else is no window at all."""
    L = len(t)
    if L == 10 and t[4] == "-" and t[7] == "-":
        y, m, d = num(t[0:4]), num(t[5:7]), num(t[8:10])
        if None not in (y, m, d):
            return None, None, (int(y), int(m), int(d)), "by %d %s" % (int(d), MONTHS[int(m) - 1])
        return None, None, None, ""
    if L >= 2:
        u, body = t[-1], t[:-1]
        un = {"d": " d", "w": " wk"}.get(u, " mo")
        dp = body.find("-")
        a = 0.0 if dp < 0 else num(body[:dp])
        b = num(body if dp < 0 else body[dp+1:])
        ms = UNIT_MS.get(u)
        if ms and a is not None and b is not None and b > 0 and b >= a:
            f = lambda v: ("%.1f" % v).rstrip("0").rstrip(".")
            lab = ("≤" + f(b) if dp < 0 else f(a) + "–" + f(b)) + un
            return int(a * ms), int(b * ms), None, lab
    return None, None, None, ""

class Rules(list):
    """The parsed calls, as (trigger, down, target, note), with each one's window alongside in
    .wins so the tuples every check below unpacks keep their shape."""
    def __init__(self):
        super().__init__()
        self.wins, self.tags = [], []

def parse(text, ticker):
    """Mirrors the Pine loop: ^TICKER: a|b lines, TICKER: blocks of levels, bias and if-then rules."""
    me, in_block = ticker.upper(), False
    ups, dns, sr, rules = [], [], [], Rules()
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
                    rest, win, tag = "" if sp2 < 0 else r2[sp2+1:].lstrip(" "), parse_win(""), ""
                    if rest.startswith("@"):
                        sp3 = rest.find(" ")
                        tag = rest[1:] if sp3 < 0 else rest[1:sp3]
                        rest = "" if sp3 < 0 else rest[sp3+1:].lstrip(" ")
                        win = parse_win(tag)
                    rules.append((tp, f1 == "<", tg, rest))
                    rules.wins.append(win)
                    rules.tags.append(tag)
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
# Retired from this script's paste box on 6 Dec. This folder's archive is the record and must hold
# all 20 prices, in order, to the cent. Nothing here reads scalp-levels/ any more.
DOCS = pathlib.Path(__file__).resolve().parent.parent / 'docs'
ARCH = DOCS / 'tsla_swing_plan_retired_dec06.txt'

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

# --- the pasted support-and-resistance list ---
print("\nTSLA: support-and-resistance block")
for v, st, tag in sr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
check("30 levels parsed (19 panel + 4 unrated from the Mon report + 7 from the 11 Dec one)", len(sr) == 30)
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
check("11 unrated levels, none given a star rating here",
      unrated == [557.42, 498.83, 270.88, 231.16,
                  433.16, 398.12, 378.12, 348.23, 344.84, 321.46, 297.83])
# 297.83 is the Jul low as the 11 Dec commentary spoke it. The candles say 297.38, and the rule is
# that a level the user gave is entered as given, so the spoken number is the one that must survive.
check("297.83 kept as spoken, not swapped for the candle low 297.38",
      297.83 in stars and 297.38 not in stars)
# 417.83, 270.88 and 231.16 were already listed when the 11 Dec report named them again. A second
# line at the same price draws twice, so each must appear exactly once.
check("417.83, 270.88 & 231.16 each listed once",
      all(sum(1 for v, _, _ in sr if v == p) == 1 for p in (417.83, 270.88, 231.16)))
check("453.40 and 417.83 match the lines drawn on the chart",
      453.40 in stars and 417.83 in stars)
check("the label on 432.42 survives whole",
      any(t.endswith("(1% above 428.14)") for _, _, t in sr))
# 428.14 is the DAILY channel top and 428.79 was the WEEKLY one. 428.79 was retired on 11 Dec, when
# the commentary quoted the weekly channel top at 433.16, and 428.14 must not have gone with it.
check("428.14 keeps its 4 stars and 428.79 is retired, not merged into it",
      stars.get(428.14) == 4 and 428.79 not in stars)

# --- the 11 Dec retirement ---
# The 4 Dec calls and bias, 428.79 and 352.71 left the paste box on 11 Dec. The archive is the record:
# all 8 lines, verbatim, parseable back into the same 2 levels, 6 calls and bias, none still in the box.
ARCH2 = DOCS / 'tsla_plan_retired_dec11.txt'
print("\nTSLA: the 11 Dec retirement")
check("the 11 Dec archive exists", ARCH2.exists())
if ARCH2.exists():
    _arch = open(ARCH2, encoding='utf-8').read()
    _, _, asr, arules, abias = parse(_arch[_arch.index("\nTSLA:\n") + 1:], "TSLA")
    print("    archived levels: %s" % ", ".join("%.2f" % v for v, _, _ in asr))
    for tp, dn, tg, _ in arules:
        print("    archived call:   %s %.2f => %.2f" % ("<" if dn else ">", tp, tg))
    check("it holds 428.79 and 352.71, both unrated", [(v, st) for v, st, _ in asr] == [(428.79, 0), (352.71, 0)])
    check("it holds the 5 calls of 4 Dec, in order",
          [(a, b, c) for a, b, c, _ in arules] == [(404.11, True, 388.02), (388.02, True, 350.13),
           (350.13, True, 270.88), (432.42, False, 453.40), (428.79, False, 498.83)])
    check("it holds the 4 Dec bias", abias.startswith("Bearish. Path of least resistance is down"))
    _arch_lines = [l for l in _arch.split("\n") if l and not l.startswith(("(", " ", "TSLA:"))]
    check("8 lines archived, none still in the paste box",
          len(_arch_lines) == 8 and not any(l in plan for l in _arch_lines))
check("no 4 Dec call is left in the box", not any(tp in (404.11, 388.02, 350.13, 432.42, 428.79)
      for tp, _, _, _ in rules))

# --- nothing leaks between tickers ---
print("\nisolation")
leaks = [s for s in ("M", "MUU", "SPY", "TSL", "TSLAA", "SUPPORT", "MET", "METAA", "SPC", "SPCXX", "GOOG", "GOOGLL", "AMZ", "AMZNN", "TS", "TSMM", "PLT", "PLTRR", "INT", "INTCC", "AVG", "AVGOO", "AM", "AMDD", "SND", "SNDKK", "AKA", "AKAMM")
         if any(parse(plan, s)[i] for i in range(4))]
check("no other ticker picks anything up (%s)" % ", ".join(leaks) if leaks else
      "no other ticker picks anything up", not leaks)

print("\nif-then rules")
for tp, dn, tg, note in rules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:58]))
check("7 rules parsed", len(rules) == 7)
check("3 down and 4 up", sum(1 for _, d, _, _ in rules if d) == 3)
check("every rule's note survives", all(n for _, _, _, n in rules))
for tg in (378.12, 398.12, 417.83, 433.16):
    check("362.45 above leads to %.2f" % tg, (362.45, False, tg) in [(a,b,c) for a,b,c,_ in rules])
for tg in (321.46, 297.83, 270.88):
    check("344.31 below leads to %.2f" % tg, (344.31, True, tg) in [(a,b,c) for a,b,c,_ in rules])
# The two triggers draw their own dashed lines. Listed as levels too, their notes would be hidden
# under the trigger, so the 11 Dec block leaves them out.
check("neither 11 Dec trigger is also listed as a level", 362.45 not in stars and 344.31 not in stars)
# The last bias line wins, so the 11 Dec block's must be the one read.
check("bias captured, the 11 Dec one", bias.startswith("Sitting just above support"))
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
    """trigTargets in the Pine: every target at the trigger in plan order, with a time said once
    after the last of a run of targets that share it."""
    tstr = lambda tg: tg if isinstance(tg, str) else "%g" % tg
    at = [i for i, (tp, d, _, _) in enumerate(rules) if tp == px and d == dn]
    out = []
    for k, i in enumerate(at):
        lab = rules.wins[i][3]
        nxt = rules.wins[at[min(k + 1, len(at) - 1)]][3]
        out.append(tstr(rules[i][2]) + (" (%s)" % lab if lab and (k == len(at) - 1 or nxt != lab) else ""))
    return " / ".join(out)

print("\ntrigger dedupe")
drawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(mrules) if first_trig(mrules, i)]
for tp, dn in drawn:
    print("    %s %-7s =>  %s" % ("<" if dn else ">", tp, trig_targets(mrules, tp, dn)))
check("4 MSFT rules collapse to 2 drawn triggers", len(drawn) == 2)
check("448.98 draws once, not three times",
      sum(1 for tp, _ in drawn if tp == 448.98) == 1)
check("its arrow lists all three targets, the time only on the one that gives one",
      trig_targets(mrules, 448.98, True) == "428.4 / 398.01 (1–3 wk) / 350.55")
check("no target is lost in the collapse",
      sorted(float(re.sub(r" \(.*?\)", "", x)) for tp, dn in drawn
             for x in trig_targets(mrules, tp, dn).split(" / "))
      == sorted(tg for _, _, tg, _ in mrules))
# TSLA's 11 Dec rules hang off two triggers, 362.45 above with four targets and 344.31 below with
# three. Seven rules, two drawn triggers.
tdrawn = [i for i in range(len(rules)) if first_trig(rules, i)]
check("TSLA's 7 rules draw as 2 triggers", len(tdrawn) == 2)
check("362.45 lists its four targets, each time said once",
      trig_targets(rules, 362.45, False) == "378.12 (by 15 Dec) / 398.12 (by 18 Dec) / 417.83 / 433.16 (≤2 wk)")
check("344.31 lists its three targets",
      trig_targets(rules, 344.31, True) == "321.46 (by 18 Dec) / 297.83 (2–3 wk) / 270.88 (by 28 Feb)")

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
      [st for v, st, tag in usr if v == 725 and "725 & change" in tag] == [0])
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
check("bias captured", xbias.startswith("Sell signal since the week of Oct 26"))
print("    bias: " + xbias)
xdrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(xrules) if first_trig(xrules, i)]
check("4 SPCX rules collapse to 3 drawn triggers", len(xdrawn) == 3)
check("139.83 draws once and names both ends of the target area",
      trig_targets(xrules, 139.83, True) == "104.83 / 98.11 (3–5 wk)")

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
    4, "Sell signal since the week of Oct 19",
    absent=(286.36, 287.61, 294.42, 283.34, 285.39, 6.32, 248, 3355))
check("the 450s zone is kept as the word", [tg for _, _, tg, _ in grules if isinstance(tg, str)] == ["450s"])

# --- AMZN, added 6 Dec from two weekly charts and the commentary read over them ---
# 274.48 is the all-time high weekly close the commentary names without a number; public/bars/
# agrees. 307.04 is printed on the second chart and not discussed. The transcript's 1184 and 30841
# are 211.84 and 308.41, both printed on the charts.
ticker_section("AMZN", [308.41, 307.04, 281.94, 274.48, 238.79, 211.84, 198.29],
    [(238.79, True, 211.84), (238.79, True, 198.29), (281.94, False, 308.41)],
    2, "Tested the channel bottom ~2 wk ago",
    absent=(259.43, 252.33, 254.52, 4.26, 1184, 30841), collapse=(238.79, True, "211.84 / 198.29"))

# --- TSM, added 6 Dec from two weekly charts and the commentary read over them ---
# The transcript reads 384.22 and 385.46 as "3D422" and "3D546"; the charts print both. 191.44 is
# printed and not discussed. The yellow box (384.24) is the tool's channel readout and the top-left box
# (363.93, 356.34, 358.41, -17.64) its data for the last bar. No TSM candle file is here to check against.
trules = ticker_section("TSM", [456.96, 385.46, 384.22, 318.48, 290.82, 191.44],
    [(384.22, True, 318.48), (384.22, True, 290.82), (385.46, False, 456.96)],
    2, "Sellable resistance at the 384.22 channel bottom",
    absent=(384.24, 363.93, 356.34, 358.41, 17.64), collapse=(384.22, True, "318.48 (1–2 wk) / 290.82 (3–5 wk)"))

# --- PLTR, added 6 Dec from two weekly charts and the commentary read over them ---
# The mid to upper 120s is the printed 126.23-128.87; 63.40-66.12 is printed and not discussed. 127.94 is
# said once ("closing back below 127.94") and is on neither chart: entered as said, flagged. The candles
# agree with every horizontal: 209.58 the high of the week of 5 Oct (the highest weekly CLOSE is 209.05),
# 207.52 the high of 3 Nov 2025, 184.45 the low of 12 Oct, 167.13 the high of 16 Nov.
prules = ticker_section("PLTR", [209.58, 207.52, 184.45, 167.13, 147.94, 128.87, 126.23, 109.02, 66.12, 63.40],
    [(147.94, False, "low-200s"), (184.45, False, 207.52), (184.45, False, 209.58), (184.45, False, "low-200s"),
     (147.94, True, 128.87), (147.94, True, 126.23), (147.94, True, 109.02)],
    3, "Held inside 167.13–184.45",
    absent=(184.39, 176.82, 177.92, 3.85, 209.05, 127.94),
    collapse=(184.45, False, "207.52 / 209.58 (by 31 Dec) / low-200s (2–3 wk)"))
# 127.94 was said once and read as a slip for 147.94 on 6 Dec, on request: the same sentence sets up
# both downside targets from the close below 147.94. The trigger note keeps the record.
check("PLTR: the close below 147.94 names the 120s area and 109.02, each time said once",
      trig_targets(prules, 147.94, True) == "128.87 / 126.23 (2–3 wk) / 109.02 (≤2 mo)")
check("PLTR: the 109.02 call's note records the slip it was moved for",
      any(tg == 109.02 and "127.94" in n for _, _, tg, n in prules))
check("PLTR: the low 200s is kept as the words", sum(1 for _, _, tg, _ in prules if tg == "low-200s") == 2)
import json as _json
_pb = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'PLTR_weekly.json'))
def _bar(day, k):
    return _pb[k][_pb['t'].index(day)]
check("PLTR: each horizontal is the week's high or low the charts say it is",
      (_bar("2026-10-05", "h"), _bar("2025-11-03", "h"), _bar("2026-10-12", "l"), _bar("2026-11-16", "h"),
       _bar("2026-06-22", "h"), _bar("2026-02-09", "l"), _bar("2025-04-07", "l"), _bar("2025-01-13", "l"))
      == (209.58, 207.52, 184.45, 167.13, 128.87, 126.23, 66.12, 63.40))
check("PLTR: closed below 147.94 three weeks ago and back above it the week after",
      _bar("2026-11-16", "c") < 147.94 < _bar("2026-11-23", "c"))

# --- INTC, added 6 Dec from a monthly and a weekly chart and the commentary read over them ---
# The weekly chart prints "84.75 = 3/8", which settles the transcript's 847838: 84.75, not 84.78.
# 139.57 (the A-B+A wave count) and 71.69 are printed and not discussed by number. 58.18 is spoken
# ("5818") and on neither chart. The top-left box (60.19, 57.68, 58.51, -4.55) is the tool's last bar.
irules = ticker_section("INTC", [139.57, 104.37, 84.75, 71.69, 60.90, 58.18, 41.76],
    [(60.90, False, 84.75), (60.90, False, 104.37), (60.90, True, 41.76)],
    2, "Pushed through the former channel bottom last week",
    absent=(84.78, 60.19, 57.68, 58.51, 4.55, 1690, 847838, 10437, 4176, 5818),
    collapse=(60.90, False, "84.75 / 104.37 (2–3 mo)"))
_ib = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'INTC_weekly.json'))
_iw = _ib['t'].index("2026-11-30")
check("INTC: last week traded through 60.90 and closed back below it",
      _ib['h'][_iw] > 60.90 > _ib['c'][_iw])
# Recorded rather than hidden: the commentary says last week did not close above 58.18, and the
# candles close it at 58.51. The number is entered as said and its note says it is on neither chart.
check("INTC: the 58.18 discrepancy is still what the notes describe (last close 58.51)",
      _ib['c'][_iw] == 58.51)

# --- AVGO, added 6 Dec from two weekly charts and the commentary read over them ---
# Every spoken price is printed. The 251.88 call is put on 357.50, the hold below it that the
# commentary says underscores it; 357.50 also carries the close above, so two lines at one price.
arules = ticker_section("AVGO", [404.37, 394.16, 357.50, 289.96, 251.88, 234.11],
    [(357.50, True, 251.88), (357.50, False, 394.16), (357.50, False, 404.37), (289.96, True, 234.11)],
    3, "Closed below the channel bottom, now 404.37",
    absent=(328.92, 312.80, 317.18, 26.90, 29.96, 394.404),
    collapse=(357.50, False, "394.16 / 404.37 (≤2 wk)"))
_ab = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'AVGO_weekly.json'))
check("AVGO: 289.96 is the low of the week of 30 Mar and 251.88 the high of the week of 16 Dec 2024",
      _ab['l'][_ab['t'].index("2026-03-30")] == 289.96 and _ab['h'][_ab['t'].index("2024-12-16")] == 251.88)

# --- AMD, added 6 Dec from three weekly charts and the commentary read over them ---
# 382.61 is garbled four ways in the transcript and printed on the charts. The yellow boxes (379.00,
# 382.61, 1.0541; 304.92) are the tool's channel readouts and the top-left box (466.00, 441.35, 451.14,
# -39.29) its last bar. 267.07 is printed; the candles have that week's high a cent higher, at 267.08.
mdrules = ticker_section("AMD", [633.46, 606.00, 514.29, 382.61, 267.07],
    [(382.61, False, 514.29), (514.29, False, 606.00), (514.29, False, 633.46), (382.61, True, 267.07)],
    3, "Tested the channel bottom ~2 wk ago",
    absent=(379.00, 1.0541, 304.92, 466.00, 441.35, 451.14, 39.29, 267.08, 38261, 3261, 38.261, 51429, 63346),
    collapse=(514.29, False, "606 / 633.46 (3–5 wk)"))
_mb = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'AMD_weekly.json'))
_mh = max(range(len(_mb['t'])), key=lambda i: _mb['h'][i])
check("AMD: 606.00 is the low of the week that made the high (the low of the high)",
      _mb['l'][_mh] == 606.00 and _mb['t'][_mh] == "2026-10-05")
check("AMD: 267.07 sits a cent under the week of 27 Oct 2025's high, as the notes say",
      _mb['h'][_mb['t'].index("2025-10-27")] == 267.08)

# --- the paste fits in one Pine string ---
# TradingView caps a string at 40,960 characters. Counted both as the source writes it (each \n two
# characters) and as the string holds it, so whichever way the compiler counts, the default fits.
_pm = re.search(r'planText\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"', src)
_praw = _pm.group(1) if _pm else ""
# The notes carry arrows and dashes, each one character but three UTF-8 bytes, so the byte count is
# checked too in case the limit is ever applied to bytes.
_pbytes = len(_praw.encode('utf-8'))
print("\npaste size: %d characters as written, %d as held, %d UTF-8 bytes as written"
      % (len(_praw), len(plan), _pbytes))
check("the default paste is under 40,960 characters both ways", 0 < len(plan) <= len(_praw) < 40960)
check("and under 40,960 even counted in UTF-8 bytes", _pbytes < 40960)

# --- the notes are in short form ---
# tools/shorten-notes.py wrote every ticker's notes with symbols. A block pasted since in longhand
# fails here until the tool is run over it, so the style holds without anyone remembering it.
import importlib.util
_spec = importlib.util.spec_from_file_location("shorten_notes", pathlib.Path(__file__).resolve().parent / "shorten-notes.py")
_sn = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_sn)
_short = _sn.shorten(plan)
_left = [ln for ln, sh in zip(plan.split("\n"), _short.split("\n")) if ln != sh]
for ln in _left[:5]:
    print("    longhand: " + ln[:100])
check("the notes are already short: tools/shorten-notes.py would change nothing", not _left)

# --- SNDK, added 8 Dec from the user's daily chart of 4 Dec ---
# Eight levels are the user's, entered as given. 106.48, 78.25 and 67.02 were read off the volume and
# added the same day on the user's request, and their notes say so. The calls are Claude's, drawn from
# the levels, the candles and the volume, since no commentary came with the chart, and they carry no
# time. The other volume prices (the 72 to 81 base as a range, the 66.62 low) stay out.
SNDK_USER = (126.99, 121.02, 110.28, 101.04, 100.44, 99.25, 91.10, 88.22)
SNDK_VOL = (106.48, 78.25, 67.02)
snrules = ticker_section("SNDK", [126.99, 121.02, 110.28, 106.48, 101.04, 100.44, 99.25, 91.10, 88.22, 78.25, 67.02],
    [(101.04, False, 110.28), (110.28, False, 121.02), (121.02, False, 126.99), (99.25, True, 88.22),
     (88.22, True, 78.25), (78.25, True, 67.02)],
    6, "Back under the 99.25–101.04 pivot zone",
    absent=(77.0, 78.0, 77.95, 66.62, 126.38, 121.00, 100.50, 88.28, 72.0, 81.0))
_, _, _snl, _, _ = parse(plan, "SNDK")
check("SNDK: the three volume levels, and only they, say they were added from the volume",
      all(("From the volume" in lab) == (v in SNDK_VOL) for v, _, lab in _snl))
_sb = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'SNDK_daily.json'))
_sd = lambda d, k: _sb[k][_sb['t'].index(d)]
check("SNDK: 126.99 is the close of 29 Jul to the cent", _sd("2026-07-29", 'c') == 126.99)
check("SNDK: 121.02 and 100.44 are the 5 Nov high and low within six cents (121.00, 100.50)",
      round(abs(_sd("2026-11-05", 'h') - 121.02), 2) <= 0.06 and round(abs(_sd("2026-11-05", 'l') - 100.44), 2) <= 0.06)
check("SNDK: 101.04 sits under the 3 Dec close that fired the call above it (101.12)",
      _sd("2026-12-02", 'c') < 101.04 < _sd("2026-12-03", 'c'))
check("SNDK: every call's target is one of the block's levels",
      all(tg in SNDK_USER + SNDK_VOL for _, _, tg, _ in snrules))
check("SNDK: 106.48 is the 4 Dec high and 67.02 the 25 Nov low",
      _sd("2026-12-04", 'h') == 106.48 and _sd("2026-11-25", 'l') == 67.02)
check("SNDK: 78.25 is the 20 Nov low, the candle price at the volume point of control",
      _sd("2026-11-20", 'l') == 78.25)

# --- AKAM, added 8 Dec from a trade plan the user sent ---
# The entry, the stop and the first target are the plan's, entered as given. The user asked for
# targets that fit the chart, so its 136.33 (no level on it) gave way to the 131.08 July high and its
# 147.69 to 147.71, the 8 May close two cents above. The rest are candle prints, checked by hand
# against Yahoo's daily candles of 8 Dec: AKAM is not in the ledger, so public/bars has no file to
# replay them against. The calls are Claude's and carry no time.
AKAM_PLAN = (124.97, 113.61, 102.25)
akrules = ticker_section("AKAM", [147.71, 131.08, 128.46, 124.97, 113.61, 108.84, 104.07, 102.25, 100.77, 93.53],
    [(113.61, False, 124.97), (124.97, False, 131.08), (131.08, False, 147.71), (102.25, True, 93.53)],
    4, "Up 47% from the 77.37 low",
    absent=(136.33, 147.69, 103.95, 110.66, 113.62, 113.94, 125.23, 77.37))
_, _, _akl, _, _ = parse(plan, "AKAM")
check("AKAM: the plan's three prices, and only they, say they are from the plan",
      all(("from the plan" in lab) == (v in AKAM_PLAN) for v, _, lab in _akl))
check("AKAM: every call's target is one of the block's levels",
      all(tg in [v for v, _, _ in _akl] for _, _, tg, _ in akrules))
check("AKAM: the long's targets rise from the entry and the stop sits under it",
      113.61 < 124.97 < 131.08 < 147.71 and 102.25 < 108.84 < 113.61)

# --- the time each call gives itself, from its @ tag ---
# Entered from the words of each call. A tag that does not parse draws nothing in the Pine rather
# than a wrong box, so the danger is a silent typo: every tag must come back as a window, and the
# window must be the one the words say. Calls that name no time carry no tag.
print("\ntime windows")
WINDOWS = {
    "TSLA":  {(362.45, False, 378.12): "by 15 Dec",
              (362.45, False, 398.12): "by 18 Dec", (362.45, False, 417.83): "≤2 wk",
              (362.45, False, 433.16): "≤2 wk", (344.31, True, 321.46): "by 18 Dec",
              (344.31, True, 297.83): "2–3 wk", (344.31, True, 270.88): "by 28 Feb"},
    "MSFT":  {(448.98, True, 398.01): "1–3 wk", (495.90, False): "1–5 wk"},
    "META":  {(640.70, False): "≤1 wk"},
    "MU":    {(720.69, False): "≤1 wk", (786.26, False): "2–3 wk", (538.38, True): "3–5 wk"},
    "SPCX":  {(139.83, True): "3–5 wk", (141.87, False): "by 31 Jan"},
    "GOOGL": {(295.14, True): "2–5 wk", (295.14, False): "2–3 wk", (252.48, True): "2–3 mo",
              (335.55, False): "2–5 mo"},
    "AMZN":  {(281.94, False): "3–5 wk"},
    "TSM":   {(384.22, True, 318.48): "1–2 wk", (384.22, True, 290.82): "3–5 wk", (385.46, False): "1–2 mo"},
    "PLTR":  {(147.94, False): "1–2 mo", (184.45, False, 207.52): "by 31 Dec", (184.45, False, 209.58): "by 31 Dec",
              (184.45, False, "low-200s"): "2–3 wk", (147.94, True, 128.87): "2–3 wk",
              (147.94, True, 126.23): "2–3 wk", (147.94, True, 109.02): "≤2 mo"},
    "INTC":  {(60.90, False): "2–3 mo"},
    "AVGO":  {(357.50, True): "1–2 mo", (357.50, False): "≤2 wk", (289.96, True): "2–3 wk"},
    "AMD":   {(382.61, False): "1–2 wk", (514.29, False): "3–5 wk", (382.61, True): "3–5 wk"},
}
ntag = 0
for tk, want in WINDOWS.items():
    rr = parse(plan, tk)[3]
    got = {}
    for (tp, dn, tg, note), win, tag in zip(rr, rr.wins, rr.tags):
        if tag:
            ntag += 1
            check("%s %s %s: the tag @%s parses" % (tk, "<" if dn else ">", tp, tag), win[3] != "")
        check("%s %s %s: no @ left in the note" % (tk, "<" if dn else ">", tp), "@" not in note)
        key3, key2 = (tp, dn, tg), (tp, dn)
        exp = want.get(key3, want.get(key2, "")) if key3 in want or not any(
            k[:2] == key2 and len(k) == 3 for k in want) else want.get(key3, "")
        check("%s %s %s => %s: %s" % (tk, "<" if dn else ">", tp, tg, exp or "no time named"),
              win[3] == exp)
check("41 tags in the plan, each one entered on purpose", ntag == 41)
spcx = parse(plan, "SPCX")[3]
by = [w[2] for w in spcx.wins if w[2]]
check("SPCX's by-the-end-of-January call is a deadline of 31 Jan 2027", by == [(2027, 1, 31)])
check("a window is measured in calendar time: 3-5 weeks is 21 to 35 days",
      parse_win("3-5w")[:2] == (21 * 86400000, 35 * 86400000))
check("a single number is an upper bound, opening at the fire", parse_win("1w")[:2] == (0, 604800000))
check("a month is 30.44 days", parse_win("2-3m")[0] == int(2 * 2629800000))
for bad in ("3-5x", "5-3w", "w", "0w", "2027-13-x1"):
    check("a mistyped tag @%s is no window, not a guessed one" % bad, parse_win(bad)[3] == "")
pine_w = re.search(r'winFrom\s*=\s*input\.time\(timestamp\("([^"]+)"\)', src)
check("clocks start from 30 Nov 2026, the week these calls were made",
      bool(pine_w) and pine_w.group(1).startswith("30 Nov 2026"))
check("a fire is clocked from the bar's close, not its open",
      "int fc = na(time_close) ? time : time_close" in src and "rgFire.set(j, fc)" in src)

# --- ticks for the minor list levels ---
# The draw loop in the Pine, mirrored: a list level that is also a trigger draws as the trigger; a
# rated level under srFullStars is a short tick beside its label; everything else is a full line.
# An unrated level (a dash) keeps its full line, since no grade was given and none is assumed here.
print("\nticks for minor levels")
fs = re.search(r'srFullStars\s*=\s*input\.int\((\d+)', src)
FULL = int(fs.group(1)) if fs else None
check("full-width lines start at 2 stars", FULL == 2)
def split_levels(tk):
    _, _, lv, rr, _ = parse(plan, tk)
    trig = {tp for tp, _, _, _ in rr}
    tick = [v for v, st, _ in lv if v not in trig and 0 < st < FULL]
    line = [v for v, st, _ in lv if v not in trig and not 0 < st < FULL]
    return tick, line, sorted(trig, reverse=True)
tick, full, trig = split_levels("TSLA")
print("    TSLA full lines: %s\n    TSLA triggers:   %s\n    TSLA ticks:      %s" % (full, trig, tick))
check("TSLA: the two **** containments keep full lines", 428.14 in full and 417.83 in full)
check("TSLA: all 16 single-star minors become ticks, none is a trigger since 11 Dec",
      tick == [453.40, 445.27, 440.22, 435.52, 432.42, 410.65, 407.46, 404.11, 397.45, 394.22,
               388.02, 377.58, 372.50, 368.27, 359.86, 354.02])
check("TSLA: the *** weekly containment draws full", 350.13 in full)
check("TSLA: the 11 unrated report levels are not made ticks",
      all(v in full for v in (557.42, 498.83, 270.88, 231.16, 433.16, 398.12, 378.12, 348.23,
                              344.84, 321.46, 297.83)))
for tk in ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AVGO", "AMD", "SNDK", "AKAM"):
    check("%s: every level unrated, so no tick and no line lost" % tk, split_levels(tk)[0] == [])

# --- time windows on the chart ---
# The box sits out in the future, where the long note of the level under it ran straight through
# any text it carried (SPCX's 104.83 on the 1h, 6 Dec). So the box is a plain shape and its words
# go on the label at the target's price, in the right-hand column where labels are kept apart. The
# dotted line from the bar that fired is gone too: that bar has its arrow, and the diagonal read
# as one more trendline.
print("\ntime windows on the chart")
wb = src[src.index("// ── Time windows"):src.index("// Published support and resistance")]
bx = wb[wb.index("box.new("):]
bx = bx[:bx.index("))")]
check("a window box carries no text", "text" not in bx)
check("no line joins the box to the bar that fired", "line.new(" not in wb and "line.new(f," not in src)
check("the window's words go on the list label and the trigger label at the target's price",
      src.count("winWords(wPx, wTxt, wTold, ") == 2)
check("a target with no row of its own still gets one", "if not wTold.get(k)" in src)
for w in ('"target hit"', '"target missed"', '"target"'):
    check("the label says %s" % w, w in wb)

# --- long labels wrap onto two or three lines ---
# wrapWords, wrapTag and the stacking in emitTags, mirrored. A long note on one line ran most of the
# way across the chart (6 Dec). Now it breaks at the spaces into lines of about labWrap characters,
# and one that would need more than labLines lines gets longer lines instead, so no word is lost.
# The stack gives each label as many rows as it has lines, so a wrapped label cannot overlap the
# next one; with every label on one line it must place them exactly where the old stacking did.
print("\nlong labels wrap")
mw = re.search(r'labWrap\s*=\s*input\.int\((\d+)', src)
ml = re.search(r'labLines\s*=\s*input\.int\((\d+)', src)
WRAP, LINES = (int(mw.group(1)) if mw else None), (int(ml.group(1)) if ml else None)
check("labels wrap at 50 characters, three lines at most", (WRAP, LINES) == (50, 3))

def wrap_words(ws, w):
    out, cur = [], ""
    for t in ws:
        if cur == "":
            cur = t
        elif t != "" and len(cur) + 1 + len(t) > w:
            out.append(cur)
            cur = t
        else:
            cur += " " + t
    if cur != "":
        out.append(cur)
    return out

def wrap_tag(lead, body, w, max_l):
    txt = lead + body
    if not (w > 0 and len(txt) > w and body != ""):
        return txt, 1
    ws = body.split(" ")
    wd = max(w - len(lead), 12)
    ls, guard = wrap_words(ws, wd), 0
    while len(ls) > max_l and guard < 60:
        wd += 4
        ls = wrap_words(ws, wd)
        guard += 1
    ind = "".join("  " if c in "0123456789" else " " for c in lead)
    return lead + ("\n" + ind).join(ls), max(len(ls), 1)

def stack(items, row):
    """items: (price, lines). Returns (price, y, lines) top to bottom, as emitTags places them."""
    order = sorted(range(len(items)), key=lambda i: -items[i][0])
    gr = [[1, items[i][1], items[i][0] + items[i][1] * row / 2] for i in order]
    merged = True
    while merged:
        merged = False
        for g in range(len(gr) - 1):
            A, B = gr[g], gr[g + 1]
            if A[2] / A[0] - A[1] * row < B[2] / B[0]:
                gr[g] = [A[0] + B[0], A[1] + B[1], A[2] + B[2] + B[0] * A[1] * row]
                del gr[g + 1]
                merged = True
                break
    out, k = [], 0
    for n, H, S in gr:
        y = S / n
        for _ in range(n):
            i = order[k]
            h = items[i][1]
            out.append((items[i][0], y - h * row / 2, h))
            y -= h * row
            k += 1
    return out

def stack_old(prices, row):
    """The stacking before wrapping: one row per label, centred on the average of its prices."""
    ps = sorted(prices, reverse=True)
    gN, gS = [1] * len(ps), list(ps)
    merged = True
    while merged:
        merged = False
        for g in range(len(gN) - 1):
            botA = gS[g] / gN[g] - (gN[g] - 1) * row / 2
            topB = gS[g + 1] / gN[g + 1] + (gN[g + 1] - 1) * row / 2
            if botA - topB < row:
                gN[g] += gN[g + 1]; gS[g] += gS[g + 1]
                del gN[g + 1], gS[g + 1]
                merged = True
                break
    out = []
    for n, S in zip(gN, gS):
        top = S / n + (n - 1) * row / 2
        out += [top - r * row for r in range(n)]
    return out

def chart_labels(tk):
    """(price, lead, body) for every label the plan draws on tk, before any call has fired."""
    _, _, lv, rr, _ = parse(plan, tk)
    trig = {tp for tp, _, _, _ in rr}
    out = []
    for v, st, lab in lv:
        if v not in trig:
            out.append((v, "%.2f  " % v, ("*" * st) + ((" " if st else "") + lab if lab else "")))
    seen = set()
    for tp, dn, _, _ in rr:
        if (tp, dn) not in seen:
            seen.add((tp, dn))
            out.append((tp, "%.2f  " % tp, ("▼" if dn else "▲") + " → " + trig_targets(rr, tp, dn)))
    return out

TICKERS = ("TSLA", "MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AVGO", "AMD", "SNDK", "AKAM")
alltags, lost, toolong, shortwrapped, overlap, moved, same = 0, [], [], [], [], [], True
for tk in TICKERS:
    labs = chart_labels(tk)
    wrapped = [(v, *wrap_tag(lead, body, WRAP, LINES)) for v, lead, body in labs]
    for (v, lead, body), (_, txt, n) in zip(labs, wrapped):
        alltags += 1
        if txt.split() != (lead + body).split():
            lost.append("%s %s" % (tk, v))
        if n > LINES:
            toolong.append("%s %s" % (tk, v))
        if len(lead + body) <= WRAP and n != 1:
            shortwrapped.append("%s %s" % (tk, v))
    med = sorted(v for v, _, _ in labs)[len(labs) // 2]
    for frac in (0.004, 0.012, 0.03):
        row = med * frac
        placed = stack([(v, n) for v, _, n in wrapped], row)
        for a, b in zip(placed, placed[1:]):
            if a[1] - a[2] * row / 2 < b[1] + b[2] * row / 2 - 1e-9 or not a[0] >= b[0]:
                overlap.append("%s %s/%s" % (tk, a[0], b[0]))
        one = stack([(v, 1) for v, _, _ in labs], row)
        if any(abs(y - z) > 1e-9 for (_, y, _), z in zip(one, stack_old([v for v, _, _ in labs], row))):
            same = False
        if frac == 0.012:
            drift = max(abs(y - v) / row for v, y, _ in placed)
            drift1 = max(abs(y - v) / row for v, y, _ in one)
            moved.append("%s %.1f→%.1f" % (tk, drift1, drift))
    if tk == "SPCX":
        print("    SPCX, as the labels now read:")
        for v, txt, n in sorted(wrapped, key=lambda r: -r[0]):
            print("      " + txt.replace("\n", "\n      "))

check("all %d labels: not a word lost or changed by the wrapping" % alltags, not lost)
check("no label takes more than %d lines" % LINES, not toolong)
check("a label of %d characters or fewer stays on one line" % WRAP, not shortwrapped)
_, t104, n104 = [w for w in [(v, *wrap_tag(l, b, WRAP, LINES)) for v, l, b in chart_labels("SPCX")] if w[0] == 104.83][0]
check("SPCX 104.83 reads on three lines, none much past %d characters" % WRAP,
      n104 == 3 and max(len(x.strip()) for x in t104.split("\n")) <= WRAP + 8)
lead, body = "225.64  ", "a" * 30 + " " + " ".join(["word"] * 60)
txt, n = wrap_tag(lead, body, WRAP, LINES)
check("a note too long for three lines gets longer lines, not a fourth", n == 3 and txt.split() == (lead + body).split())
check("a stack never prints a label over the next one, at three row heights", not overlap)
check("with every label on one line the stack places them exactly as before", same)
print("    furthest a label sits from its line, in rows (one line each → wrapped): " + ", ".join(moved))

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
check("the plan covers exactly TSLA, MSFT, META, MU, SPCX, GOOGL, AMZN, TSM, PLTR, INTC, AVGO, AMD, SNDK, AKAM",
      tks == ["TSLA", "MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AVGO", "AMD", "SNDK", "AKAM"])
mt = re.search(r'showDash = input\.bool\(.*?as shipped: ([A-Z0-9., !_]+?)\.\\n', src)
check("the settings note lists the same tickers, in the same order",
      bool(mt) and [t.strip() for t in mt.group(1).split(",")] == tks)
check("a heading with a colon is not taken for a ticker",
      plan_tickers("Support and Resistance:\nTSLA:\n1 *  x") == ["TSLA"])
check("trendlines draw on every chart by default, built from its own pivots",
      re.search(r'tlEvery = input\.bool\(true,', src) is not None and "bool tlOn = active or tlEvery" in src)
check("only the trendlines are let through: pivot tags and computed levels still need the plan",
      src.count("tlOn") == 2)
for gate, n in (("if showPiv and active", 2), ("if showTl and tlOn and", 1),
                ("useAuto   = showLv and active and", 1), ("if not active", 1)):
    check("gate present: %s (x%d)" % (gate, n), src.count(gate) == n)

print("\nRESULT:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
