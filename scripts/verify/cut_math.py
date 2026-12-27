"""Counts the formulas inside a line of text that are cut on a phone, over all pages of a build, also in hints, solutions, test results and guided lessons.
uv run --with playwright python scripts/verify/cut_math.py [--dist=dist] [--pages=TEXT] [--every=N] [--widths=360,390] [--jobs=1] [--shots=DIR]
cut: a part of the formula is hidden and nothing shows it. cue: it is hidden, and a faded edge says that it scrolls. broken: it takes several lines. order: its lines do not read from left to right, top to bottom."""
import collections, functools, http.server, pathlib, re, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
opt = {a[2:].split('=')[0]: a.partition('=')[2] for a in sys.argv[1:] if a.startswith('--')}; dist = opt.get('dist', 'dist'); jobs = min(3, int(opt.get('jobs', 1)))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class Server(http.server.ThreadingHTTPServer): request_queue_size = 256; daemon_threads = True; handle_error = lambda *a: None
srv = Server(('127.0.0.1', 0), functools.partial(Quiet, directory=dist)); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f'http://127.0.0.1:{srv.server_port}'
SCAN = r"""() => { window.__seen ??= new Set(); /* counted already */ const out = [];
  for (const k of document.querySelectorAll('main .katex')) {
    if (k.closest('svg, .katex-display') || !k.checkVisibility()) continue;
    const parts = [...k.querySelectorAll(':scope > .katex-html > .katex-base')].map((e) => e.getBoundingClientRect()).filter((r) => r.width); if (!parts.length) continue;
    const tex = k.querySelector('annotation')?.textContent ?? '', id = `${tex}|${k.closest('[data-ex], .gl, .quiz, .sim')?.className}|${Math.round(k.getBoundingClientRect().width)}`; if (window.__seen.has(id)) continue; window.__seen.add(id);
    const left = Math.min(...parts.map((r) => r.left)), right = Math.max(...parts.map((r) => r.right)), lines = []; let order = false;
    for (const r of parts) { const l = lines.at(-1); if (l && r.left >= l.right - 3) { l.right = r.right; l.bottom = Math.max(l.bottom, r.bottom); } else { if (l && r.bottom <= l.bottom + 2) order = true; lines.push({ right: r.right, bottom: r.bottom }); } }
    let hidden = 0, cue = false;
    for (let a = k; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX === 'visible' || !a.clientWidth) continue; const b = a.getBoundingClientRect(), h = Math.max(b.left + a.clientLeft - left, right - b.left - a.clientLeft - a.clientWidth, right - left - a.clientWidth); if (h > 3) { hidden = Math.round(h); cue = a.matches('.hides-left, .hides-right') || !!a.nextElementSibling?.matches('.scroll-cue'); break; } }
    if (!hidden && (left < -1 || right > innerWidth + 1)) hidden = Math.round(Math.max(-left, right - innerWidth));
    out.push({ tex, hidden, cue, lines: lines.length, order, n: k.closest('table') ? 'table' : k.closest('label, button') ? 'option' : k.closest('.gl') ? 'guided' : k.closest('.quiz') ? 'test' : k.closest('.sim') ? 'simulation' : k.closest('.exercise') ? 'exercise' : 'text' });
    if (hidden || lines.length > 1) k.dataset.cut = (hidden && !cue ? 'cut' : hidden ? 'cue' : 'broken') + '-' + out.at(-1).n; }
  return out; }"""
