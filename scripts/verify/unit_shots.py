"""Reads units at phone and desktop width: screenshots, page overflow, console errors, formulas and tables that do not fit their box. Build first, then:
uv run --with playwright python scripts/verify/unit_shots.py [--dark] [--w=375,1280] [--no-shots] [--json file] [<lesson or unit id> ...]
No id = all units. Pictures go to shots/units. Exits with 1 when something is found. Checks the reading step only."""
import argparse, functools, http.server, json, pathlib, sys, threading
from playwright.sync_api import sync_playwright
from clipped_math import CLIPPED, line
sys.stdout.reconfigure(encoding='utf-8')
ap = argparse.ArgumentParser(); ap.add_argument('ids', nargs='*'); ap.add_argument('--dark', action='store_true'); ap.add_argument('--widths', '--w', default='375,1280'); ap.add_argument('--no-shots', action='store_true'); ap.add_argument('--json'); args = ap.parse_args()
found = []
ids = []
for a in args.ids or ['']:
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
        theme = 'dark' if args.dark else 'light'
        for w in map(int, args.widths.split(',')):
            ctx = b.new_context(viewport={'width': w, 'height': 900}, color_scheme=theme); ctx.add_init_script(f"localStorage.setItem('theme', '{theme}')"); page = ctx.new_page()
            errors = []
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text)); page.on('pageerror', lambda e: errors.append(str(e)))
            for i in ids:
                page.goto(f'http://127.0.0.1:{PORT}/lessons/{i}/#read', wait_until='networkidle')
                prose = page.locator('.unit-page .prose').first
                if not prose.is_visible(): page.get_by_text('לקרוא', exact=True).first.click()
                page.evaluate("document.querySelectorAll('.prose details').forEach(d => d.open = true)")
                for y in range(0, page.evaluate('document.documentElement.scrollHeight'), 700): page.evaluate(f'scrollTo(0,{y})'); page.wait_for_timeout(60)
                # simulations write their readouts after hydration, and Base.astro refits formulas 60 ms later
                page.evaluate('document.fonts.ready.then(() => 0)'); page.wait_for_timeout(300)
                over = page.evaluate('document.documentElement.scrollWidth - innerWidth')
                hits = [line(c) for c in prose.evaluate(CLIPPED)] + prose.evaluate("e => [...e.querySelectorAll('table, .table-wrap')].filter(t => t.scrollWidth > t.clientWidth + 4).map(t => `table, ${t.scrollWidth - t.clientWidth}px hidden: ${t.textContent.trim().replace(/\\s+/g, ' ').slice(0, 50)}`)")
                if over > 0: hits.insert(0, f'page overflow {over}px')
                hits += [f'console: {e}' for e in dict.fromkeys(errors)]
                if not args.no_shots: prose.screenshot(path=out / f"{i.replace('/', '_')}-{w}.png")
                for h in hits: print(w, i, h, flush=True); found.append([w, i, h])
                errors.clear()
            ctx.close()
        b.close()
finally:
    server.shutdown()
if args.json: pathlib.Path(args.json).write_text(json.dumps(found, ensure_ascii=False, indent=1), encoding='utf-8')
print('done', len(ids), 'units,', len(found), 'findings'); sys.exit(bool(found))
