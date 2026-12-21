import re, sys, pathlib

KW = set('''if else for while break continue switch to by in and or not var varip type
method export import as true false na series simple const input defval'''.split())
# bare built-ins Pine provides without a namespace
BUILTIN = set('''open high low close volume time time_close hl2 hlc3 ohlc4 hlcc4 bar_index
last_bar_index last_bar_time timenow timestamp year month weekofyear dayofmonth dayofweek hour minute second
int float bool string color line label table box array matrix map chart polyline linefill
indicator strategy library plot plotshape plotchar plotarrow plotcandle plotbar hline fill
bgcolor barcolor alertcondition alert nz na fixnan max_bars_back
dividends earnings splits
size position text shape location yloc xloc extend format display scale barmerge
plot_style currency adjustment session dayofweek math str ta array color line label table box
request syminfo timeframe barstate strategy input ticker runtime log matrix map chart
color_above color_below'''.split())
NS = set('''math str ta array color line label table box request syminfo timeframe barstate
input ticker runtime log matrix map chart session dayofweek strategy polyline linefill
barmerge size position text shape location yloc xloc extend format display scale
plot adjustment currency order alert earnings dividends splits'''.split())

for path in (sys.argv[1:] or [str(p) for p in sorted(pathlib.Path('pine').glob('*.pine'))]):
    src = open(path, encoding='utf-8').read()
    lines = src.split('\n')
    # blank out strings and comments
    clean, q = [], False
    for raw in lines:
        out, i, n = [], 0, len(raw)
        while i < n:
            c = raw[i]
            if q:
                if c == '\\': out.append('  '); i += 2; continue
                if c == '"': q = False
                out.append(' '); i += 1; continue
            if c == '"': q = True; out.append(' '); i += 1; continue
            if c == '/' and i+1 < n and raw[i+1] == '/': break
            out.append(c); i += 1
        clean.append(re.sub(r'#[0-9a-fA-F]{6,8}', '  ', ''.join(out)))
    code = '\n'.join(clean)

    declared, funcs, firstuse = {}, {}, {}
    for i, l in enumerate(clean, 1):
        for m in re.finditer(r'^\s*(?:var|varip|const|simple|series)?\s*(?:(?:int|float|bool|string|color|line|label|table|box|array<[^>]*>|matrix<[^>]*>|map<[^>]*>|[A-Z]\w*)\s+)?([a-zA-Z_]\w*)\s*(?::?=)(?!=)', l):
            declared.setdefault(m.group(1), i)
        for m in re.finditer(r'\[([^\]]+)\]\s*=(?!=)', l):           # tuple destructuring
            for nm in m.group(1).split(','):
                nm = nm.strip().split()[-1] if nm.strip() else ''
                if re.fullmatch(r'[a-zA-Z_]\w*', nm): declared.setdefault(nm, i)
        for m in re.finditer(r'^\s*for\s+(?:\[([^\]]+)\]|([a-zA-Z_]\w*))', l):
            for nm in re.findall(r'[a-zA-Z_]\w*', m.group(1) or m.group(2) or ''):
                declared.setdefault(nm, i)
        m = re.match(r'^([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*=>', l)        # function definition
        if m:
            funcs.setdefault(m.group(1), i)
            for p in m.group(2).split(','):
                nm = p.split('=')[0].strip().split()[-1] if p.strip() else ''
                if re.fullmatch(r'[a-zA-Z_]\w*', nm): declared.setdefault(nm, i)
        m = re.match(r'^type\s+([A-Z]\w*)', l)
        if m: declared.setdefault(m.group(1), i)
        if re.match(r'^\s{4,}\w', l) and not m:                        # type fields
            mm = re.match(r'^\s+(?:int|float|bool|string|color|line|label|table|box|array<[^>]*>)\s+([a-zA-Z_]\w*)', l)
            if mm: declared.setdefault(mm.group(1), i)

    # A name declared twice at the top level, which Pine refuses: "already defined" (CE10095). Added on
    # 17 Dec after a new bool fibOn met the dashboard's int fibOn and nothing here caught it.
    glob, dup = {}, []
    for i, l in enumerate(clean, 1):
        names = []
        m = re.match(r'^(?:var\s+|varip\s+|const\s+)?(?:(?:int|float|bool|string|color|line|label|table|box|array<[^>]*>|matrix<[^>]*>|map<[^>]*>|[A-Z]\w*)\s+)?([a-zA-Z_]\w*)\s*=(?!=)', l)
        if m and not re.match(r'^[a-zA-Z_]\w*\s*\(', l):
            names.append(m.group(1))
        m = re.match(r'^\[([^\]]+)\]\s*=(?!=)', l)
        if m:
            names += [nm.strip().split()[-1] for nm in m.group(1).split(',') if nm.strip()]
        for nm in names:
            if nm in glob:
                dup.append((i, nm, glob[nm]))
            else:
                glob[nm] = i

    unknown, early = {}, []
    for i, l in enumerate(clean, 1):
        body = re.sub(r'\b(?:[a-z]\w*)\s*\(', lambda m: ' '*len(m.group(0)) if m.group(0)[:-1].strip() in funcs else m.group(0), l)
        for m in re.finditer(r'(?<![.\w])([a-zA-Z_]\w*)', l):
            nm = m.group(1)
            before, after = l[:m.start()], l[m.end():]
            if before.count('(') > before.count(')') and re.match(r'\s*=(?!=)', after):
                continue   # named argument in a call
            if l[m.end():m.end()+1] == '.' or nm in KW or nm in BUILTIN or nm in NS:
                continue
            if nm in funcs:
                if i < funcs[nm]: early.append((i, nm, funcs[nm]))
                continue
            if nm in declared:
                firstuse.setdefault(nm, i); continue
            unknown.setdefault(nm, i)

    print('\n=== %s ===' % path.rsplit('/',1)[-1])
    print('  %d declarations, %d functions' % (len(declared), len(funcs)))
    if early:
        for i, nm, d in early: print('  USE-BEFORE-DEF  line %d uses %s(), defined line %d' % (i, nm, d))
    else:
        print('  every function is defined before it is used')
    if dup:
        for i, nm, d in dup: print('  ALREADY-DEFINED  line %d declares %s again, first declared line %d' % (i, nm, d))
    else:
        print('  no name declared twice at the top level')
    if unknown:
        print('  identifiers not matched to a declaration (review, many will be built-ins):')
        for nm, i in sorted(unknown.items(), key=lambda x: x[1]):
            print('      line %-5d %s' % (i, nm))
    else:
        print('  no unresolved identifiers')
