"""Uses every activity of the site as a student does, with a real mouse at 1280 px and a real finger at 390 px, and fails when something does not react.
Build first, then: uv run --with playwright python scripts/verify/student.py [parts] [--pages=TEXT] [--mode=mouse|touch] [--channel=msedge] [--base=https://...] [--jobs=3] [--port=4644] [--real] [--shots=DIR: a picture of every failure]
Parts (default: all): sims guided practice quiz tools (the pages in TOOLS, in both courses). --pages keeps only the addresses that contain TEXT, for example --pages=g10-trig/ after writing that topic.
Exercises and tests press what really lies under the finger, but only every 12th page is pressed with real input; --real does it everywhere.
FAIL: an island that does not start, a script error, a missing file, a control that is covered or does nothing, a finger on a point that scrolls the page.
look: worth a look by a person, for example a point that moves alone while nothing else in the drawing changes, or a change that happens outside the screen."""
import collections, functools, http.server, pathlib, re, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf-8')
opt = {a[2:].split('=')[0]: a.partition('=')[2] for a in sys.argv[1:] if a.startswith('--')}
parts = [a for a in sys.argv[1:] if not a.startswith('--')] or ['sims', 'guided', 'practice', 'quiz', 'tools']
jobs = min(3, int(opt.get('jobs', 3)))

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class Server(http.server.ThreadingHTTPServer): allow_reuse_address = False; request_queue_size = 256; daemon_threads = True; handle_error = lambda *a: None  # a browser that leaves a page drops its requests
base = opt.get('base', '').rstrip('/')
if not base:
    srv = Server(('127.0.0.1', int(opt.get('port', 0))), functools.partial(Quiet, directory='dist')); threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_port}'

# What is on each page comes from the build in dist, also when --base points at the live site.
MARK = {'sims': 'data-sim="', 'guided': 'gl-intro', 'practice': '"ex-slide"', 'quiz': 'class="card quiz"'}
TOOLS = ['', 'topics/', 'topics/g10-trig/', 'topics/complex/', 'practice/', 'exam/', 'triage/', 'mistakes/', 'plan/', 'formulas/', 'cheatsheets/', 'simulations/', 'map/', 'exam-map/', 'videos/', 'resources/', 'ideas/']
work = [('tools', f'/{t}{course}') for t in TOOLS for course in ('?course=572', '?course=g10-4') if 'tools' in parts and opt.get('pages', '') in f'/{t}' and pathlib.Path('dist', t, 'index.html').exists()]
for f in sorted(pathlib.Path('dist').rglob('*.html')):
    at = f.relative_to('dist').as_posix().removesuffix('index.html')
    if at.startswith(('zz/', 'admin', 'old')) or opt.get('pages', '') not in '/' + at: continue
    html = f.read_text(encoding='utf8')
    work += [(part, '/' + at) for part in parts if part in MARK and MARK[part] in html]

