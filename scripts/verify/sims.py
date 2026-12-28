"""Drives every simulation on /simulations/ in a real browser.
Usage (site already built and served): uv run --with playwright python scripts/verify/sims.py [--only Name,Name] [--shots] [--base http://127.0.0.1:4602]
Checks: hydration and console errors, NaN/undefined/KaTeX errors in the markup, every handle moves by mouse and keyboard, every slider and button works, no sideways overflow.
"""
import argparse, os, re, sys
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser(); ap.add_argument("--only", default=""); ap.add_argument("--shots", action="store_true"); ap.add_argument("--base", default="http://127.0.0.1:4602"); a = ap.parse_args()
os.makedirs("shots", exist_ok=True); bad = []
def fail(*m): bad.append(" ".join(map(str, m))); print("FAIL", *m)
def scan(page, sim, when):
    html = sim.inner_html(timeout=5000)
    for w in ("NaN", "undefined", "Infinity", "katex-error"):
        if w in html: fail(sim.get_attribute("data-sim"), when, "contains", w, html[max(0, html.index(w) - 120):html.index(w) + 40])
    if "&gt;?&lt;" in html: fail("question mark", when)
def names(page): 
    n = page.eval_on_selector_all("[data-sim]", "e=>e.map(x=>x.dataset.sim)")
    return [x for x in n if not a.only or x in a.only.split(",")]
def ready(page, n):
    s = page.locator(f'[data-sim="{n}"]')
    if not s.is_visible(): page.evaluate("n=>{document.documentElement.style.scrollBehavior='auto';location.hash=n}", n); s.wait_for(state="visible", timeout=5000)
    s.scroll_into_view_if_needed(); page.wait_for_selector(f'[data-sim="{n}"][data-ready]', timeout=8000); page.wait_for_timeout(250); return s
