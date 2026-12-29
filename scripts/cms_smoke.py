"""Run after a build: uv run --with playwright --with pyyaml python scripts/cms_smoke.py

Use Chrome's private filesystem. Block network requests outside the ephemeral local site.
Compare all siblings and nested fields after the actual editor saves.
"""
import functools
import http.server
import json
from pathlib import Path
import threading

import yaml
from playwright.sync_api import sync_playwright
from cms_local import SETUP, READ

ROOT = Path(__file__).resolve().parent.parent
UNIT = 'growth/01-models/01-model'
GRAPH = 'g10-derivative/03-tangent/02-given-slope'
cases = [
    (f'guides/entries/{GRAPH}', f'src/data/guides/{GRAPH}.json', 'expression'),
    ('lessons-growth/entries/01-models/01-model', f'src/content/lessons/{UNIT}.mdx', 'title'),
    ('lessons-g10-lines/entries/01-points', 'src/content/lessons/g10-lines/01-points.mdx', 'inline'),
    ('exercises-growth/entries/0', 'src/data/exercises/banks/growth.json', 'title'),
    (f'guides/entries/{UNIT}', f'src/data/guides/{UNIT}.json', 'goal'),
    ('simulations/entries/GrowthDecay', 'src/data/simulations/GrowthDecay.json', 'title'),
    ('sim-copy/entries/GrowthDecay', 'src/data/sim-copy/GrowthDecay.json', 'opening'),
    ('videos/entries/0', 'src/data/videos.json', 'url'),
    ('exam-settings/entries/exam-facts', 'src/data/exam-catalog/facts.json', 'schedule'),
    ('moments/entries/analytic/ClapSpots', 'src/data/moments/analytic/ClapSpots.json', 'title'),
    ('ideas/entries/analytic', 'src/content/ideas/analytic.mdx', 'title'),
    ('proofs/entries/angle-by-normals', 'src/content/formulas/angle-by-normals.mdx', 'title'),
    ('site-links/entries/destinations', 'src/data/site-links.json', 'feedback'),
    ('curriculum/entries/course-572', 'src/data/syllabus/572.json', 'title'),
    ('aids-formulas/entries/formulas-growth', 'src/data/aids/formulas/growth.yaml', 'groups'),
]
files = {p: (ROOT / p).read_text(encoding='utf8') for _, p, _ in cases}


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def values(path, source):
    if path.endswith('.mdx'):
        _, header, body = source.replace('\r\n', '\n').split('---\n', 2)
        return {**yaml.safe_load(header), 'body': body.rstrip('\n')}
    return yaml.safe_load(source) if path.endswith('.yaml') else json.loads(source)


def edit(page, base, slug, path, field):
    expected = values(path, files[path])
    row = expected[0] if isinstance(expected, list) else expected
    if field == 'expression':
        row = row['steps'][1]['widget']['preset']
    if field == 'opening':
        row, field = row['opening'], 'title'
    if field == 'groups':
        row, field = row['groups'][0], 'title'
    if field == 'inline':
        old = 'https://en.wikipedia.org/wiki/Geography_(Ptolemy)'
        new = 'https://example.org/coordinates?a=1&b=2#map'
        row['body'] = row['body'].replace(old, new)
    else:
        old = row[field]
        new = old + ('#test' if old.startswith('https://') else ' QQQQ')
        if field == 'expression':
            new = old + ' + 0'  # Preserve the slope goal while exercising a real formula edit.
        row[field] = new
    page.goto(f'{base}/admin/#/collections/{slug}')
    page.wait_for_timeout(700)
    def targets():
        return page.locator('input:visible:not([readonly]), textarea:visible').all()
    def field_box():
        return next((el for el in targets() if el.input_value() == old), None)
    box = field_box()
    if box is None:
        if field == 'inline':
            page.get_by_text('1 קישורים בגוף הטקסט').last.scroll_into_view_if_needed()
        elif slug.startswith('sim-copy/'):
            page.locator('button:visible').filter(has_text='chevron_left').first.click()
        else:
            page.get_by_text('הרחבת הכל', exact=True).first.click()
        page.wait_for_timeout(750)
        if field == 'expression':
            # The CMS mounts nested fields as their headings enter the viewport.
            page.get_by_text('חקירה', exact=True).first.scroll_into_view_if_needed()
            summary = page.get_by_text(expected['steps'][1]['widget']['label'], exact=True).first
            summary.locator('xpath=preceding::button[1]').click()
            page.get_by_text('גרף פונקציה', exact=True).first.scroll_into_view_if_needed()
            page.wait_for_timeout(750)
        box = field_box()
    assert box, (path, field, [e.input_value()[:35] for e in targets()][:10])
    box.fill(new)
    box.press('Tab')
    page.wait_for_timeout(420)
    page.get_by_role('button', name='שמירה', exact=True).click()
    page.wait_for_timeout(900)
    actual = values(path, page.evaluate(READ, path))
    if actual != expected:
        if isinstance(actual, list):
            assert len(actual) == len(expected)
            assert actual[1:] == expected[1:], 'Changed siblings ' + path
            actual, expected = actual[0], expected[0]
        diff = [key for key in actual.keys() | expected.keys() if actual.get(key) != expected.get(key)]
        raise AssertionError((path, diff, page.locator('body').inner_text()[-450:]))
    print('Saved', path, flush=True)


