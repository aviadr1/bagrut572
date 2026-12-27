"""Plays guided lessons of any topic with right answers only: every step must accept them at once and the end must be reached.
Usage: uv run --with playwright python scripts/verify/interactive/right-way.py http://localhost:4630 UNIT_OR_PREFIX [...] [--width 390] [--dark]
A step is read from its file with node; a button is found by its React key, which is the number of the option in the file."""
import argparse, asyncio, json, pathlib, subprocess, sys
from playwright.async_api import async_playwright

a = argparse.ArgumentParser(); a.add_argument('base'); a.add_argument('units', nargs='+'); a.add_argument('--width', type=int, default=390); a.add_argument('--dark', action='store_true')
a = a.parse_args()
root = pathlib.Path(__file__).resolve().parents[3]; data = root / 'src/data/interactive'
units = sorted({p.relative_to(data).with_suffix('').as_posix() for u in a.units for p in ([data / f'{u}.ts'] if (data / f'{u}.ts').exists() else (data / u).rglob('*.ts'))})
JS = r"""
const { registerHooks } = await import('node:module');
// the files import each other without an ending, as Vite allows
registerHooks({ resolve(s, c, next) { try { return next(s, c); } catch (e) { if (s.startsWith('.')) return next(s + '.ts', c); throw e; } } });
const out = {};
for (const u of process.argv.slice(1)) {
  const { default: g } = await import(new URL(`./src/data/interactive/${u}.ts`, `file:///${process.cwd().replaceAll('\\', '/')}/`));
  out[u] = g.steps.map((s) => ({ kind: s.kind, ok: s.options?.findIndex((o) => o.ok) ?? s.lines?.findIndex((l) => l.wrong), n: (s.pairs ?? s.blanks ?? s.lines ?? []).length, value: s.answer?.value, solution: s.solution && s.widget.params.filter((p) => p.slider !== false).map((p) => s.solution[p.id]) }));
}
console.log(JSON.stringify(out));
"""
steps = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS, *units], cwd=root, capture_output=True, text=True, encoding='utf8', check=True).stdout)
KEY = "(e) => { for (let f = e[Object.keys(e).find((k) => k.startsWith('__reactFiber'))]; f; f = f.return) if (f.key !== null) return f.key; }"
failed = []

async def button(page, key):
    for b in await page.locator('.gl-option').element_handles():
        if await b.evaluate(KEY) == str(key): return await b.click()
    raise AssertionError(f'no button {key}')

async def solve(page, s):
    k = s['kind']
    if k == 'predict': await page.locator('.gl-option').first.click()
    elif k == 'choice': await button(page, s['ok'])
    elif k == 'find': await page.locator('.gl-find .gl-option').nth(s['ok']).click()
    elif k == 'blanks':
        for n in range(s['n']): await button(page, f'{n}.0'); await page.wait_for_timeout(40)
    elif k == 'match':
        for n in range(s['n']): await button(page, n); await page.wait_for_timeout(40)
    elif k == 'input':
        assert not isinstance(s['value'], list), 'complex answers: use right-path.py'
        await page.locator('.gl-field input').fill(repr(s['value'])); await page.keyboard.press('Enter')
    elif k == 'manipulate':
        for i, v in enumerate(s['solution']):
            await page.locator('.gl-sliders input').nth(i).evaluate("(e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }", str(v))
        await page.locator('.gl > .btn-primary').click()
    elif k == 'order':
        for want in range(s['n']):
            while (at := (await page.locator('.gl-order li').evaluate_all('l => l.map((e) => +e.dataset.line)')).index(want)) > want: await page.locator('.gl-up').nth(at).click(); await page.wait_for_timeout(30)
        await page.locator('.gl > .btn-primary').click()
    elif k == 'recap':
        await page.locator('.gl-area').fill('סופרים'); await page.locator('.gl .btn-primary').first.click()

async def play(browser, unit, sem):
    async with sem:
        c = await browser.new_context(viewport={'width': a.width, 'height': 800}, color_scheme='dark' if a.dark else 'light'); page = await c.new_page(); errors = []; i = -1
        page.on('pageerror', lambda e: errors.append(str(e)))
        try:
            await page.goto(f'{a.base}/lessons/{unit}/#learn'); await page.locator('.gl-intro[data-ready]').wait_for(timeout=15000); await page.locator('.gl-intro .btn-primary').click()
            for i, s in enumerate(steps[unit]):
                await page.locator(f'.gl[data-step="{i}"][data-kind="{s["kind"]}"]').wait_for(timeout=5000)
                await solve(page, s); await page.locator('.gl-next').wait_for(timeout=3000)
                if s['kind'] not in ('predict', 'recap', 'explain'): assert await page.locator('.gl-box.is-good').count(), 'the right answer was not accepted'
                await page.locator('.gl-next').click()
            await page.locator('.gl-take').wait_for(timeout=5000); assert not errors, errors
            print('ok  ', unit, len(steps[unit]), 'steps')
        except Exception as e: failed.append(unit); print('FAIL', unit, 'step', i + 1, str(e)[:300], errors)
        await c.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome'); sem = asyncio.Semaphore(4)
        await asyncio.gather(*(play(b, u, sem) for u in units)); await b.close()
asyncio.run(main()); sys.exit(bool(failed))
