#!/usr/bin/env python3
"""Static checks for the Pine sources: the mistakes this project has actually made.

There is no Pine compiler available here, so a script is pasted into TradingView to find out
whether it parses. Each check below exists because one of these cost a round trip:

  escapes      Pine string literals support only \\\\ \\" \\' \\n \\t. An unknown escape is NOT an
               error -- the docs say "the character's meaning does not change" -- so it compiles
               and silently renders as text. That is worse than a syntax error, not better.
  indent       A continuation line must be indented by a number that is NOT a multiple of 4,
               or Pine reads it as a new statement.
  balance      Unbalanced parens, usually from editing a multi-line call.
  const        table.new takes a const position; an input or ternary has to go to set_position.
  rows         A table.cell past the row count the table was built with is a runtime error.
  backloop     "for i = 0 to n - 1" counts BACKWARDS when n is 0, so it needs a size guard.
  keyword      A Pine keyword used as a name ("int by = na"): TradingView refuses it with CE10150.
               "by" read as an ordinary word for a deadline and cost a round trip.
"""
import re, sys, pathlib

paths = [pathlib.Path(a) for a in sys.argv[1:]] or \
        sorted((pathlib.Path(__file__).resolve().parent.parent / 'pine').glob('*.pine'))
bad = 0

def strip(line, in_str):
    """Blank out string literals and comments; return (code, still_in_string). Pine has no
    multi-line strings, so in_str is only carried to notice an unterminated one."""
    out, i, n, q = [], 0, len(line), in_str
    while i < n:
        c = line[i]
        if q:
            if c == '\\':
                out.append('  '); i += 2; continue
            if c == '"':
                q = False
            out.append(' '); i += 1; continue
        if c == '"':
            q = True; out.append(' '); i += 1; continue
        if c == '/' and i + 1 < n and line[i+1] == '/':
            break
        out.append(c); i += 1
    return ''.join(out), q

