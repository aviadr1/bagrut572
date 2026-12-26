"""Do the formulas of the simulations fit at every setting? Visits every built page that embeds a simulation, moves all sliders to both ends,
presses every button and checkbox, drags every handle, and after each change looks for formulas cut by their box (clipped_math.py).
Also checks that axes named n have whole ticks only. Build first, then:
uv run --with playwright python scripts/verify/sim_fit.py [--widths 360,390,1280] [--light] [--only Name,Name] [--pages text,text] [--part i/n]"""
import argparse, functools, http.server, pathlib, re, sys, threading
from playwright.sync_api import sync_playwright
from clipped_math import CLIPPED, line
sys.stdout.reconfigure(encoding='utf-8')
ap = argparse.ArgumentParser(); ap.add_argument('--widths', default='360,390,1280'); ap.add_argument('--light', action='store_true'); ap.add_argument('--only', default=''); ap.add_argument('--pages', default=''); ap.add_argument('--part', default='0/1'); args = ap.parse_args()
only = set(filter(None, args.only.split(',')))
pages = []
for f in sorted(pathlib.Path('dist').rglob('*.html')):
    names = set(re.findall(r'data-sim="(\w+)"', f.read_text(encoding='utf-8')))
    url = '/' + f.relative_to('dist').as_posix().removesuffix('index.html')
    if names and (not only or names & only) and (not args.pages or any(p in url for p in args.pages.split(','))): pages.append(url)
part, parts = map(int, args.part.split('/')); pages = pages[part::parts]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory='dist')); threading.Thread(target=server.serve_forever, daemon=True).start()
seen = {}; sims = 0; checks = 0
TICKS = "e => [...e.querySelectorAll('.sim-plot svg')].filter(v => v.querySelector('.sim-axis-name text')?.textContent === 'n').flatMap(v => [...v.querySelectorAll('.sim-tick text')].filter(t => t.getAttribute('text-anchor') === 'middle' && t.textContent.includes('.')).map(t => t.textContent))"
def check(page, s, w, url, name, when):
    global checks; checks += 1
    page.wait_for_timeout(100)  # Base.astro refits formulas 60 ms after a change
    for c in s.evaluate(CLIPPED):
        key = (w, url, name, re.sub(r'[-\d.]+', '#', c['tex']))
        if key not in seen or seen[key][0] < c['hidden']: seen[key] = (c['hidden'], when, line(c))
    for t in s.evaluate(TICKS): seen[(w, url, name, 'tick')] = (0, when, f'fraction on the n axis: {t}')
def ends(page, s, w, url, name, tag):
    for k in ('Home', 'End'):
        for i in range(s.locator('input[type=range]').count()):
            s.locator('input[type=range]').nth(i).press(k); check(page, s, w, url, name, f'{tag}, slider {i + 1} {k}')
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel='chrome')
        for w in map(int, args.widths.split(',')):
            theme = 'light' if args.light else 'dark'; ctx = b.new_context(viewport={'width': w, 'height': 900}, color_scheme=theme, reduced_motion='reduce'); ctx.add_init_script(f"localStorage.setItem('theme', '{theme}')"); page = ctx.new_page()
            for url in pages:
                page.goto(f'http://127.0.0.1:{server.server_port}{url}' + ('#read' if '/lessons/' in url else '')); page.wait_for_timeout(300)
                page.evaluate("document.documentElement.style.scrollBehavior = 'auto'")
                for i in range(page.locator('[data-sim]').count()):
                    s = page.locator('[data-sim]').nth(i); name = s.get_attribute('data-sim')
                    if only and name not in only: continue
                    if not s.is_visible():
                        page.evaluate("n => { location.hash = n }", name); page.wait_for_timeout(200)
                        page.evaluate("document.querySelectorAll('main details').forEach(d => d.open = true)"); page.wait_for_timeout(200)
                        if not s.is_visible(): print('not visible', w, url, name); continue
                    s.scroll_into_view_if_needed(); page.wait_for_function('n => document.querySelectorAll("[data-sim]")[n].dataset.ready', arg=i, timeout=8000); page.evaluate('document.fonts.ready.then(() => 0)'); sims += 1
                    check(page, s, w, url, name, 'start')
                    for h in range(s.locator('[data-handle]').count()):
                        for keys in (['ArrowRight'] * 7 + ['ArrowUp'] * 3, ['ArrowLeft'] * 13 + ['ArrowDown'] * 9):
                            if h >= s.locator('[data-handle]').count(): break
                            for k in keys: s.locator('[data-handle]').nth(h).press(k)
                            check(page, s, w, url, name, f'handle {h + 1}')
                    ends(page, s, w, url, name, 'start')
                    for j in range(s.locator('input[type=checkbox]').count()): s.locator('input[type=checkbox]').nth(j).click(); ends(page, s, w, url, name, f'checkbox {j + 1}')
                    j = 0
                    while j < s.locator('button').count() and j < 40:
                        t = s.locator('button').nth(j); chip = 'chip' in (t.get_attribute('class') or ''); label = (t.get_attribute('aria-label') or t.inner_text())[:20].replace('\n', ' '); j += 1
                        if t.is_disabled(): continue
                        t.evaluate('b => b.click()'); check(page, s, w, url, name, f'button {label}')
                        if chip: ends(page, s, w, url, name, f'button {label}')
            ctx.close()
        b.close()
finally: server.shutdown()
for (w, url, name, _), (hidden, when, text) in sorted(seen.items(), key=lambda x: (x[0][2], x[0][1], x[0][0])): print(name, w, url, f'[{when}]', text)
print('done', len(pages), 'pages,', sims, 'simulations,', checks, 'checks,', len(seen), 'findings'); sys.exit(bool(seen))
