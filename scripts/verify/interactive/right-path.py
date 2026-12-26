"""Right answers in the example unit, with real pointer drags and slider keys: 3 blanks, input, manipulate, match, order by dragging, find.
Usage: uv run --with playwright python scripts/verify/interactive/right-path.py http://localhost:4620 [prefix]"""
import sys
from playwright.sync_api import sync_playwright
base, prefix = sys.argv[1], (sys.argv[2:] or ['lessons'])[0]
with sync_playwright() as p:
    page = p.chromium.launch(channel='chrome').new_page(viewport={'width': 390, 'height': 800})
    page.goto(f'{base}/{prefix}/sequences/01-basics/03-two-terms/#learn'); page.locator('.gl-intro[data-ready]').wait_for(); page.locator('.gl-intro .btn-primary').click()
    says = lambda: page.locator('.gl-say').inner_text()
    def on():
        assert 'נכון' in says() and page.locator('.gl-box.is-good').count() == 1, says()
        page.locator('.gl-next').click(); page.wait_for_timeout(80)
    opt = lambda i: page.locator('.gl-option').nth(i)
    tex = lambda t: page.locator('.gl-option').filter(has=page.locator('annotation', has_text=t))
    opt(0).click(); page.locator('.gl-next').click()
    tex('3').first.click(); on()
    for t in ('3', '27', '3'):
        for i in range(page.locator('.gl-option').count()):
            if opt(i).locator('annotation').text_content() == t: opt(i).click(); break
        page.wait_for_timeout(50)
    on()
    f = page.locator('.gl-field input')
    f.fill('6'); f.press('Enter'); assert 'a_2' in page.locator('.gl-say annotation').all_text_contents(), 'reaction to 6'
    f.fill('4/2'); f.press('Enter'); on()
    sl = page.locator('.gl-sliders input'); sl.focus()
    page.keyboard.press('ArrowRight'); page.keyboard.press('ArrowRight'); page.locator('.gl > .btn-primary').click(); assert 'שכבר הכרנו' in says()
    sl.focus()
    for _ in range(8): page.keyboard.press('ArrowLeft')
    page.locator('.gl > .btn-primary').click(); on()
    for i in range(4):
        for t in [('רק', '=2'), ('או', '=-4'), ('רק', '=-2'), ('או', '=-2')][i:i + 1]:
            for k in range(page.locator('.gl-option').count()):
                o = opt(k); a = ' '.join(o.locator('annotation').all_text_contents())
                if t[0] in o.inner_text() and a.endswith(t[1]): o.click(); break
    on()
    # sort by dragging the handles
    for want in range(5):
        now = [int(x) for x in page.locator('.gl-order li').evaluate_all('l => l.map((e) => e.dataset.line)')]
        i = now.index(want)
        if i == want: continue
        rows = page.locator('.gl-order li'); g = rows.nth(i).locator('.gl-grip'); g.scroll_into_view_if_needed()
        a, b = g.bounding_box(), rows.nth(want).bounding_box(); x = a['x'] + a['width'] / 2
        page.mouse.move(x, a['y'] + a['height'] / 2); page.mouse.down(); page.mouse.move(x, b['y'] + 4, steps=25); page.mouse.up()
    # and once down and up again, which moves the dragged node itself
    now = page.locator('.gl-order li').evaluate_all('l => l.map((e) => e.dataset.line).join("")'); assert now == '01234', now
    g = page.locator('.gl-order li').nth(0).locator('.gl-grip').bounding_box(); last = page.locator('.gl-order li').nth(4).bounding_box(); x = g['x'] + 10
    page.mouse.move(x, g['y'] + 10); page.mouse.down(); page.mouse.move(x, last['y'] + last['height'] - 3, steps=30)
    now = page.locator('.gl-order li').evaluate_all('l => l.map((e) => e.dataset.line).join("")'); assert now == '12340', now
    page.mouse.move(x, g['y'] + 5, steps=30); page.mouse.up()
    page.locator('.gl > .btn-primary').click(); on()
    page.locator('.gl-option').nth(2).click(); on()
    page.locator('.gl .btn-primary').click(); page.locator('.gl-next').click(); page.locator('.gl-take').wait_for()
    assert page.evaluate("JSON.parse(localStorage['bagrut572:guided:v1'])['sequences/01-basics/03-two-terms'].done") > 0
    page.reload(); page.locator('.gl-done').wait_for(); print('right path ok')