for path in paths:
    src = open(path, encoding='utf-8').read()
    lines = src.split('\n')
    errs, notes = [], []

    # --- escapes -------------------------------------------------------------------------
    # Only inside string literals: a backslash in a // comment is prose and means nothing to
    # Pine. Scanning the raw source flagged the comments that explain this very bug.
    q, lit_lines = False, []
    for i, raw in enumerate(lines, 1):
        j, L = 0, len(raw)
        while j < L:
            c = raw[j]
            if q:
                if c == '\\':
                    lit_lines.append((i, raw[j:j+2])); j += 2; continue
                if c == '"':
                    q = False
                j += 1; continue
            if c == '"':
                q = True; j += 1; continue
            if c == '/' and j + 1 < L and raw[j+1] == '/':
                break
            j += 1
        q = q and False if not q else q
    for ln, esc in lit_lines:
        if esc[1:2] not in ('n', 't', '\\', '"', "'"):
            errs.append('%d: \\%s is not a Pine escape -- it compiles, then renders as text '
                        '(supported: \\\\ \\" \\\' \\n \\t)' % (ln, esc[1:2]))

    # --- balance, indentation ------------------------------------------------------------
    depth, q, cont_ok, cont_n = 0, False, 0, 0
    for i, raw in enumerate(lines, 1):
        code, q = strip(raw, q)
        if q:
            errs.append('%d: string literal not closed on its own line' % i)
            q = False
        stripped = raw.strip()
        if stripped and not stripped.startswith('//'):
            ind = len(raw) - len(raw.lstrip(' '))
            if depth > 0:                       # continuation of the line(s) above
                cont_n += 1
                if ind % 4 == 0:
                    errs.append('%d: continuation indented %d (a multiple of 4) -- Pine will '
                                'read it as a new statement' % (i, ind))
                else:
                    cont_ok += 1
            elif ind % 4:
                errs.append('%d: statement indented %d, not a multiple of 4' % (i, ind))
        depth += code.count('(') - code.count(')')
        depth += code.count('[') - code.count(']')
        if depth < 0:
            errs.append('%d: closing bracket with nothing open' % i); depth = 0
    if depth:
        errs.append('EOF: %d bracket(s) left open' % depth)

    # --- keywords used as names ----------------------------------------------------------
    # A declaration, reassignment, tuple slot, loop variable or function parameter named after a
    # keyword. Read off the code with strings and comments blanked, so prose never trips it.
    KEYWORDS = {'and', 'or', 'not', 'if', 'else', 'for', 'to', 'by', 'in', 'while', 'break',
                'continue', 'switch', 'var', 'varip', 'import', 'export', 'method', 'type',
                'enum', 'true', 'false', 'na', 'series', 'simple', 'const'}
    q = False
    for i, raw in enumerate(lines, 1):
        code, q = strip(raw, q)
        names = re.findall(r'(?:^|[\s\[,(])([A-Za-z_]\w*)\s*(?::=|=(?![=>]))', code)
        for grp in re.findall(r'\[([^\]]*)\]\s*=(?![=>])', code):
            names += [n.strip().split()[-1] for n in grp.split(',') if n.strip()]
        m = re.match(r'^\s*for\s+(?:\[([^\]]*)\]|([A-Za-z_]\w*))', code)
        if m:
            names += re.findall(r'[A-Za-z_]\w*', m.group(1) or m.group(2))
        m = re.match(r'^(?:method\s+)?[A-Za-z_]\w*\s*\(([^)]*)\)\s*=>', code)
        if m:
            names += [p.split('=')[0].strip().split()[-1] for p in m.group(1).split(',') if p.strip()]
        for n in names:
            if n in KEYWORDS:
                errs.append('%d: "%s" is a Pine keyword and cannot be a variable or function name '
                            '(CE10150)' % (i, n))

    # --- table.new position must be const ------------------------------------------------
    for m in re.finditer(r'table\.new\(\s*([^,]+),', src):
        arg = m.group(1).strip()
        if not re.fullmatch(r'position\.\w+', arg):
            errs.append('%d: table.new position "%s" is not const -- use position.X then '
                        'table.set_position' % (src[:m.start()].count('\n') + 1, arg))

    # --- table rows ----------------------------------------------------------------------
    for m in re.finditer(r'(\w+)\s*=\s*table\.new\([^,]+,\s*(\d+)\s*,\s*(\d+)', src):
        var, cols, rows = m.group(1), int(m.group(2)), int(m.group(3))
        used = [int(x) for x in re.findall(r'%s\.cell\(\s*\d+\s*,\s*(\d+)' % var, src)]
        used += [int(x) for x in re.findall(r'dRow\(\s*%s\s*,\s*(\d+)' % var, src)]
        if used and max(used) >= rows:
            errs.append('table %s built with %d rows but row %d is written'
                        % (var, rows, max(used)))
        notes.append('table %s: %d cols x %d rows, highest row written %s'
                     % (var, cols, rows, max(used) if used else 'none'))

    # --- backwards for-loops -------------------------------------------------------------
    # "for i = 0 to n - 1" runs i = 0, -1, ... when n is 0. A guard is any ENCLOSING if that
    # compares the bound to a number, so walk out through the scopes rather than peeking a
    # fixed number of lines back -- the guard is often at the top of the function.
    for m in re.finditer(r'^([ ]*)for\s+\w+\s*=\s*0\s+to\s+([^\n]*?)\s*-\s*1\s*$', src, re.M):
        ln    = src[:m.start()].count('\n') + 1
        indent, bound = len(m.group(1)), m.group(2).strip()
        names = set(re.findall(r'[A-Za-z_]\w*', bound)) - {'size', 'int', 'math', 'min', 'max'}
        guard, d = None, indent
        for j in range(ln - 2, -1, -1):          # walk outward through enclosing scopes
            s = lines[j]
            if not s.strip() or s.strip().startswith('//'):
                continue
            k = len(s) - len(s.lstrip(' '))
            if k >= d:
                continue
            d = k
            if re.match(r'\s*(if|while)\b', s) and any(
                    re.search(r'\b%s\b\s*(\.size\(\))?\s*[<>=!]' % re.escape(nm), s) or
                    re.search(r'[<>]\s*\b%s\b' % re.escape(nm), s) for nm in names):
                guard = j + 1
                break
            if k == 0:
                break
        (notes if guard else errs).append(
            '%d: for .. to %s - 1 %s' % (ln, bound,
                'guarded by line %d' % guard if guard else 'has NO size guard'))

    print('%s  --  %d continuation line(s), %d correctly off-grid' % (path.name, cont_n, cont_ok))
    for s in notes:
        print('   note  ' + s)
    for s in errs:
        print('   FAIL  ' + s)
    if not errs:
        print('   ok')
    bad += len(errs)

sys.exit(1 if bad else 0)