def student(page, base):
    page.goto(f'{base}/lessons/complex/02-gauss-plane/01-points-and-vectors/#learn-4')
    activity = page.locator('#learn.is-active .gl-explore[data-activity="4"]')
    slider = activity.locator('input[type=range]').first
    slider.press('ArrowRight')
    assert slider.input_value() == '3'
    activity.get_by_role('button', name='איפוס').click()
    assert slider.input_value() == '2'
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: {writeText: async url => window.copied = url}})")
    activity.get_by_role('button', name='העתקת קישור לפעילות').click()
    assert page.evaluate('window.copied') == page.url
    activity.locator('a[href="#learn-1"]').click()
    vector = page.locator('.gl-explore[data-activity="1"]')
    vector.get_by_role('button', name='בדיקה', exact=True).click()
    vector.locator('.gl-box.is-nudge').wait_for()
    real, imag = vector.locator('input[type=range]').all()
    for _ in range(4):
        real.press('ArrowLeft')
    imag.press('ArrowRight')
    assert (real.input_value(), imag.input_value()) == ('-3', '2')
    vector.locator('.gl-check[data-solved=true]').wait_for()
    vector.locator('.gl-box.is-good').wait_for()
    imag.press('ArrowLeft')
    vector.locator('.gl-check[data-solved=false]').wait_for()
    assert not vector.locator('.gl-box').count()
    page.go_back()
    activity.wait_for()
    assert not page.evaluate("localStorage.getItem('bagrut572:guided:v1')")
    page.goto(f'{base}/lessons/sequences/01-basics/04-system/#learn-lab')
    lab = page.locator('.gl-explore[data-activity="lab"]')
    lab.locator('.gl-check button').first.click()
    lab.locator('.gl-box.is-nudge').wait_for()
    for control in lab.locator('input[type=range]').all():
        control.press('ArrowRight')
        control.press('ArrowRight')
    lab.locator('.gl-box.is-good').wait_for()
    assert not page.evaluate("localStorage.getItem('bagrut572:guided:v1')")
    page.goto(f'{base}/lessons/{GRAPH}/#learn')
    graph = page.locator('.gl-intro[data-ready] .gl-explore')
    point = graph.get_by_role('slider', name='P', exact=True)
    point.wait_for()
    assert point.bounding_box()['y'] < page.viewport_size['height']
    point.press('ArrowRight')
    assert point.get_attribute('aria-valuenow') == '0.75'
    field = graph.get_by_label('ביטוי הפונקציה')
    field.fill('x^2')
    assert graph.get_by_role('button', name='בדיקה', exact=True).is_disabled()
    assert '1.5' in graph.locator('.gl-read').inner_text()
    graph.get_by_role('button', name='איפוס').click()
    assert field.input_value() == 'x^3 - 3*x'
    assert not page.evaluate("localStorage.getItem('bagrut572:guided:v1')")
    page.goto(f'{base}/lessons/{UNIT}/')
    def show(step):
        page.locator(f'a[href="#{step}"]:visible').first.click()
        panel = page.locator('#' + step)
        panel.wait_for(state='visible')
        return panel

    read = show('read')
    slider = read.locator('input[type=range]').first
    slider.scroll_into_view_if_needed()
    read.locator('astro-island[component-url*="GrowthDecay"]:not([ssr])').wait_for(state='attached')
    assert slider.input_value() == '10'
    slider.press('ArrowRight')
    assert slider.input_value() == '11'
    watch = show('watch')
    card = watch.locator('a[data-yt]').first
    video = card.get_attribute('data-yt')
    card.click()
    watch.locator(f'iframe[src*="/embed/{video}?"]').wait_for()
    learn = show('learn')
    learn.get_by_text('מתחילים', exact=True).click()
    learn.get_by_text('בקופה ב, פי כמה עשרות', exact=False).first.click()
    learn.get_by_text('תחושה טובה לכוח של הכפלה חוזרת.', exact=False).wait_for()
    practice = show('practice')
    exercise = practice.locator('[data-ex="growth-04"]')
    exercise.locator('astro-island:not([ssr])').wait_for(state='attached')
    exercise.locator('input:visible').first.fill('160')
    exercise.locator('button[type=submit]').first.click()
    exercise.locator('.ex-feedback.is-correct').first.wait_for()
    quiz = show('quiz')
    quiz.get_by_text('התחלת המבחן', exact=True).click()
    quiz.locator('input:visible, button[type=submit]:visible').first.wait_for()
    page.reload()
    assert page.evaluate('Object.values(localStorage).some(v => v.includes("growth-04"))')
    print('Student simulation, video, guidance, grading, quiz and saved progress passed', flush=True)


def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT / 'dist'))
    base = f'http://127.0.0.1:{server.server_port}'
    with server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel='chrome')
        ctx = browser.new_context(viewport={'width': 1440, 'height': 1000}, locale='he-IL')
        ctx.add_init_script('window.showDirectoryPicker = () => navigator.storage.getDirectory()')
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base + '/') else r.abort())
        page = ctx.new_page()
        page.set_default_timeout(8000)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(base + '/favicon.svg')
        page.evaluate(SETUP, files)
        page.goto(base + '/admin/')
        page.get_by_role('button', name='עבודה עם מאגר מקומי').click()
        page.wait_for_timeout(2100)
        for case in cases:
            edit(page, base, *case)
        student(page, base)
        assert not errors, errors
        browser.close()
        server.shutdown()


if __name__ == '__main__':
    main()
