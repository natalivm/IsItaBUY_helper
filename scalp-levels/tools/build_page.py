# Re-embed the three source files into the published page, byte-exact, and verify the round trip.
import io, re, html

PAGE_IN  = '/root/.claude/projects/-home-user/eed23cd7-c71d-5453-95e7-f4394e709ec5/tool-results/artifact-22fb8041-1795098629-da97.html'
PAGE_OUT = '/home/user/scalp-indicators.html'
FILES = [('f0','/home/user/scalp-levels.pine'),
         ('f1','/home/user/mean-reversion.pine'),
         ('f2','/home/user/README-mean-reversion.md')]

def embed(src, is_code):
    out = []
    for line in src.split('\n'):
        e = html.escape(line, quote=True).replace("'", '&#x27;')
        if is_code and line.strip().startswith('//'):
            e = '<span class="c">%s</span>' % e
        out.append(e)
    return '\n'.join(out)

try:
    page = io.open(PAGE_OUT, encoding='utf-8').read()
except FileNotFoundError:
    page = io.open(PAGE_IN, encoding='utf-8').read()

for fid, path in FILES:
    src = io.open(path, encoding='utf-8').read()
    body = embed(src, path.endswith('.pine'))
    pat = re.compile(r'(<code id="%s">).*?(</code>)' % fid, re.S)
    assert pat.search(page), fid
    page = pat.sub(lambda m: m.group(1) + body + m.group(2), page, count=1)
    name = path.rsplit('/', 1)[1]
    lines = src.count('\n') + 1
    kb = len(src.encode()) / 1024
    page = re.sub(r'(<span>%s</span>)<span>[0-9]+ lines</span><span>[0-9.]+ KB</span>' % re.escape(name),
                  r'\g<1><span>%d lines</span><span>%.1f KB</span>' % (lines, kb), page, count=1)

io.open(PAGE_OUT, 'w', encoding='utf-8').write(page)

# round trip: pull each block back out and compare with disk
ok = True
for fid, path in FILES:
    m = re.search(r'<code id="%s">(.*?)</code>' % fid, page, re.S)
    back = html.unescape(re.sub(r'</?span[^>]*>', '', m.group(1)))
    disk = io.open(path, encoding='utf-8').read()
    same = back == disk or back + '\n' == disk
    ok &= same
    print('  %-28s %s' % (path.rsplit('/',1)[1], 'matches disk' if same else 'DIFFERS'))
print('  page %d bytes — all embeds exact: %s' % (len(page.encode()), ok))
