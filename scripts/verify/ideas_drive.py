"""Drives every interactive moment of the given idea pages at 390 and 360 px and checks every state: each guess, five places of each slider, each button, the arrow keys on each handle.
Fails on: a script error, sideways overflow, svg text under 11 px, svg texts that overlap, NaN, two guesses with the same reply, a formula or a word cut off in a table cell or wider than its box.
Build first, then: uv run --with playwright python scripts/verify/ideas_drive.py [--light] [--port=4650] exp-log/01-exponential ...
Before and after pictures: shots/ideas/moments/<page>-<n>-a.png and -b.png"""
import functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright
ids = [a for a in sys.argv[1:] if not a.startswith('--')]
port = next((int(a[7:]) for a in sys.argv if a.startswith('--port=')), 4650)
out = pathlib.Path('shots/ideas/moments'); out.mkdir(parents=True, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Quiet, directory='dist')); threading.Thread(target=srv.serve_forever, daemon=True).start()
LOOK = r"""(s) => { const bad = []; const t = [...s.querySelectorAll('svg text')].filter((e) => e.textContent.trim() && !e.closest('.katex')).map((e) => ({ s: e.textContent, r: e.getBoundingClientRect(), px: parseFloat(getComputedStyle(e).fontSize) * (e.ownerSVGElement.getBoundingClientRect().width / e.ownerSVGElement.viewBox.baseVal.width || 1) }));
  for (const a of t) if (a.px < 10.95) bad.push(`small ${a.s} ${a.px.toFixed(1)}`);
  t.forEach((a, i) => t.slice(i + 1).forEach((b) => { const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top); if (w > 2 && h > 5) bad.push(`overlap ${a.s} | ${b.s}`); }));
  if (/NaN|undefined|Infinity/.test(s.textContent)) bad.push('NaN'); if (document.documentElement.scrollWidth > innerWidth) bad.push('overflow ' + document.documentElement.scrollWidth);
  s.querySelectorAll('.katex-html').forEach((k) => { const r = k.getBoundingClientRect(), b = s.getBoundingClientRect(); if (r.width && (r.right > b.right + 1 || r.left < b.left - 1)) bad.push('wide formula ' + k.textContent.slice(0, 30)); });
  s.querySelectorAll('.st-found :is(th, td)').forEach((c) => { const b = c.getBoundingClientRect(); c.querySelectorAll('.katex-html, .math-wide').forEach((k) => { const r = k.getBoundingClientRect(); if (r.width && (r.right > b.right + 1 || r.left < b.left - 1 || k.scrollWidth > k.clientWidth + 1 && k.clientWidth)) bad.push('cut cell ' + k.textContent.slice(0, 30)); }); if (c.scrollWidth > c.clientWidth + 1) bad.push('cut cell text ' + c.textContent.slice(0, 30)); });
  s.querySelectorAll('.math-wide').forEach((k) => { if (k.scrollWidth > k.clientWidth + 1 && !k.closest('.st-found')) bad.push('scrolling formula ' + k.textContent.slice(0, 30)); }); return bad; }"""
fails = 0
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for w in (390, 360):
        for i in ids:
            c = b.new_context(viewport={'width': w, 'height': 844}, has_touch=True, device_scale_factor=1.5, reduced_motion='reduce'); g = c.new_page(); found = {}
            g.on('pageerror', lambda e: found.setdefault(f'error {e}', 'page')); g.on('console', lambda m: m.type == 'error' and found.setdefault(m.text, 'console'))
            g.goto(f'http://127.0.0.1:{port}/ideas/{i}/', wait_until='networkidle')
            if '--light' in sys.argv: g.evaluate("document.documentElement.dataset.theme='light'")
            sims = g.locator('.prose .sim:has(.st-guess)'); n = sims.count(); states = 0
            def look(s, what):
                global fails
                g.wait_for_timeout(60)
                for x in s.evaluate(LOOK): found.setdefault(x, what)
            for k in range(n):
                s = sims.nth(k); s.scroll_into_view_if_needed(); s.locator('xpath=self::*[@data-ready]').wait_for(); g.wait_for_timeout(200); look(s, f'{k} start'); name = f"{i.replace('/', '_')}-{k + 1}"
                if w == 390: s.screenshot(path=out / f'{name}-a.png')
                guesses = s.locator('.st-guess button'); replies = []
                for j in range(guesses.count()): guesses.nth(j).tap(); look(s, f'{k} guess {j}'); states += 1; replies.append(s.locator('.st-reply').first.inner_text())
                if len(set(replies)) < len(replies): found.setdefault('two guesses get the same reply', str(k))
                ranges = s.locator('input[type=range]')
                for j in range(ranges.count()):
                    r = ranges.nth(j); lo, hi = float(r.get_attribute('min')), float(r.get_attribute('max')); step = float(r.get_attribute('step') or 1)
                    for q in (0, .25, .5, .75, 1): r.fill(f'{lo + round((hi - lo) * q / step) * step:.6g}'); look(s, f'{k} slider {j} at {q}'); states += 1
                h = s.locator('.sim-handle')
                for j in range(h.count()):
                    for key in ('ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown'):
                        h.nth(j).focus()
                        for _ in range(6): g.keyboard.press(key)
                        look(s, f'{k} handle {j} {key}'); states += 1
                chips = s.locator('.sim-panel button, .sim-stage button:not(.st-guess button)')
                for j in range(chips.count()):
                    if j < chips.count(): chips.nth(j).tap(); look(s, f'{k} button {j}'); states += 1
                g.wait_for_timeout(300); print(w, i, k, s.locator('.st-reply').first.inner_text().replace('\n', ' ')[:110])
                if w == 390: s.screenshot(path=out / f'{name}-b.png')
            fails += len(found); print(w, i, f'{n} moments, {states} states,', 'BAD' if found else 'ok', found or '', flush=True); c.close()
    b.close()
sys.exit(1 if fails else 0)
