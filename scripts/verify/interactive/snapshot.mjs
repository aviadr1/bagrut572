/** Behavior snapshot for comparing two Git revisions. Run in each checkout and compare stdout.
 * Includes all displayed values and samples the actual callbacks instead of serializing their source.
 * node scripts/verify/interactive/snapshot.mjs
 */
import { createHash } from 'node:crypto';
import { createServer } from 'vite';

const vite = await createServer({ configFile: false, server: { middlewareMode: true, watch: null, hmr: false },
  appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
try {
  const { GUIDED_IDS, loadGuided } = await vite.ssrLoadModule('/src/lib/interactive.ts');
  const { initial, dragPoint, dragTo, snapTo } = await vite.ssrLoadModule('/src/lib/interactive-logic.ts');
  const sample = (f) => [-3, -1, -0.25, 0, 0.25, 1, 2, 3, 8].map(x => f(x));
  function canonical(value) {
    if (Array.isArray(value)) return value.map(canonical);
    if (typeof value === 'number' && !Number.isFinite(value)) return String(value);
    if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(key => {
      const v = value[key];
      if (typeof v !== 'function') return [key, canonical(v)];
      return [key, key === 'f' || key === 'g' ? canonical(sample(v)) : 'callback'];
    }));
    return value;
  }
  for (const id of GUIDED_IDS) {
    const guide = await loadGuided(id);
    const result = [guide];
    for (const s of guide.steps) {
      if (s.kind !== 'manipulate') continue;
      const w = s.widget, start = initial(w.params);
      const states = [start, s.solution];
      for (const p of w.params) {
        const ticks = Math.min(30, Math.ceil((p.max - p.min) / p.step));
        for (let i = 0; i <= ticks; i++) states.push({ ...start, [p.id]: snapTo(p, p.min + i * (p.max - p.min) / (ticks || 1)) });
      }
      for (const state of states) {
        result.push([
          s.goal(state), s.near.map(n => n.when(state)), w.read?.(state), w.draw(state),
          w.params.map(p => p.show?.(state[p.id], state)),
          w.drag?.map(d => [dragPoint(d, state), dragTo(d, w.params, state, 0.5, -1.25)]),
        ]);
      }
    }
    const data = JSON.stringify(canonical(result));
    console.log(createHash('sha256').update(data).digest('hex') + ' ' + id);
  }
} finally {
  await vite.close();
}
