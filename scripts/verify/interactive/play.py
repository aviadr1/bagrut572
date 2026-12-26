"""Plays guided lessons in Chrome the way a struggling student would: wrong answers first, then the whole help ladder.
Usage: uv run --with playwright python scripts/verify/interactive/play.py http://localhost:4620 OUT_DIR UNIT_ID [UNIT_ID ...] [--keyboard] [--width 390] [--dark] [--prefix lessons]
Checks: every step can be finished, no console errors, no sideways scroll, focus moves to the next button and to the
new title, a reload in the middle resumes at the same step, and the end is reached. Saves a picture before and after every step."""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright

a = argparse.ArgumentParser(); a.add_argument('base'); a.add_argument('out'); a.add_argument('units', nargs='+')
a.add_argument('--keyboard', action='store_true'); a.add_argument('--width', type=int, default=390); a.add_argument('--dark', action='store_true'); a.add_argument('--prefix', default='lessons')
a = a.parse_args()
out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
failed = []

def press(page, loc):
    """Click, or reach it with Tab only and press Enter."""
    if not a.keyboard: return loc.click()
    h = loc.element_handle()
    for key in ('Tab', 'Shift+Tab'):
        for _ in range(60):
            if page.evaluate('(e) => document.activeElement === e', h): return page.keyboard.press('Enter')
            page.keyboard.press(key)
    raise AssertionError('not reachable with Tab')

def finish(page):
    """Returns when the continue button is there."""
    kind = page.locator('.gl').get_attribute('data-kind'); nxt = page.locator('.gl-next')
    for n in range(40):
        if nxt.count(): return
        if kind in ('choice', 'find', 'predict', 'blanks', 'match'):
            press(page, page.locator('.gl-option:not([aria-disabled]):not(.gl-small *)').first)
        elif kind == 'input' and n < 3:
            page.locator('.gl-field input').focus(); page.keyboard.press('Control+A'); page.keyboard.type('12345.5'); page.keyboard.press('Enter')
        elif kind == 'recap':
            page.locator('.gl-area').focus(); page.keyboard.type('סופרים צעדים'); press(page, page.locator('.gl .btn-primary'))
        elif kind in ('order', 'manipulate') and n < 3:
            if kind == 'order' and n == 1: press(page, page.locator('.gl-down').first)
            press(page, page.locator('.gl > .btn-primary'))
        page.wait_for_timeout(40)
        if kind in ('input', 'order', 'manipulate') and n == 1:
            assert page.locator('.gl-say').inner_text().strip(), 'no reaction to a wrong answer'
            if page.locator('.gl-small').count(): press(page, page.locator('.gl-small .gl-option').first)
    raise AssertionError('could not finish the step')

def fits(page, when):
    wide = page.evaluate('document.documentElement.scrollWidth - innerWidth')
    assert wide <= 0, f'{when}: page scrolls sideways by {wide}px'
    out_of_card = page.evaluate("(() => { const g = document.querySelector('.gl').getBoundingClientRect(); return [...document.querySelectorAll('.gl-option, .gl-order li, .gl-move, .gl-line, .gl-left, .gl-slot, .gl-box, .gl-derive')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.left < g.left + 4 || r.right > g.right - 4); }).length })()")
    assert not out_of_card, f'{when}: {out_of_card} boxes stick out of the card'

with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for unit in a.units:
        errors = []
        ctx = b.new_context(viewport={'width': a.width, 'height': 800}, color_scheme='dark' if a.dark else 'light', has_touch=a.width < 600)
        ctx.add_init_script(f"localStorage.setItem('theme', '{'dark' if a.dark else 'light'}')")
        page = ctx.new_page(); page.on('console', lambda m: errors.append(m.text) if m.type == 'error' and '404' not in m.text else None); page.on('pageerror', lambda e: errors.append(str(e)))
        name = unit.replace('/', '_') + f"-{a.width}{'-dark' if a.dark else ''}{'-kb' if a.keyboard else ''}"
        i = -1
        try:
            page.goto(f'{a.base}/{a.prefix}/{unit}/#learn'); page.locator('.gl-intro[data-ready]').wait_for()
            page.screenshot(path=out / f'{name}-intro.png')
            press(page, page.locator('.gl-intro .btn-primary')); page.locator('.gl-count').wait_for()
            n = int(page.locator('.gl-count').inner_text().split()[-1])
            for i in range(n):
                assert page.locator('.gl').get_attribute('data-step') == str(i), 'wrong step'
                page.wait_for_timeout(120)
                page.wait_for_function("(() => { const r = document.querySelector('.gl-title').getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && !e.closest('.steps, .site-header'); })()", timeout=3000)  # the title is not under the sticky bars
                fits(page, 'before answering')
                page.screenshot(path=out / f'{name}-{i + 1:02}a.png', full_page=True)
                finish(page); page.wait_for_timeout(250)
                explain = page.locator('.gl').get_attribute('data-kind') == 'explain'
                if not explain: assert page.evaluate("document.activeElement.classList.contains('gl-next')"), 'focus did not move to the next button'
                fits(page, 'after answering')
                page.screenshot(path=out / f'{name}-{i + 1:02}b.png', full_page=True)
                press(page, page.locator('.gl-next')); page.wait_for_timeout(60)
                assert page.evaluate("document.activeElement.classList.contains('gl-title')"), 'focus did not move to the new title'
                if i == n // 2:
                    page.reload(); page.locator('.gl-intro[data-ready]').wait_for()
                    assert str(i + 2) in page.locator('.gl-intro .btn-primary').inner_text(), 'did not offer to resume'
                    press(page, page.locator('.gl-intro .btn-primary')); page.locator('.gl-count').wait_for()
            page.locator('.gl-take').wait_for(); page.screenshot(path=out / f'{name}-end.png')
            assert not errors, errors
            print('ok  ', name, n, 'steps')
        except Exception as e:
            failed.append(unit); page.screenshot(path=out / f'{name}-FAIL.png'); print('FAIL', name, 'step', i + 1, str(e)[:400], errors)
        ctx.close()
    b.close()
sys.exit(bool(failed))
