#!/usr/bin/env python3
"""Build docs/swing-levels.html: the Swing Levels source with a Copy button, for publishing.

Run from scalp-levels/ after any edit to pine/swing-levels.pine or its README, then republish the
page. The sources are embedded byte-exact and the round trip is checked, the same way
build_page.py does it for the Scalp Indicators page.

    python3 tools/build_swing_page.py
"""
import html, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'docs' / 'swing-levels.html'
FILES = [
    ('f0', 'pine/swing-levels.pine', 'Swing Levels',
     'Pivots tagged HH / HL / LH / LL, horizontal levels clustered from the chart\'s own pivots, '
     'trendlines with their channels, and pasted support-and-resistance lists with their if-then '
     'triggers and the dashboard. Price labels sit in one column, number first.'),
    ('f1', 'pine/README-swing-levels.md', 'README',
     'How each part works, what was checked, and the known limits. Not needed in TradingView.'),
]


def embed(src, is_code):
    out = []
    for line in src.split('\n'):
        e = html.escape(line, quote=True)
        if is_code and line.strip().startswith('//'):
            e = '<span class="c">%s</span>' % e
        out.append(e)
    return '\n'.join(out)


def card(fid, path, title, desc):
    src = (ROOT / path).read_text(encoding='utf-8')
    name = path.rsplit('/', 1)[1]
    lines = len(src.splitlines())
    kb = len(src.encode()) / 1024
    return f'''  <article class="card">
    <div class="head">
      <div class="who">
        <h2>{html.escape(title)}</h2>
        <p class="desc">{html.escape(desc)}</p>
      </div>
      <button class="copy" data-target="{fid}" type="button">Copy</button>
    </div>
    <p class="meta"><span>{name}</span><span>{lines} lines</span><span>{kb:.1f} KB</span></p>
    <pre class="code"><code id="{fid}">{embed(src, path.endswith('.pine'))}</code></pre>
  </article>'''


try:
    rev = subprocess.run(['git', 'log', '-1', '--date=format:%d %b %Y', '--format=%h, %ad', '--', FILES[0][1]],
                         cwd=ROOT, capture_output=True, text=True).stdout.strip()
except OSError:
    rev = ''

