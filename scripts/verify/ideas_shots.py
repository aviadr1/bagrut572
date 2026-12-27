"""Screenshots of idea pages. Build first, then: uv run --with playwright python scripts/verify/ideas_shots.py [--dark] [--port=4631] <idea id or topic> ..."""
import sys, subprocess, time, pathlib, urllib.request
from playwright.sync_api import sync_playwright
args = [a for a in sys.argv[1:] if not a.startswith('--')]
port = next((int(a[7:]) for a in sys.argv if a.startswith('--port=')), 4631)
ids = []
for a in args:
    root = pathlib.Path('src/content/ideas')
    if a == 'index': ids.append('')
    elif (root / a).is_dir() or '/' not in a: ids += [a] * (root / f'{a}.mdx').exists() + [f'{a}/{p.stem}' for p in sorted((root / a).glob('*.mdx'))]
    else: ids.append(a)
out = pathlib.Path('shots/ideas'); out.mkdir(parents=True, exist_ok=True)
server = subprocess.Popen([sys.executable, '-c', f"import http.server as h,functools;h.ThreadingHTTPServer(('127.0.0.1',{port}),functools.partial(h.SimpleHTTPRequestHandler,directory='dist')).serve_forever()"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    time.sleep(1.5)
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome')
        for w in (390, 1280):
            page = b.new_page(viewport={'width': w, 'height': 900}, color_scheme='dark' if '--dark' in sys.argv else 'light')
            errors = []
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text)); page.on('pageerror', lambda e: errors.append(str(e)))
            for i in ids:
                page.goto(f'http://127.0.0.1:{port}/ideas/{i}/'.replace('//', '/').replace('http:/', 'http://'), wait_until='load')
                h = page.evaluate('document.documentElement.scrollHeight')
                for y in range(0, h, 700): page.evaluate(f'scrollTo(0,{y})'); page.wait_for_timeout(40)
                page.evaluate('scrollTo(0,0)'); page.wait_for_timeout(150)
                over = page.evaluate('document.documentElement.scrollWidth - innerWidth')
                wide = page.evaluate("[...document.querySelectorAll('.katex-display')].filter(k=>k.scrollWidth>k.clientWidth+2).map(k=>k.textContent.slice(0,40))")
                page.screenshot(path=out / f"{i.replace('/', '_') or 'index'}-{w}.png", full_page=True)
                if over > 0 or errors or wide: print(w, i, 'overflow', over, 'wide', wide, errors)
                errors.clear()
        b.close()
finally:
    server.terminate()
print('done', len(ids))
