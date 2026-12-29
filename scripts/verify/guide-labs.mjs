/** Check each published standalone lab on its actual, discrete slider grid. Run with node. */
import assert from 'node:assert/strict';
import { readFileSync, globSync } from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({ configFile: false, server: { middlewareMode: true, watch: null, hmr: false },
  logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const { makeLab } = await vite.ssrLoadModule('/src/data/interactive/lab.ts');
const { dragPoint, snapTo } = await vite.ssrLoadModule('/src/lib/interactive-logic.ts');
await vite.close();

function* grid([p, ...rest], state = {}) {
  if (!p) { yield state; return; }
  for (let k = 0; k <= Math.floor((p.max - p.min) / p.step + 1e-8); k++)
    yield* grid(rest, { ...state, [p.id]: snapTo(p, p.min + k * p.step) });
}

// Independent checks for exercises with more than one answer or simultaneous constraints.
const answers = {
  'g10-algebra/01-factoring/03-trinomial': ({ t }) => t + (3 - t) === 3 && t * (3 - t) === -10,
  'g10-algebra/05-inequalities/01-linear': ({ t }) => -2 * t > 4,
  'g10-algebra/04-systems/02-line-and-curve': ({ t }) => t ** 2 === t + 2,
  'g10-trig/03-shapes/04-area-with-sine': ({ t }) => t === 30 || t === 150,
  'g9-graphs/01-graph-properties/02-monotone-and-sign': ({ t }) => (t - 2) ** 2 > 1 && t < 2,
  'g9-graphs/02-parabola/03-parabola-properties': ({ t }) => t > 1 && -t * t + 2 * t + 8 > 0,
  'sequences/01-basics/04-system': ({ t, q }) => t + t * q === 9 && t * q ** 2 === 12,
};
let count = 0, states = 0;
for (const file of globSync('src/data/guides/*/*/*.json')) {
  const { unit, lab } = JSON.parse(readFileSync(file, 'utf8'));
  if (!lab) continue;
  const { widget, goal } = makeLab(lab);
  const target = Object.fromEntries(lab.controls.map(p => [p.id, p.target]));
  assert(goal(target), unit);
  const pictures = new Set();
  for (const s of grid(lab.controls)) {
    const readings = widget.read(s);
    assert(!/לא מוגדר|NaN|Infinity/.test(readings.join(' ')), unit);
    const handles = widget.drag.map(d => dragPoint(d, s));
    const marks = widget.draw(s).map(m => {
      if (m.m !== 'fn') return m;
      // A graph can have poles or a restricted domain inside the viewport.
      const [a, b] = widget.x;
      const samples = Array.from({ length: 33 }, (_, i) => m.f(a + (b - a) * i / 32)).filter(Number.isFinite);
      assert(samples.length, unit);
      return samples;
    });
    const picture = JSON.stringify([handles, marks]);
    assert(!picture.includes('null'), unit);
    pictures.add(picture);
    if (answers[unit]) assert.equal(goal(s), answers[unit](s), unit + JSON.stringify(s));
    states++;
  }
  assert(pictures.size > 1, unit + ' has a static picture');
  count++;
}
assert(count > 0);
console.log(count, 'labs,', states, 'slider combinations checked');
