"""Look at the formula pages. Build first, then: uv run --with playwright python scripts/verify/formulas_shots.py [--dark] [slug ...]
Reports overflow, cut formulas, console errors and labels that collide in a figure. Pictures in shots/formulas."""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright
slugs = [a for a in sys.argv[1:] if not a.startswith('--')] or [''] + sorted(p.stem for p in pathlib.Path('src/content/formulas').glob('*.mdx'))
out = pathlib.Path('shots/formulas'); out.mkdir(parents=True, exist_ok=True)
CHECK = r"""() => {
  const bad = [], over = document.documentElement.scrollWidth - innerWidth;
  if (over > 0) bad.push('page overflow ' + over);
  for (const k of document.querySelectorAll('.prose .katex-display, .says .katex-display')) if (k.scrollWidth > k.clientWidth + 2) bad.push('wide ' + k.textContent.slice(0, 50));
  for (const k of document.querySelectorAll('.prose .math-scroll')) bad.push('wide inline ' + k.textContent.slice(0, 40));
  document.querySelectorAll('.fig-f svg, .drawing svg').forEach((s, i) => {
    const t = [...s.querySelectorAll('text')].map((e) => [e.textContent, e.getBoundingClientRect()]), b = s.getBoundingClientRect();
    t.forEach(([x, r], j) => {
      if (r.left < b.left - 6 || r.right > b.right + 6 || r.top < b.top - 6 || r.bottom > b.bottom + 6) bad.push(`fig ${i}: "${x}" outside`);
      t.slice(j + 1).forEach(([y, q]) => { const w = Math.min(r.right, q.right) - Math.max(r.left, q.left), h = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top); if (w > 2 && h > 6) bad.push(`fig ${i}: "${x}" on "${y}"`); });
    });
  });
  return bad; }"""
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 4640), functools.partial(Quiet, directory='dist'))
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome')
        for w in (390, 1280):
            page = b.new_page(viewport={'width': w, 'height': 900}); errors = []
            page.add_init_script(f"localStorage.setItem('theme', '{'dark' if '--dark' in sys.argv else 'light'}')")
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text)); page.on('pageerror', lambda e: errors.append(str(e)))
            for s in slugs:
                page.goto(f'http://127.0.0.1:4640/formulas/{s + "/" if s else ""}', wait_until='networkidle')
                page.evaluate("document.querySelectorAll('.prose details').forEach(d => d.open = true)")
                for y in range(0, page.evaluate('document.documentElement.scrollHeight'), 600): page.evaluate(f'scrollTo(0,{y})'); page.wait_for_timeout(50)
                page.wait_for_timeout(250)
                bad = page.evaluate(CHECK) + errors; errors.clear()
                page.evaluate('scrollTo(0,0)')
                page.locator('main').screenshot(path=out / f"{s or 'index'}-{w}.png")
                if bad: print(w, s, bad)
        b.close()
finally:
    server.shutdown()
print('done', len(slugs))