HELP = r"""(() => { const W = window.__w = {};
  const own = (e) => { let s = e.tagName; if (e.closest('svg')) { for (const a of e.attributes) if (!/^(aria|data|class|tabindex)/.test(a.name)) s += `|${a.value}`; } else s += `|${e.getAttribute('aria-pressed')}|${e.className}|${e.value ?? ''}|${e.checked ?? ''}|${e.open ?? ''}`; for (const n of e.childNodes) if (n.nodeType === 3) s += `|${n.data}`; return s; };
  /* Everything a student can see in `box`, as text. `not` is the control in the hand, `view` keeps only what is on the screen. */
  W.sig = (box, not, view) => { const o = [JSON.stringify(document.documentElement.dataset)]; for (const e of box.querySelectorAll('*')) { if (not?.contains(e) || e.closest('.sim-cue, .katex-mathml, .visually-hidden')) continue; if (view) { const r = e.getBoundingClientRect(); if (r.bottom < 70 || r.top > innerHeight - 10 || !r.width && !r.height) continue; } o.push(own(e)); } return o.join('\n'); };
  W.shown = (e) => !!e.getClientRects().length && e.checkVisibility({ visibilityProperty: true, contentVisibilityAuto: false });
  W.all = (box, sel) => [...box.querySelectorAll(sel)].filter(W.shown);
  /* Brings the n-th control to the middle and says where to press and what is really there. */
  W.aim = (box, sel, n, grip) => { const e = W.all(box, sel)[n]; if (!e) return null; const t = grip ? e.querySelector(grip) ?? e : (/checkbox|radio/.test(e.type) && e.closest('label')) || e;
    let r = t.getBoundingClientRect(); if (r.top < 130 || r.bottom > innerHeight - 90) { t.scrollIntoView({ block: 'center', behavior: 'instant' }); r = t.getBoundingClientRect(); }
    let x = r.left + r.width / 2, y = r.top + r.height / 2, hit = document.elementFromPoint(x, y); W.now = e;
    if (hit?.closest('.sim-plot') && !e.closest('.sim-plot')) { /* under the drawing that stays in view on a phone: the student scrolls a little more */ scrollBy({ top: y - innerHeight * .8, behavior: 'instant' }); r = t.getBoundingClientRect(); y = r.top + r.height / 2; hit = document.elementFromPoint(x, y); } W.box = box;
    return { x, y, w: r.width, h: r.height, left: r.left, ok: !!hit && ((grip ? e : t).contains(hit) || !!hit.closest('label')?.contains(e)), hit: hit ? `${hit.tagName}.${hit.getAttribute('class') ?? ''} "${(hit.closest('[data-handle]')?.dataset.handle ?? hit.textContent).trim().slice(0, 25)}"` : 'nothing', name: (e.dataset.handle ?? e.getAttribute('aria-label') ?? (e.closest('label') ?? e).textContent).trim().slice(0, 30), idle: e.disabled || ['pressed', 'disabled', 'current', 'selected'].some((a) => (e.getAttribute('aria-' + a) ?? 'false') !== 'false'), value: e.value }; };
  W.keep = (not) => { W.not = not ? W.now.closest(not) : null; W.a = W.sig(W.box, W.not); W.v = W.sig(W.box, W.not, true); W.s = W.sig(W.now); W.y = scrollY; W.h = document.documentElement.scrollHeight; W.frame = W.now.closest('.sim-slider, .sim-plot, .gl-order') ?? W.now; W.t = W.frame.getBoundingClientRect().top; };
  /* A quick press: goes to whatever really lies under the finger, so a covered control stays untouched. */
  W.tap = (box, sel, n) => { const a = W.aim(box, sel, n); if (!a) return null; W.keep(); const hit = document.elementFromPoint(a.x, a.y); if (hit) { const f = hit.closest('input[type=text], textarea'); f ? f.focus() : hit.closest('svg') ? hit.dispatchEvent(new MouseEvent('click', { bubbles: true })) : hit.click(); } return a; };
  W.diff = () => ({ any: W.sig(W.box, W.not) !== W.a, seen: W.sig(W.box, W.not, true) !== W.v, self: W.sig(W.now) !== W.s, /* When a line appears above, the browser moves the scroll place by itself and nothing jumps: that is not a scroll. */ scrolled: document.documentElement.scrollHeight === W.h ? Math.round(scrollY - W.y) : 0, jumped: Math.round(Math.abs(W.frame.getBoundingClientRect().top - W.t)), bad: /NaN|undefined|Infinity/.test(W.box.textContent) });
  addEventListener('DOMContentLoaded', () => { document.documentElement.style.scrollBehavior = 'auto'; });
})()"""

