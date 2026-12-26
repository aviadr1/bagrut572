"""Opens every lesson in the real editor (/admin/, local mode), edits it, saves it, and writes the saved files to a folder.

  bun run build && bun run preview --port 4606        (in another terminal)
  uv run --with playwright python scripts/cms_roundtrip.py meta OUT    only the frontmatter changes; the body must be byte-identical (a blank line after it is allowed)
  uv run --with playwright python scripts/cms_roundtrip.py body OUT [part of a path]    types a marker in every text area, so all of the body is rewritten
  node scripts/cms-compare.mjs OUT                                     builds the site from OUT and compares the pages

The editor works on a copy inside the browser (its private file system), so the repository is never touched.
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

MODE, OUT = sys.argv[1], pathlib.Path(sys.argv[2])
BASE = 'http://localhost:4606'
ROOT = pathlib.Path(__file__).resolve().parent.parent
MARK = 'QQQQ'
files = {p.relative_to(ROOT).as_posix(): p.read_bytes().decode('utf-8')
         for g in ('src/content/lessons/**/*.mdx', 'src/data/*.json') for p in ROOT.glob(g)}
SETUP = """async (files) => {
  const root = await navigator.storage.getDirectory();
  const put = async (path, text) => {
    const parts = path.split('/'); let dir = root;
    for (const p of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(p, { create: true });
    const w = await (await dir.getFileHandle(parts.at(-1), { create: true })).createWritable(); await w.write(text); await w.close();
  };
  await put('.git/HEAD', 'ref: refs/heads/main\\n'); await put('.git/config', '');
  for (const [k, v] of Object.entries(files)) await put(k, v);
}"""
READ = """async (path) => {
  const parts = path.split('/'); let dir = await navigator.storage.getDirectory();
  for (const p of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(p);
  return (await (await dir.getFileHandle(parts.at(-1))).getFile()).text();
}"""
# Caret at the end of the first text that is not code; at the very end if there is none.
CARET = """e => {
  e.dataset.done = '1'; e.focus();
  const spots = [...e.querySelectorAll(':scope > p, :scope > ul > li')].map((p) => p.lastElementChild)
    .filter((x) => x?.dataset.lexicalText && !x.classList.contains('syntax-node') && x.textContent.trim());
  getSelection().selectAllChildren(spots[0] ?? e); getSelection().collapseToEnd();
}"""
bad = 0
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='he-IL')
    ctx.add_init_script('window.showDirectoryPicker = () => navigator.storage.getDirectory()')
    page = ctx.new_page()
    page.goto(f'{BASE}/favicon.svg'); page.evaluate(SETUP, files)
    page.goto(f'{BASE}/admin/')
    page.get_by_role('button', name='עבודה עם מאגר מקומי').click()
    page.wait_for_timeout(2500)
    only = sys.argv[3] if len(sys.argv) > 3 else ''
    for path in sorted(f for f in files if f.endswith('.mdx') and only in f):
        topic, name = path.removeprefix('src/content/lessons/').removesuffix('.mdx').split('/', 1)
        page.goto(f'{BASE}/admin/#/collections/lessons-{topic}/entries/{name}')
        page.locator('[contenteditable="true"]').first.wait_for(timeout=20000)
        page.wait_for_timeout(1200)
        if MODE == 'meta':
            box = page.get_by_role('spinbutton').first
            box.fill(str(int(box.input_value()) + 1)); box.press('Tab'); edited = 1
        else:
            # The editor inside a block is created only when the block scrolls into view, so visit the blocks one by one.
            edited = 0
            while True:
                area = page.query_selector('[contenteditable="true"]:not([data-done])')
                if area:
                    area.evaluate(CARET); page.wait_for_timeout(60)
                    page.keyboard.type(' ' + MARK); edited += 1
                else:
                    block = page.query_selector('[data-component-name^="x-block"]:not([data-seen])')
                    if not block: break
                    block.evaluate("e => { e.dataset.seen = '1'; e.scrollIntoView({ block: 'start' }) }")
                    page.wait_for_timeout(180)
        page.wait_for_timeout(700)
        page.get_by_role('button', name='שמירה', exact=True).click(); page.wait_for_timeout(1500)
        saved = page.evaluate(READ, path)
        target = OUT / path; target.parent.mkdir(parents=True, exist_ok=True); target.write_bytes(saved.encode('utf-8'))
        if MODE == 'meta':
            same = saved.split('\n---\n', 1)[1].lstrip('\n') == files[path].split('\n---\n', 1)[1].lstrip('\n') and saved != files[path]
        else:
            same = saved.count(MARK) == edited
        bad += not same
        print('ok ' if same else 'BAD', path, f'areas {edited}', f'markers {saved.count(MARK)}' if MODE == 'body' else '')
    browser.close()
sys.exit(1 if bad else 0)
