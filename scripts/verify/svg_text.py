"""Rendered size of the text in every drawing, on every built page. Fails when text is under 11 px; also lists texts of one drawing that overlap.
Build first, then: uv run --with playwright python scripts/verify/svg_text.py [--w=390,360] [part of a page path ...]
Hidden steps and closed details are opened, so every drawing that is in the built html is measured."""
import collections, concurrent.futures, pathlib, queue, sys, urllib.parse
from playwright.sync_api import sync_playwright
MIN = 11
WIDTHS = [int(w) for a in sys.argv if a.startswith('--w=') for w in a[4:].split(',')] or [390, 360]
want = [a for a in sys.argv[1:] if not a.startswith('--')]
pages = sorted(p.parent.relative_to('dist').as_posix() for p in pathlib.Path('dist').rglob('index.html') if '<text' in p.read_text('utf8'))
pages = [p for p in pages if not p.startswith('admin') and (not want or any(w in p for w in want))]
MEASURE = r"""() => {
  document.querySelectorAll('[hidden]').forEach((e) => e.removeAttribute('hidden'));
  document.querySelectorAll('details').forEach((d) => { d.open = true; });
  const out = [];
  document.querySelectorAll('svg').forEach((svg, i) => {
    const texts = [...svg.querySelectorAll('text')].filter((t) => t.getClientRects().length && t.textContent.trim() && getComputedStyle(t).visibility !== 'hidden');
    const box = svg.parentElement.closest('figure, [class]');
    const name = [...(box?.classList ?? [])].filter((c) => !c.startsWith('astro-')).join('.') || 'svg';
    const seen = texts.map((t) => {
      const m = t.getScreenCTM(), r = t.getBoundingClientRect();
      return { text: t.textContent.trim(), px: parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.b, m.d), r };
    });
    seen.forEach((t, k) => {
      if (t.px < MIN - 0.05) out.push({ kind: 'small', name, i, text: t.text, px: t.px });
      for (const o of seen.slice(k + 1)) {
        const w = Math.min(t.r.right, o.r.right) - Math.max(t.r.left, o.r.left), h = Math.min(t.r.bottom, o.r.bottom) - Math.max(t.r.top, o.r.top);
        if (w > 1 && h > Math.min(t.r.height, o.r.height) * 0.35) out.push({ kind: 'overlap', name, i, text: `${t.text} / ${o.text}`, px: h });
      }
    });
  });
  return out;
}""".replace('MIN', str(MIN))
SITE = 'http://site.test'
def serve(route):
    """Answers from dist without a server: thousands of requests would use up the free ports."""
    path = pathlib.Path('dist') / urllib.parse.unquote(urllib.parse.urlsplit(route.request.url).path).lstrip('/')
    if path.is_dir(): path /= 'index.html'
    if route.request.url.startswith(SITE) and path.is_file(): route.fulfill(path=path)
    else: route.abort()
OPEN = """() => { document.querySelectorAll('[hidden]').forEach((e) => e.removeAttribute('hidden')); document.querySelectorAll('details').forEach((d) => { d.open = true; }); }"""
def measure(jobs, found):
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome')
        tabs = {w: b.new_page(viewport={'width': w, 'height': 900}) for w in WIDTHS}
        for t in tabs.values(): t.route('**/*', serve)
        while True:
            try: w, path = jobs.get_nowait()
            except queue.Empty: break
            page = tabs[w]
            page.goto(f'{SITE}/{path}/', wait_until='load'); page.evaluate(OPEN)
            # interactive parts start, and take their real width, when they come into view
            y = 0
            while y < page.evaluate('document.documentElement.scrollHeight'): page.evaluate(f'scrollTo({{top: {y}, behavior: "instant"}})'); page.wait_for_timeout(50); y += 800
            page.wait_for_load_state('networkidle'); page.wait_for_timeout(200); page.evaluate(OPEN)
            page.evaluate('document.fonts.ready.then(() => 1)')
            groups = collections.defaultdict(list)
            for f in page.evaluate(MEASURE): groups[f['kind'], f['name'], f['i']].append(f)
            for (kind, name, i), fs in groups.items():
                low = f"{min(f['px'] for f in fs):.1f} px" if kind == 'small' else ''
                found.append((kind, name, path, w, f'#{i}', low, ' | '.join(f['text'] for f in fs[:6]), f'(+{len(fs) - 6})' if len(fs) > 6 else ''))
        b.close()
jobs, found = queue.Queue(), []
for w in WIDTHS:
    for path in pages: jobs.put((w, path))
with concurrent.futures.ThreadPoolExecutor(8) as pool:
    for f in [pool.submit(measure, jobs, found) for _ in range(min(8, jobs.qsize()))]: f.result()
for f in sorted(found): print(*f)
small = sum(f[0] == 'small' for f in found)
print(f'{len(pages)} pages at {WIDTHS}: {small} drawings with text under {MIN} px, {len(found) - small} with overlapping text')
sys.exit(bool(small))