class Student:
    def __init__(self, page, touch, note):
        self.g, self.touch, self.note = page, touch, note; self.count = collections.Counter(); self.real = True
        self.cdp = page.context.new_cdp_session(page) if touch else None
    def finger(self, kind, x=0, y=0): self.cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [] if kind == 'touchEnd' else [{'x': x, 'y': y}]})
    def press(self, x, y): self.g.touchscreen.tap(x, y) if self.touch else self.g.mouse.click(x, y)
    def down(self, x, y):
        if self.touch: self.finger('touchStart', x, y)
        else: self.g.mouse.move(x, y); self.g.mouse.down()
    def move(self, x0, y0, x, y, n=4):
        for i in range(1, n + 1):
            u, v = x0 + (x - x0) * i / n, y0 + (y - y0) * i / n
            if self.touch: self.finger('touchMove', u, v)
            else: self.g.mouse.move(u, v)
    def up(self): self.finger('touchEnd') if self.touch else self.g.mouse.up()
    def rest(self): self.touch and self.g.wait_for_timeout(400)  # Chrome drops a tap that follows a finger drag at once
    def aim(self, box, sel, n=0, grip=None): return box.evaluate('(b, [s, n, g]) => __w.aim(b, s, n, g)', [sel, n, grip])
    def diff(self, ms=0, want='any'):
        """Waits up to ms for a change (animations, effects)."""
        end = time.time() + ms / 1000
        if ms:
            d = self.g.evaluate('() => new Promise((r) => setTimeout(() => r(__w.diff())))')
            if d[want]: return d
        while True:
            d = self.g.evaluate('() => new Promise((r) => requestAnimationFrame(() => setTimeout(() => r(__w.diff()))))')
            if d[want] or time.time() > end: return d
            self.g.wait_for_timeout(40)
    def keep(self, own=None): self.g.evaluate('(o) => __w.keep(o)', own)
    def size(self, box, sel): return box.evaluate('(b, s) => __w.all(b, s).length', sel)

    def points(self, box, where):
        """Every draggable point and every solid that turns."""
        for n in range(self.size(box, '.sim-handle')):
            a = self.aim(box, '.sim-handle', n, 'circle'); self.count['points'] += 1
            if not a: continue
            other = not a['ok'] and a['hit'].startswith('circle')  # a neighbouring point: fine when the press still goes to this one
            if not a['ok'] and not other: self.note('FAIL', where, f"point {a['name']} is covered by {a['hit']}")
            self.keep('.sim-handle'); self.down(a['x'], a['y']); any_, seen, self_, slid, jump = False, False, False, 0, 0; x, y = a['x'], a['y']
            for dx, dy in ((38, -30), (-45, 25), (0, -55), (0, 50), (60, 0), (-60, 0)):
                self.move(x, y, a['x'] + dx, a['y'] + dy); x, y = a['x'] + dx, a['y'] + dy; d = self.diff(); any_ |= d['any']; seen |= d['seen']; self_ |= d['self']; slid = max(slid, abs(d['scrolled'])); jump = max(jump, d['jumped'])
                if d['bad']: self.note('FAIL', where, f"point {a['name']}: NaN or undefined on the screen")
            self.up()
            if not any_ and not self_: self.note('FAIL', where, f"point {a['name']} does not move")
            elif other and not self_: self.note('FAIL', where, f"point {a['name']} cannot be taken: {a['hit']} is over it")
            elif not any_: self.note('look', where, f"point {a['name']} moves and nothing else changes")
            elif not seen: self.note('look', where, f"point {a['name']} changes only what is outside the screen")
            if self.touch and slid > 2: self.note('FAIL', where, f"a finger on point {a['name']} scrolls the page by {slid}")
            if jump > 6: self.note('look', where, f"the drawing jumps by {jump} while point {a['name']} is dragged")
            if not self.touch:
                self.count['points by keyboard'] += 1; ok = False
                self.aim(box, '.sim-handle', n); self.g.evaluate('() => __w.now.focus({ preventScroll: true })'); self.keep()
                for k in ('ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowLeft', 'ArrowDown', 'ArrowDown'):
                    self.g.keyboard.press(k); ok = ok or self.diff()['any']
                    if ok: break
                if not ok: self.note('FAIL', where, f"arrow keys do nothing on point {a['name']}")
        self.rest()
        for n in range(self.size(box, '.sim-orbit')):
            a = self.aim(box, '.sim-orbit', n); self.count['turning drawings'] += 1
            spot = box.evaluate("(b, n) => { const r = __w.all(b, '.sim-orbit')[n].getBoundingClientRect(); for (const [u, v] of [[.5, .5], [.12, .12], [.88, .12], [.12, .88], [.88, .88]]) { const x = r.left + r.width * u, y = r.top + r.height * v; if (document.elementFromPoint(x, y)?.matches('.sim-orbit')) return [x, y]; } return null; }", n)
            if not spot: self.note('FAIL', where, 'the drawing cannot be turned: it is covered'); continue
            self.keep(); self.down(*spot); self.move(*spot, spot[0] + (40 if spot[0] < self.g.viewport_size['width'] / 2 else -40), spot[1], 6); d = self.diff(); self.up()
            if not d['any']: self.note('FAIL', where, 'the drawing does not turn')

    def sliders(self, box, where):
        for n in range(self.size(box, 'input[type=range]')):
            a = self.aim(box, 'input[type=range]', n); self.count['sliders'] += 1
            if not a: continue
            if not a['ok']: self.note('FAIL', where, f"slider {a['name']} is covered by {a['hit']}")
            lo, hi, v = self.g.evaluate("() => [+__w.now.min, +__w.now.max, +__w.now.value]"); self.keep('.sim-slider'); any_ = seen = False; slid = jump = 0
            x = a['left'] + 8 + (a['w'] - 16) * (v - lo) / ((hi - lo) or 1); self.down(x, a['y'])
            for u in (.2, .85, .45):
                to = a['left'] + a['w'] * u; self.move(x, a['y'], to, a['y'], 6); x = to; d = self.diff(60); any_ |= d['any']; seen |= d['seen']; slid = max(slid, abs(d['scrolled'])); jump = max(jump, d['jumped'])
                if d['bad']: self.note('FAIL', where, f"slider {a['name']}: NaN or undefined on the screen")
            self.up()
            if self.g.evaluate('() => +__w.now.value') == v and not any_: self.note('FAIL', where, f"slider {a['name']} does not move")
            elif not any_: self.note('FAIL', where, f"slider {a['name']} moves and nothing changes")
            elif not seen: self.note('look', where, f"slider {a['name']} changes only what is outside the screen")
            if self.touch and slid > 2: self.note('FAIL', where, f"slider {a['name']} scrolls the page")
            if jump > 6: self.note('look', where, f"slider {a['name']} jumps by {jump} while it is dragged")

    def buttons(self, box, where, sel='button, input[type=checkbox], input[type=radio], summary, select', kind='buttons', limit=60):
        n = 0
        while n < min(limit, self.size(box, sel)):
            a = self.aim(box, sel, n); n += 1
            if not a or a['idle']: continue
            self.count[kind] += 1
            if not a['ok']: self.note('FAIL', where, f"button {a['name']} is covered by {a['hit']}")
            self.keep(); self.press(a['x'], a['y']); d = self.diff(700)
            if not d['any']: self.note('look', where, f"button {a['name']} changes nothing")
            if d['bad']: self.note('FAIL', where, f"button {a['name']}: NaN or undefined on the screen")

    def click(self, box, sel, where, n=0, kind='buttons'):
        a = self.aim(box, sel, n) if self.real else box.evaluate('(b, [s, n]) => __w.tap(b, s, n)', [sel, n])
        if not a: self.note('FAIL', where, f'no {sel}'); return None
        self.count[kind] += 1
        if not a['ok']: self.note('FAIL', where, f"{a['name'] or sel} is covered by {a['hit']}")
        if self.real: self.keep(); self.press(a['x'], a['y'])
        return a

    # ---------- parts
    def sims(self, at):
        g = self.g; n = g.locator('.sim[data-sim]').count()
        for i in range(n):
            s = g.locator('.sim[data-sim]').nth(i); name = f"{at} {s.get_attribute('data-sim')}"; self.count['islands'] += 1
            if not s.is_visible(): g.evaluate("(n) => { document.documentElement.style.scrollBehavior = 'auto'; location.hash = n; }", s.get_attribute('data-sim')); g.wait_for_timeout(120)
            if not s.is_visible(): self.note('FAIL', name, 'cannot be seen'); continue
            s.scroll_into_view_if_needed()
            try: s.locator('xpath=self::*[@data-ready]').wait_for(timeout=8000)
            except Exception: self.note('FAIL', name, 'did not start'); continue
            g.wait_for_timeout(120)
            if not self.size(s, '.sim-handle, .sim-orbit, input, button'): self.note('look', name, 'nothing to operate')
            self.points(s, name); self.sliders(s, name); self.rest(); self.buttons(s, name)

    def answer(self, box, where):
        """One question: options or a field with keys."""
        k = self.size(box, '.ex-options label')
        for i in range(k):
            self.click(box, '.ex-options label', where, i, 'options')
            if not self.g.evaluate("() => __w.now.querySelector('input').checked"): self.note('FAIL', where, f'option {i + 1} is not chosen when pressed')
        if self.size(box, '.ex-row input'):
            self.click(box, '.ex-row input', where, 0, 'fields')
            if not self.g.evaluate("() => document.activeElement === __w.now"): self.note('FAIL', where, 'the field does not take the focus')
            self.g.keyboard.type('12'); old = '12'
            for i in range(self.size(box, '.ex-key')):
                self.click(box, '.ex-key', where, i, 'keys'); self.g.wait_for_timeout(20); v = box.locator('.ex-row input').first.input_value()
                if v == old: self.note('FAIL', where, f'maths key {i + 1} writes nothing')
                old = v
            box.locator('.ex-row input').first.fill('12345.5')
            if 'הבנו' not in box.locator('.ex-preview').first.inner_text(): self.note('FAIL', where, 'no preview of the answer')

    def practice(self, at):
        g = self.g; box = g.locator('#practice')
        for i in range(self.size(box, '.ex-dot')):
            self.click(box, '.ex-dot', at, i); slide = g.locator('.ex-slide.is-current'); self.count['islands'] += 1; where = f"{at} {slide.get_attribute('data-ex')}"
            slide.scroll_into_view_if_needed()
            try: slide.locator('astro-island:not([ssr])').wait_for(state='attached', timeout=8000)
            except Exception: self.note('FAIL', where, 'did not start'); continue
            ps = slide.locator('.ex-part')
            for j in range(ps.count()):
                p = ps.nth(j); w = f'{where} part {j + 1}'
                if self.size(p, '.ex-form fieldset, .ex-row input'):
                    self.answer(p, w); self.click(p, '.ex-form button[type=submit]', w); self.diff(300)
                    if not p.locator('.ex-feedback').first.inner_text().strip(): self.note('FAIL', w, 'no reaction to an answer')
                else:
                    self.click(p, '.ex-form .btn-primary', w); self.diff(300)
                    if not self.size(p, '.ex-solution'): self.note('FAIL', w, 'the solution does not open')
                    self.click(p, '.ex-form .btn', w); self.diff(300)
                    if not p.locator('.ex-feedback').first.inner_text().strip(): self.note('FAIL', w, 'no reaction to the self check')
                acts = '.ex-part > .ex-actions .btn:not(.btn-quiet)'
                for _ in range(12):
                    if not p.locator('xpath=.').evaluate("(e) => !!e.querySelector(':scope > .ex-actions .btn:not(.btn-quiet)')"): break
                    self.click(p, ':scope > .ex-actions .btn:not(.btn-quiet)', w)
                    if not self.diff(400)['any']: self.note('FAIL', w, 'hint or solution button does nothing'); break

    def quiz(self, at):
        g = self.g; box = g.locator('.card.quiz').first; self.count['islands'] += 1; box.scroll_into_view_if_needed()
        try: g.locator('astro-island:not([ssr]) .card.quiz').first.wait_for(timeout=8000)
        except Exception: return self.note('FAIL', at, 'the test did not start')
        self.click(box, '.btn-primary', at); box.locator('.quiz-progress').wait_for(timeout=4000); n = int(box.locator('.quiz-progress').get_attribute('max'))
        for i in range(n):
            w = f'{at} question {i + 1}'; g.wait_for_timeout(50)
            if box.locator('h3').inner_text() != f'שאלה {i + 1} מתוך {n}': self.note('FAIL', w, 'is not shown'); return
            self.answer(box, w); self.click(box, 'button[type=submit]', w); self.diff(400)
        if 'הציון' not in box.locator('h3').inner_text(): return self.note('FAIL', at, 'no score at the end')
        self.buttons(box.locator('.quiz-review'), at, 'summary', 'solutions')

    def guided(self, at):
        g = self.g; self.count['islands'] += 1
        try: g.locator('.gl-intro[data-ready]').wait_for(timeout=8000)
        except Exception: return self.note('FAIL', at, 'the guided part did not start')
        self.click(g.locator('.gl-intro'), '.btn-primary', at); g.locator('.gl-count').wait_for(timeout=8000); n = int(g.locator('.gl-count').inner_text().split()[-1]); box = g.locator('.gl').first
        for i in range(n):
            g.locator(f'.gl[data-step="{i}"]').wait_for(timeout=4000); kind = box.get_attribute('data-kind'); w = f'{at} step {i + 1} ({kind})'; self.count['guided steps'] += 1; g.wait_for_timeout(30)
            if kind == 'manipulate':
                self.points(box, w); self.sliders(box, w); self.rest()
            if kind == 'order': self.order(box, w)
            for tries in range(45):
                if box.locator('.gl-next').count(): break
                if kind == 'input':
                    if tries == 0:
                        for j in range(self.size(box, '.gl-keys .btn')):
                            old = box.locator('.gl-field input').input_value(); self.click(box, '.gl-keys .btn', w, j, 'keys'); g.wait_for_timeout(20)
                            if box.locator('.gl-field input').input_value() == old: self.note('FAIL', w, f'maths key {j + 1} writes nothing')
                    if tries < 3: self.click(box, '.gl-field input', w, 0, 'fields'); box.locator('.gl-field input').fill('12345.5'); self.click(box, '.gl-entry .btn-primary', w)
                    else: self.click(box, '.gl-help', w)
                elif kind == 'recap': self.click(box, '.gl-area', w, 0, 'fields'); g.keyboard.type('אבג'); self.click(box, '.btn-primary', w)
                elif kind in ('order', 'manipulate'): self.click(box, ':scope > .btn-primary' if tries < 2 else '.gl-help', w)
                else: self.click(box, ':is(.gl-options, .gl-find, .gl-tiles) .gl-option:not([aria-disabled]):not(.gl-small *)', w, 0, 'options')
                if not self.diff(500)['any']: self.note('FAIL', w, 'no reaction'); break
            if not box.locator('.gl-next').count(): return self.note('FAIL', w, 'cannot be finished')
            if self.size(box, '.gl-points input'): self.buttons(box, w, '.gl-points input', 'options')
            g.wait_for_timeout(30); self.click(box, '.gl-next', w)
        try: g.locator('.gl-take').wait_for(timeout=4000)
        except Exception: self.note('FAIL', at, 'the end is not reached')

    def tools(self, at):
        """Presses whatever can be pressed on a page of the site, one after the other, also what appears on the way."""
        g = self.g; url, course = at.split('?course='); done = set()
        g.evaluate("(c) => localStorage.setItem('bagrut572:course', c)", course); g.goto('about:blank'); g.goto(base + url, wait_until='load'); g.wait_for_timeout(500); where = at; self.count['islands'] += g.locator('astro-island').count()
        for _ in range(70):
            box = g.locator('body'); sel = ':is(header, main, footer) :is(button, summary, select, input[type=radio], input[type=checkbox])'
            k = box.evaluate("""(b, [s, done]) => __w.all(b, s).findIndex((e) => !e.disabled && e.getAttribute('aria-disabled') !== 'true' && !e.closest('.visually-hidden') && !done.includes((e.closest('label') ?? e).textContent.trim().slice(0, 60) + (e.getAttribute('aria-label') ?? '') + e.className) && !/הדפס|הורדה|מחיק|ייצוא|ייבוא|קובץ/.test(e.textContent))""", [sel, list(done)])
            if k < 0: break
            key = box.evaluate("(b, [s, n]) => { const e = __w.all(b, s)[n]; return (e.closest('label') ?? e).textContent.trim().slice(0, 60) + (e.getAttribute('aria-label') ?? '') + e.className; }", [sel, k]); done.add(key)
            a = self.aim(box, sel, k); self.count['tool controls'] += 1
            if a['name'] and not a['ok']: self.note('FAIL', where, f"{a['name']} is covered by {a['hit']}")
            if g.evaluate("() => __w.now.tagName === 'SELECT'"):
                self.keep(); v = g.evaluate("() => [...__w.now.options].map((o) => o.value).find((v) => v !== __w.now.value)"); g.evaluate("() => { document.querySelector('[data-w-now]')?.removeAttribute('data-w-now'); __w.now.dataset.wNow = ''; }"); g.locator('[data-w-now]').select_option(v)
            else: self.keep(); self.press(a['x'], a['y'])
            try: d = self.diff(700); g.wait_for_timeout(60)
            except Exception: g.wait_for_load_state(); g.wait_for_timeout(300); continue  # another page opened
            if not d['any'] and not a['idle']: self.note('look', where, f"{a['name']} changes nothing")
            if d['bad']: self.note('FAIL', where, f"{a['name']}: NaN or undefined on the screen")

    def order(self, box, w):
        lines = lambda: box.locator('.gl-order li').evaluate_all('(l) => l.map((e) => e.dataset.line)')
        a = self.aim(box, '.gl-grip', 0); was = lines(); self.count['lines dragged'] += 1; self.keep()
        r = box.locator('.gl-order li').evaluate_all('(l) => l.slice(0, 2).map((e) => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; })')
        if not a['ok']: self.note('FAIL', w, f"the grip is covered by {a['hit']}")
        self.down(a['x'], a['y']); self.move(a['x'], a['y'], a['x'], r[1] + 14, 8); d = self.diff(300); self.up()
        if lines() == was: self.note('FAIL', w, 'a line cannot be dragged')
        if self.touch and abs(d['scrolled']) > 2: self.note('FAIL', w, 'dragging a line scrolls the page')
        self.rest(); was = lines(); self.click(box, '.gl-down', w, 0); self.diff(300)
        if lines() == was: self.note('FAIL', w, 'the button down does nothing')