PAGE = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Swing Levels</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap">
<style>
  /* VOICE: a utility page, quiet and exact, the sibling of the Scalp Indicators page.
     IDEA: a source listing with a Copy button, read on a phone as often as a desk.
     PICTURE: the script itself, in a scroll box under its heading.
     COLOUR and TYPE: the indicator's own teal level colour as the accent; IBM Plex Sans and Mono.
     LAYOUT: one column, one card per file, Copy on the heading row, full width on a phone. */
  :root {
    color-scheme: light dark;
    --bg: #f6f6f3; --surface: #fffffe; --fg: #1a1c1e; --muted: #5e656c; --line: #e3e3de;
    --accent: #0f766e; --accent-soft: #e3f1ef; --code-bg: #fbfbf8; --comment: #8a8f7e;
    --ok: #0f7a52; --warn: #8a5a00;
    --font-sans: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif;
    --font-mono: "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace;
  }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --bg: #131519; --surface: #1a1d22; --fg: #e7e8ea; --muted: #99a1aa; --line: #292d34;
      --accent: #4db6ac; --accent-soft: #15292a; --code-bg: #141618; --comment: #7f8775;
      --ok: #4cc38a; --warn: #e0b45a;
    }
  }
  :root[data-theme="dark"] {
    color-scheme: dark;
    --bg: #131519; --surface: #1a1d22; --fg: #e7e8ea; --muted: #99a1aa; --line: #292d34;
    --accent: #4db6ac; --accent-soft: #15292a; --code-bg: #141618; --comment: #7f8775;
    --ok: #4cc38a; --warn: #e0b45a;
  }
  :root[data-theme="light"] { color-scheme: light; }
  * { box-sizing: border-box; min-width: 0; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.5 var(--font-sans);
         padding: 36px max(16px, 4vw) 56px; overflow-x: clip; }
  .wrap { max-width: 1000px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px; }
  header h1 { font-size: 2rem; line-height: 1.05; font-weight: 600; margin: 0 0 10px; text-wrap: balance; }
  header p { margin: 0; color: var(--muted); max-width: 62ch; }
  .steps { margin: 14px 0 0; padding: 12px 16px; background: var(--accent-soft); border-radius: 8px;
           color: var(--fg); font-size: 0.875rem; }
  .steps b { font-weight: 600; }
  .card { background: var(--surface); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
  .head { display: flex; gap: 16px; align-items: flex-start; justify-content: space-between;
          flex-wrap: wrap; padding: 18px 18px 0; }
  .who { flex: 1 1 320px; }
  .head h2 { margin: 0; font-size: 1.0625rem; font-weight: 600; }
  .desc { margin: 4px 0 0; color: var(--muted); font-size: 0.875rem; max-width: 64ch; }
  .copy { flex: 0 0 auto; font: 600 0.9375rem/1 var(--font-sans); color: #fff; background: var(--accent);
          border: 0; border-radius: 8px; padding: 0 22px; min-height: 44px; min-width: 108px; cursor: pointer; }
  :root[data-theme="dark"] .copy { color: #0d1a19; }
  @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .copy { color: #0d1a19; } }
  .copy:hover { filter: brightness(1.08); }
  .copy:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
  .copy.done { background: var(--ok); }
  .copy.sel { background: var(--warn); }
  .meta { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 12px 0 0; padding: 0 18px 14px;
          color: var(--muted); font: 400 0.8125rem/1.4 var(--font-mono); font-variant-numeric: tabular-nums; }
  .note { margin: 0; padding: 0 18px 14px; font-size: 0.875rem; color: var(--warn); }
  .note:empty { display: none; }
  .code { margin: 0; border-top: 1px solid var(--line); background: var(--code-bg);
          max-height: 460px; overflow: auto; padding: 16px 18px; -webkit-overflow-scrolling: touch; }
  .code code { font: 400 0.8125rem/1.65 var(--font-mono); white-space: pre; display: block; }
  .c { color: var(--comment); }
  footer { color: var(--muted); font-size: 0.875rem; }
  @media (max-width: 600px) { .copy { width: 100%; } .code { max-height: 340px; } header h1 { font-size: 1.75rem; } }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <h1>Swing Levels</h1>
    <p>Full Pine v6 source. Tap Copy and paste it straight into TradingView.</p>
    <p class="steps"><b>Pine Editor &rarr; open Swing Levels &rarr; select all &rarr; paste &rarr; Save.</b>
       The editor should show the line count beside the file once pasted. A short paste fails in odd
       ways rather than loudly, so it is worth a glance.</p>
  </header>
%CARDS%
  <footer>Not compiled here: paste it in and send me any error TradingView raises.%REV%</footer>
</div>
<script>
{
  const note = (btn, msg) => { const n = btn.closest('.card').querySelector('.note'); if (n) n.textContent = msg; };
  const flash = (btn, label, cls, ms) => {
    btn.textContent = label; btn.classList.add(cls);
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove(cls); }, ms);
  };
  // Second route: a textarea and execCommand, which some app web views allow when the clipboard API is refused.
  const legacy = (text) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
      document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  };
  // Last route: select the whole listing so the device's own Copy works on it.
  const selectAll = (btn, code) => {
    try {
      const r = document.createRange(); r.selectNodeContents(code);
      const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      flash(btn, 'Selected', 'sel', 4000);
      note(btn, 'This app blocked copying from the page. The whole script is selected: press and hold on it and choose Copy.');
    } catch (e) { note(btn, 'Copying is blocked here. Press and hold in the listing, choose Select All, then Copy.'); }
  };
  document.querySelectorAll('.copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = document.getElementById(btn.dataset.target);
      if (!code) return;
      const text = code.textContent;
      const ok = () => { note(btn, ''); flash(btn, 'Copied', 'done', 1800); };
      const fail = () => { if (legacy(text)) ok(); else selectAll(btn, code); };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
        else fail();
      } catch (e) { fail(); }
    });
  });
}
</script>
</body>
</html>
'''

cards = '\n'.join(card(*f) for f in FILES)
# Each card gets a line for the copy fallback's instructions, empty until it is needed.
cards = cards.replace('<pre class="code">', '<p class="note" aria-live="polite"></p>\n    <pre class="code">')
page = PAGE.replace('%CARDS%', cards).replace('%REV%', f' Source as of commit {html.escape(rev)}.' if rev else '')
OUT.write_text(page, encoding='utf-8')

ok = True
for fid, path, *_ in FILES:
    m = re.search(r'<code id="%s">(.*?)</code>' % fid, page, re.S)
    back = html.unescape(re.sub(r'</?span[^>]*>', '', m.group(1)))
    same = back == (ROOT / path).read_text(encoding='utf-8')
    ok &= same
    print('  %-26s %s' % (path.rsplit('/', 1)[1], 'matches disk' if same else 'DIFFERS'))
print('  %s, %d bytes, all embeds exact: %s' % (OUT.relative_to(ROOT), len(page.encode()), ok))
