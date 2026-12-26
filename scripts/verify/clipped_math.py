"""Finds formulas that do not fit their box. Shared by unit_shots.py and sims.py.
Page overflow and scrollWidth of one element are not enough: an inline formula is a span without a clientWidth, and the box that
cuts it (.math-wide on the formula itself, .sim-line, .katex-display) scrolls, so the page never gets wider.
Here the drawn width of the formula is compared with every ancestor that clips or scrolls, and with its own text column."""
CLIPPED = r"""(root) => {
  const out = [];
  for (const k of root.querySelectorAll('.katex')) {
    if (k.closest('svg') || !k.checkVisibility()) continue;
    const rects = [...k.querySelectorAll('.katex-html > .katex-base, .katex-html > .base, .katex-html > .tag')].map((e) => e.getBoundingClientRect()).filter((r) => r.width);
    if (!rects.length) continue;
    const left = Math.min(...rects.map((r) => r.left)), right = Math.max(...rects.map((r) => r.right));
    const kind = k.closest('.katex-display') ? 'display' : 'inline', sim = k.closest('[data-sim]')?.dataset.sim;
    let column = null, hit = null;
    for (let a = k; a && a !== document.documentElement && !hit; a = a.parentElement) {
      const s = getComputedStyle(a), clips = s.overflowX !== 'visible' && a.clientWidth > 0;
      const block = !column && a !== k && !s.display.startsWith('inline') && s.display !== 'contents' && a.clientWidth > 0;
      if (block) column = a;
      if (!clips && !block) continue;
      const r = a.getBoundingClientRect(), x0 = r.left + a.clientLeft, x1 = x0 + a.clientWidth;
      const hidden = Math.round(Math.max(x0 - left, right - x1, right - left - a.clientWidth));
      if (hidden > 4) hit = { kind, sim, hidden, cue: a.matches('.hides-left, .hides-right'), box: a === k ? '.katex' : a.className ? '.' + String(a.className).split(' ')[0] : a.tagName.toLowerCase(), width: a.clientWidth, tex: k.querySelector('annotation')?.textContent.trim().replace(/\s+/g, ' ').slice(0, 90) ?? '' };
    }
    if (hit) out.push(hit);
  }
  return out;
}"""
def line(c): return f"{c['kind']}{' in ' + c['sim'] if c.get('sim') else ''}, {c['hidden']}px hidden of a {c['width']}px box ({c['box']}{', with scroll cue' if c.get('cue') else ''}): {c['tex']}"