HASH = {'tools': '', 'sims': '', 'guided': '#learn', 'practice': '#practice', 'quiz': '#quiz'}
found, total, spent, lock = collections.OrderedDict(), collections.Counter(), collections.Counter(), threading.Lock()
def shard(k):
    mode, mine = k; touch = mode == 'touch'
    with sync_playwright() as p:
        b = p.chromium.launch(channel=opt.get('channel', 'chrome'))
        for lot in range(0, len(mine), 60):
            c = b.new_context(viewport={'width': 390 if touch else 1280, 'height': 844 if touch else 800}, has_touch=touch, is_mobile=touch); c.add_init_script(HELP); g = c.new_page(); now = ['']
            c.route(re.compile(r'^https?://(?!127\.0\.0\.1|lilmod\.)'), lambda r: r.abort())
            def note(level, where, what):
                if level == 'FAIL' and 'shots' in opt: pathlib.Path(opt['shots']).mkdir(parents=True, exist_ok=True); g.screenshot(path=pathlib.Path(opt['shots']) / (re.sub(r'\W+', '_', f'{mode} {where} {what}')[:120] + '.png'))
                with lock: found.setdefault((level, re.sub(r' step \d+| part \d+| question \d+', '', where), what), []).append(mode); print(level, mode, where, what, flush=True)
            g.on('pageerror', lambda e: note('FAIL', now[0], f'script error {str(e)[:200]}'))
            g.on('console', lambda m: m.type == 'error' and 'Failed to load' not in m.text and note('FAIL', now[0], f'console: {m.text[:200]}'))
            g.on('response', lambda r: r.status >= 400 and note('FAIL', now[0], f'{r.status} {r.url}'))
            g.on('requestfailed', lambda r: r.url.startswith(base) and 'ABORTED' not in str(r.failure) and note('FAIL', now[0], f'not loaded: {r.url} {r.failure}'))
            s = Student(g, touch, note)
            for i, (part, at) in enumerate(mine[lot:lot + 60]):
                now[0] = at; s.real = part in ('sims', 'tools') or 'real' in opt or i % 12 == 0  # exercises: every 12th page with the real mouse or finger
                try: g.goto('about:blank'); g.goto(base + at + (HASH[part] if at.count('/') > 4 else ''), wait_until='load'); g.evaluate('localStorage.clear()'); t = time.time(); getattr(s, part)(at); s.count['pages'] += 1; spent[part] += time.time() - t
                except Exception as e: note('FAIL', at, f'{part} stopped: {str(e)[:300]}'); s.count['stopped'] += 1
                try: s.up()
                except Exception: pass
            with lock: total.update({f'{mode} {k}': v for k, v in s.count.items()})
            c.close()
        b.close()
t0 = time.time(); modes = [opt['mode']] if 'mode' in opt else ['mouse', 'touch']; todo = [(m, w) for w in work for m in modes]
lots = [(m, [w for q, w in todo if q == m][i::jobs]) for m in modes for i in range(jobs)]
with ThreadPoolExecutor(jobs) as ex: list(ex.map(shard, [x for x in lots if x[1]]))
fails = [k for k in found if k[0] == 'FAIL']
print(f'\n{len({a for _, a in work})} pages, {time.time() - t0:.0f} s'); [print(f'  {k}: {v}') for k, v in sorted(total.items())]
print('  seconds in the browser:', {k: round(v) for k, v in spent.items()}); print(f'{len(fails)} failures, {len(found) - len(fails)} to look at'); sys.exit(bool(fails))
