"""Does every point of an answer option belong to that option? KaTeX draws fractions with tall transparent boxes,
which used to lie over the option above and take its clicks. Build first, then:
uv run --with playwright python scripts/verify/option_clicks.py [only: practice quiz quick exam triage]
Samples a grid over each option at 340, 390 and 1280 px. Exits with 1 if a point lands on something else."""
import collections, functools, http.server, json, pathlib, sys, threading
from playwright.sync_api import sync_playwright
WIDTHS = (340, 390, 1280)
GRID = """() => {
  const out = {options: 0, fractions: 0, points: 0, bad: []}, own = '.ex-options label, .triage-opt';
  for (const o of document.querySelectorAll(own)) {
    if (!o.getClientRects().length) continue;
    o.scrollIntoView({block: 'center', behavior: 'instant'});
    const r = o.getBoundingClientRect(), frac = !!o.querySelector('.mfrac'); out.options++; out.fractions += frac;
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 12; j++) {
      const x = r.left + 3 + (r.width - 6) * i / 20, y = r.top + 3 + (r.height - 6) * j / 12;
      if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
      const hit = document.elementFromPoint(x, y); out.points++;
      if (hit?.closest(own) !== o) { out.bad.push(`"${o.textContent.trim().slice(0, 30)}" gets <${hit?.tagName} ${hit?.getAttribute('class')}> of "${hit?.closest(own)?.textContent.trim().slice(0, 30) ?? 'no option'}"`); }
    }
  }
  return out; }"""
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory='dist'))
threading.Thread(target=server.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{server.server_port}'
want = sys.argv[1:] or ['practice', 'quiz', 'quick', 'exam', 'triage']
units = sorted(f.relative_to('dist/lessons').parent.as_posix() for f in pathlib.Path('dist/lessons').glob('*/*/*/index.html'))
total = collections.defaultdict(collections.Counter); shown = collections.Counter()
def look(page, name, where):
    if not page.evaluate("[...document.querySelectorAll('.ex-options label, .triage-opt')].some(o => o.getClientRects().length)"): return
    for w in WIDTHS:
        page.set_viewport_size({'width': w, 'height': 900}); page.wait_for_timeout(60)
        r = page.evaluate(GRID); t = total[name, w]
        t.update(options=r['options'], fractions=r['fractions'], points=r['points'], bad=len(r['bad']), pages=bool(r['bad']))
        if r['bad'] and shown[name] < 4: shown[name] += 1; print(f"  {name} {w} {where}: {len(r['bad'])} points, e.g. {r['bad'][0]}")
skip = lambda box: box.get_by_role('button', name='דילוג', exact=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome'); page = b.new_page(viewport={'width': 390, 'height': 900}); page.emulate_media(reduced_motion='reduce')
    if 'practice' in want:                                        # ExerciseCard: every exercise of every unit, all shown at once
        for u in units:
            page.goto(f'{U}/lessons/{u}/#practice', wait_until='load')
            page.add_style_tag(content='.panel, .ex-slide { display: block !important }'); look(page, 'practice', u)
    if 'quiz' in want:                                            # UnitQuiz: every question, reached by skipping
        for u in units:
            page.goto(f'{U}/lessons/{u}/#quiz', wait_until='networkidle')
            box = page.locator('#quiz')
            if not box.count(): continue
            box.locator('astro-island:not([ssr])').first.wait_for(); box.locator('button').first.click()
            while True:
                box.locator('h3').first.wait_for()
                if not skip(box).count(): break
                look(page, 'quiz', u); skip(box).click()
    if 'quick' in want:
        page.goto(f'{U}/practice/', wait_until='networkidle'); page.goto(f'{U}/practice/?quick=1', wait_until='networkidle')
        for t in [o.get_attribute('value') for o in page.locator('.quick select option').all()][1:]:
            page.goto(f'{U}/practice/?quick=1&topic={t}', wait_until='networkidle')
            for _ in range(40): look(page, 'quick', t); skip(page).click()
    if 'exam' in want:                                            # ExamSimulator: every question of every exam
        page.goto(f'{U}/exam/', wait_until='networkidle'); n = page.locator('.exam-list li').count()
        for e in range(n):
            page.evaluate("localStorage.removeItem('bagrut572:exam')"); page.goto(f'{U}/exam/', wait_until='networkidle')
            page.locator('.exam-list li').nth(e).get_by_role('button').first.click(); page.wait_for_timeout(200)
            for q in range(1, 6):
                page.evaluate("q => { const s = JSON.parse(localStorage['bagrut572:exam']); sessionStorage.keep = JSON.stringify({...s, current: q}); }", q)
                page.goto(f'{U}/404.html'); page.evaluate("localStorage['bagrut572:exam'] = sessionStorage.keep"); page.goto(f'{U}/exam/', wait_until='networkidle')
                look(page, 'exam', f'exam {e + 1} question {q}')
    if 'triage' in want:                                          # its options hold no fractions today, so one is put into each
        page.goto(f'{U}/lessons/{units[0]}/')
        html = next(h for h in (page.goto(f'{U}/lessons/{u}/') and page.evaluate("[...document.querySelectorAll('.prose .katex, .ex-options .katex')].find(k => k.querySelector('.mfrac') && !k.closest('.katex-display'))?.outerHTML") for u in units) if h)
        for seed in 'abcdef':
            page.goto(f'{U}/triage/?seed={seed}', wait_until='networkidle'); page.locator('.btn-big').click(); page.locator('.triage-opt').first.wait_for()
            for i in range(10):
                look(page, 'triage', f'seed {seed}')
                page.evaluate("h => document.querySelectorAll('.triage-opt-text').forEach(t => { const s = document.createElement('i'); s.className = 'probe'; s.innerHTML = h; t.append(s); })", html); look(page, 'triage+fraction', f'seed {seed}')
                page.evaluate("document.querySelectorAll('.probe').forEach(s => s.remove())")
                page.locator('.triage-opt').first.click(); page.locator('.triage-feedback-actions button').click()
    b.close()
server.shutdown()
for (name, w), t in total.items(): print(f"{name:16}{w:5}  options {t['options']:5}  with a fraction {t['fractions']:4}  points {t['points']:7}  wrong {t['bad']:5} on {t['pages']} screens")
bad = sum(t['bad'] for t in total.values()); print('FAIL' if bad else 'ok'); sys.exit(bool(bad))