with sync_playwright() as pw:
    b = pw.chromium.launch(channel="chrome", headless=True)
    log = []
    def new(w, h=900, **k):
        c = b.new_context(viewport={"width": w, "height": h}, **k); c.add_init_script(f"localStorage.setItem('theme','{k.get('color_scheme', 'dark')}')"); p = c.new_page()
        p.on("console", lambda m: m.type in ("error", "warning") and "Failed to load resource" not in m.text and log.append(m.text)); p.on("response", lambda r: r.status >= 400 and "favicon" not in r.url and log.append(f"{r.status} {r.url}")); p.on("pageerror", lambda e: log.append(str(e))); p.goto(a.base + "/simulations/"); return p
    page = new(1280)
    for n in names(page):
        s = ready(page, n); scan(page, s, "start"); moved = 0
        for hn in s.locator("[data-handle]").evaluate_all("e=>e.map(x=>x.dataset.handle)"):
            h = s.locator(f'[data-handle="{hn}"]').first; h.scroll_into_view_if_needed(); before = s.inner_html()
            c = h.locator("circle").first.bounding_box(); x, y = c["x"] + c["width"] / 2, c["y"] + c["height"] / 2
            page.mouse.move(x, y); before = s.inner_html(); page.mouse.down(); felt = False
            for dx, dy in ((-40, -30), (55, 45), (-70, 20), (30, -60)): page.mouse.move(x + dx, y + dy, steps=6); scan(page, s, f"drag {hn}"); felt = felt or s.inner_html() != before
            page.mouse.up()
            if not felt: fail(n, "drag has no effect:", hn)
            h.focus(); page.wait_for_timeout(400); before = s.inner_html()
            for k in ("ArrowLeft", "ArrowUp", "ArrowRight", "ArrowRight", "ArrowDown", "ArrowLeft", "ArrowLeft"): page.keyboard.press(k); moved += s.inner_html() != before
            if not moved: fail(n, "keyboard has no effect:", hn)
            scan(page, s, f"keys {hn}")
        def controls(tag):
            for i in range(s.locator("input[type=range]").count()):
                r = s.locator("input[type=range]").nth(i); 
                for k in ("Home", "ArrowRight", "End", "ArrowLeft"): r.focus(); page.keyboard.press(k); page.wait_for_timeout(30); scan(page, s, f"{tag} slider {r.get_attribute('aria-label')} {k}")
                lo, hi = (float(r.get_attribute(z)) for z in ("min", "max")); 
                for _ in range(8): page.keyboard.press("PageDown")
        controls("default")
        nb = s.locator("button").count()
        for i in range(nb):
            if i >= s.locator("button").count(): break
            t = s.locator("button").nth(i); label = (t.get_attribute("aria-label") or t.inner_text())[:24].replace("\n", " ")
            t.click(); page.wait_for_timeout(120); scan(page, s, f"button {label}")
            if "chip" in (t.get_attribute("class") or "") and s.locator("button").count() and i < 14: controls(f"after {label}")
        for i in range(s.locator("input[type=checkbox]").count()): s.locator("input[type=checkbox]").nth(i).click(); scan(page, s, "checkbox"); 
        print("ok" if not any(n in z for z in bad) else "--", n, "buttons", nb)
    if log: fail("console:", *dict.fromkeys(log))
    if not a.only:
        import math
        # Solve "find all the roots" by dragging z, as a student would.
        s = ready(page := new(1280), "RootsOfUnity"); box = s.locator(".sim-plot svg").first.bounding_box(); u = box["width"] / 4.6; cx, cy = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
        for deg in (30, 150, 270):
            c = s.locator('[data-handle="z"] circle').first.bounding_box(); page.mouse.move(c["x"] + c["width"] / 2, c["y"] + c["height"] / 2); page.mouse.down(); page.mouse.move(cx + u * math.cos(math.radians(deg)), cy - u * math.sin(math.radians(deg)), steps=8); page.mouse.up()
        page.wait_for_timeout(200)
        if not s.locator(".sim-try-ok").count(): fail("RootsOfUnity: dragging to the three roots does not solve the challenge")
        # Touch: a swipe on the background scrolls the page, a swipe on a point moves the point and nothing else.
        page = new(390, 844, has_touch=True, is_mobile=True); s = ready(page, "GaussPlane"); cdp = page.context.new_cdp_session(page)
        page.evaluate("document.documentElement.style.scrollBehavior='auto'"); s.evaluate("e=>window.scrollBy(0,e.getBoundingClientRect().top-90)"); page.wait_for_timeout(300)
        def swipe(x, y, dx, dy):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
            for i in range(1, 11): cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x + dx * i / 10, "y": y + dy * i / 10}]}); page.wait_for_timeout(20)
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []}); page.wait_for_timeout(400)
        c = s.locator('[data-handle="z"] circle').first.bounding_box(); y0 = page.evaluate("scrollY"); t0 = s.locator('[data-handle="z"]').get_attribute("aria-valuetext"); swipe(c["x"] + c["width"] / 2, c["y"] + c["height"] / 2, -60, 70)
        if abs(page.evaluate("scrollY") - y0) > 2: fail("touch drag on a point scrolls the page")
        if s.locator('[data-handle="z"]').get_attribute("aria-valuetext") == t0: fail("touch drag does not move the point")
        g = s.locator(".sim-plot svg").first.bounding_box(); swipe(g["x"] + 40, g["y"] + g["height"] - 40, 0, -150)
        if abs(page.evaluate("scrollY") - y0) < 50: fail("a swipe on the plot background does not scroll the page")
        # Reduced motion: playing jumps straight to the end.
        page = new(1280, reduced_motion="reduce"); s = ready(page, "DeMoivre"); s.locator(".btn-primary").click(); page.wait_for_timeout(60)
        if "עצרו" in s.locator(".btn-primary").inner_text(): fail("animation runs with reduced motion")
        # Gallery: nothing but the topics at first, one topic at a time, a link to a simulation opens its topic, all visible without JavaScript.
        page = new(390, 844); G = "[...document.querySelectorAll('.group')].filter(g=>g.offsetHeight).map(g=>g.id).join()"
        if page.evaluate(G): fail("gallery: a topic is open before choosing")
        page.screenshot(path="shots/gallery.png")
        for t in page.eval_on_selector_all("[data-pick]", "e=>e.map(x=>x.dataset.pick)"):
            pick = page.locator(f'[data-pick="{t}"]')
            # Topic buttons of other courses are intentionally hidden. Use the same course
            # URL as a student before testing the button, including the grade 9 gallery.
            if not pick.is_visible():
                course = pick.get_attribute('data-for').split()[0]
                page.goto(f"{a.base}/simulations/?course={course}")
            pick.click(); page.wait_for_timeout(500)
            if page.evaluate(G) != t or not page.url.endswith("#" + t) or page.locator('[data-pick][aria-pressed="true"]').get_attribute("data-pick") != t: fail("gallery: choosing", t)
            print("  gallery", t, page.evaluate("document.documentElement.scrollHeight"), "px")
        page.goto("about:blank"); page.goto(a.base + "/simulations/#DeMoivre"); page.wait_for_timeout(1200)
        if page.evaluate(G) != "complex" or not 0 <= page.locator("#DeMoivre").bounding_box()["y"] < 200: fail("gallery: link to a simulation", page.locator("#DeMoivre").bounding_box())
        page = new(390, 844, java_script_enabled=False)
        if any(not e.is_visible() for e in page.locator(".group article").all()): fail("gallery: hidden without JavaScript")
        print("interaction checks done")
    for w in (340, 390, 1280):
        for scheme in ("light", "dark"):
            if w == 340 and scheme == "dark": continue
            log.clear(); p = new(w, 844 if w == 340 else 2200, color_scheme=scheme, has_touch=w < 500, is_mobile=w < 500)
            for n in names(p):
                s = ready(p, n)
                o = s.evaluate("e=>{const r=e.getBoundingClientRect();return [...e.querySelectorAll('*')].filter(x=>!x.closest('.sim-line')&&!x.closest('svg')&&!x.closest('.katex')).filter(x=>{const q=x.getBoundingClientRect();return q.width&&(q.left<r.left-1||q.right>r.right+1)}).map(x=>x.className).slice(0,4)}")
                if o: fail(n, w, "sticks out", o)
                cut = s.evaluate("e=>[...e.querySelectorAll('.sim-line')].filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.textContent.slice(0,30)+(x.scrollWidth-x.clientWidth))")
                if cut and w >= 390: print("  wide line", n, w, cut)
                if p.evaluate("document.documentElement.scrollWidth>innerWidth+1"): fail(n, "page overflow at", w)
                if a.shots and w != 340: s.screenshot(path=f"shots/{n}-{w}-{scheme}.png")
            if log: fail("console", w, scheme, *dict.fromkeys(log))
            p.context.close()
    b.close()
print("FAILED" if bad else "ALL OK", len(bad)); sys.exit(bool(bad))