OPEN = "() => { document.querySelectorAll('main details').forEach((d) => d.open = true); document.documentElement.style.scrollBehavior = 'auto'; const s = document.createElement('style'); s.textContent = '.panel, .ex-slide, .group { display: block !important }'; document.head.append(s); document.dispatchEvent(new Event('layoutchange')); }"
CARDS = "() => { document.querySelectorAll('.exercise .ex-part').forEach((p) => { const press = (s) => { for (let i = 0; i < 9; i++) { const b = [...p.querySelectorAll(':scope > .ex-actions .btn')].find((b) => b.textContent.trim().match(s)); if (!b) return; b.click(); } }; press(/^(פתרון|פתרון מלא)$/); }); }"
HINT = "() => { let n = 0; document.querySelectorAll('.exercise .ex-actions .btn').forEach((b) => { if (/רמז/.test(b.textContent)) { b.click(); n++; } }); return n; }"
SKIP = "() => { const q = document.querySelector('.card.quiz'); if (!q || q.querySelector('.quiz-review')) return false; const b = [...q.querySelectorAll('button')].find((b) => b.textContent.trim() === 'דילוג') ?? q.querySelector('.btn-primary'); b?.click(); return !!b; }"
GUIDED = "() => { const g = document.querySelector('.gl'); if (!g || g.querySelector('.gl-take')) return false; const b = g.querySelector('.gl-next') ?? g.querySelector('.gl-intro .btn-primary, .gl-actions .btn-primary') ?? g.querySelector('.gl-help') ?? (g.querySelector('.gl-area') ? g.querySelector('.btn-primary') : g.querySelector('.gl-option')); b?.click(); return !!b; }"
work = ['/' + f.relative_to(dist).as_posix().removesuffix('index.html') for f in sorted(pathlib.Path(dist).rglob('*.html')) if not re.match(r'zz|admin|old', f.relative_to(dist).as_posix()) and opt.get('pages', '') in f.as_posix() and 'class="katex' in f.read_text(encoding='utf8')][::int(opt.get('every', 1))]
rows, lock, t0 = [], threading.Lock(), time.time()
def shard(i):
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome')
        for w in map(int, opt.get('widths', '360,390').split(',')):
            c = b.new_context(viewport={'width': w, 'height': 800}, device_scale_factor=2, reduced_motion='reduce'); shown = collections.Counter(); c.route(re.compile(r'^https?://(?!127\.0\.0\.1)'), lambda r: r.abort()); g = c.new_page(); k = 0
            for at in work[i::jobs]:
                g.goto(U + at, wait_until='load'); g.evaluate('localStorage.clear()'); g.evaluate(OPEN); g.evaluate("document.fonts.ready.then(() => 0)")
                def look():
                    nonlocal k
                    g.wait_for_timeout(80)
                    seen = g.evaluate('() => [...window.__seen ?? []]'); found = g.evaluate(SCAN)
                    if any(r['hidden'] and not r['cue'] for r in found): g.wait_for_timeout(250); g.evaluate('(s) => { window.__seen = new Set(s); }', seen); found = g.evaluate(SCAN)  # the page may still be fitting them
                    rows.extend((w, at, r) for r in found)
                    if 'shots' in opt:
                        for e in g.locator('[data-cut]').all()[:3]:
                            kind = e.get_attribute('data-cut'); shown[kind] += 1; k += 1
                            if shown[kind] > 8: continue  # a few of each kind
                            pathlib.Path(opt['shots']).mkdir(parents=True, exist_ok=True); g.evaluate(f"document.documentElement.dataset.theme = '{'light' if k % 2 else 'dark'}'"); e.scroll_into_view_if_needed(); r = e.bounding_box()
                            if r: g.screenshot(path=f"{opt['shots']}/{w}-{kind}-{i}{k:03}.png", clip={'x': 0, 'y': max(0, r['y'] - 60), 'width': w, 'height': r['height'] + 120})
                        g.evaluate("document.querySelectorAll('[data-cut]').forEach((e) => delete e.dataset.cut)")
                look()
                if '/lessons/' in at:
                    # Every island at once: scroll past all of them.
                    g.evaluate("async () => { for (const e of document.querySelectorAll('astro-island[ssr]')) { e.firstElementChild?.scrollIntoView(); await new Promise((r) => setTimeout(r, 25)); } }"); g.wait_for_timeout(120)
                    g.evaluate(CARDS)
                    for _ in range(4):
                        if not g.evaluate(HINT): break
                        g.wait_for_timeout(15)
                    look(); live = [SKIP, GUIDED]
                    for _ in range(70):
                        live = [s for s in live if g.evaluate(s)]
                        if not live: break
                        look()
                    g.evaluate("document.querySelectorAll('main details').forEach((d) => d.open = true)"); look()
            c.close()
        b.close()
with ThreadPoolExecutor(jobs) as ex: list(ex.map(shard, range(jobs)))
print(f'{len(work)} pages, {time.time() - t0:.0f} s')
for w in sorted({r[0] for r in rows}):
    m = [r[2] for r in rows if r[0] == w]; cut = [r for r in m if r['hidden'] and not r['cue']]
    print(f"{w} px: {len(m)} formulas in text, cut {len(cut)} {dict(collections.Counter(r['n'] for r in cut))}, cue {sum(bool(r['hidden'] and r['cue']) for r in m)}, broken {sum(r['lines'] > 1 for r in m)}, order {sum(r['order'] for r in m)}")
for w, at, r in [r for r in rows if r[2]['hidden'] and not r[2]['cue'] or r[2]['order']][:int(opt.get('list', 25))]: print('  ', w, at, r['n'], f"{r['hidden']}px", 'order' if r['order'] else '', r['tex'][:110])
sys.exit(any(r[2]['hidden'] and not r[2]['cue'] or r[2]['order'] for r in rows))
