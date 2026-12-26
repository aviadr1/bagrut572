"""Screenshots of the reading step of units. Build first, then:
uv run --with playwright python scripts/verify/unit_shots.py [--dark] [--w=375,1280] <lesson or unit id> ...   (pictures in shots/units)"""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright
ids = []
WIDTHS = [int(w) for a in sys.argv if a.startswith('--w=') for w in a[4:].split(',')] or [375, 1280]  # 375: the narrowest common phone
for a in [a for a in sys.argv[1:] if not a.startswith('--')]:
    d = pathlib.Path('src/content/lessons') / a
    ids += [f.relative_to('src/content/lessons').with_suffix('').as_posix() for f in sorted(d.rglob('*.mdx')) if len(f.relative_to('src/content/lessons').parts) == 3] if d.is_dir() else [a]
out = pathlib.Path('shots/units'); out.mkdir(parents=True, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
# in this process and on a free port, so that parallel clones never see each other's build
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory='dist'))
threading.Thread(target=server.serve_forever, daemon=True).start()
PORT = server.server_port
try:
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome')
        for w in WIDTHS:
            page = b.new_page(viewport={'width': w, 'height': 900}, color_scheme='dark' if '--dark' in sys.argv else 'light')
            errors = []
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text)); page.on('pageerror', lambda e: errors.append(str(e)))
            for i in ids:
                page.goto(f'http://127.0.0.1:{PORT}/lessons/{i}/#read', wait_until='networkidle')
                prose = page.locator('.unit-page .prose').first
                if not prose.is_visible(): page.get_by_text('לקרוא', exact=True).first.click()
                page.evaluate("document.querySelectorAll('.prose details').forEach(d => d.open = true)")
                for y in range(0, page.evaluate('document.documentElement.scrollHeight'), 700): page.evaluate(f'scrollTo(0,{y})'); page.wait_for_timeout(60)
                over = page.evaluate('document.documentElement.scrollWidth - innerWidth')
                wide = page.evaluate("[...document.querySelectorAll('.prose .katex-display, .prose table')].filter(k => k.scrollWidth > k.clientWidth + 2).map(k => k.textContent.slice(0, 50)).concat([...document.querySelectorAll('.prose .katex')].filter(k => !k.closest('.katex-display, svg, table')).filter(k => { const a = k.getBoundingClientRect(), b = k.closest('p, li, summary, .prose').getBoundingClientRect(); return a.left < b.left - 2 || a.right > b.right + 2 || (k.clientWidth && k.scrollWidth > k.clientWidth + 3); }).map(k => 'inline ' + k.textContent.slice(0, 50)))")
                prose.screenshot(path=out / f"{i.replace('/', '_')}-{w}.png")
                if over > 0 or errors or wide: print(w, i, 'overflow', over, 'wide', wide, errors)
                errors.clear()
        b.close()
finally:
    server.shutdown()
print('done', len(ids))
