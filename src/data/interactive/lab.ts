import { compileFormula, stateFormula } from '../../lib/plot/formula';
import type { Lab } from './schema';
import type { Drag, Mark, Preview, State, XY } from './types';

/** Compile once. The same slider values drive every layer, readout and check. */
export function makeLab(spec: Lab): Preview {
  const ids = spec.controls.map(p => p.id);
  const formula = (expression: string) => stateFormula({ expression }, ids);
  const point = (p: { x: string; y: string }) => {
    const x = formula(p.x), y = formula(p.y);
    return (s: State): XY => [x(s), y(s)];
  };
  const drag: Drag[] = [];
  const layers = spec.layers.filter(m => {
    if (m.m !== 'dot' || !m.handle) return true;
    if (!ids.includes(m.x)) throw new Error('נקודת גרירה צריכה מזהה מחוון בציר האופקי');
    drag.push({ name: m.handle, label: m.label, color: m.color, x: m.x, y: formula(m.y) });
    return false;
  }).map((m): ((s: State) => Mark) => {
    switch (m.m) {
      case 'curve': {
        const curve = compileFormula(m.expression, ids);
        return s => ({ m: 'fn', f: x => curve.evaluate(x, s), color: m.color, dash: m.dash });
      }
      case 'poly': {
        const pts = m.pts.map(point);
        return s => ({ ...m, pts: pts.map(p => p(s)) });
      }
      case 'dot': {
        const at = point(m);
        return s => ({ m: 'dot', at: at(s), color: m.color, label: m.label });
      }
      case 'bar': {
        const y = formula(m.expression);
        return s => ({ m: 'bar', x: m.x, y: y(s), color: m.color, label: m.label });
      }
    }
  });
  const readings = spec.readings.map(r => ({ label: r.label, get: formula(r.expression) }));
  const residual = formula(spec.residual);
  return {
    title: spec.title, text: spec.text, help: { nudge: spec.hint }, done: spec.done, near: [],
    goal: s => Math.abs(residual(s)) < 1e-8,
    widget: {
      x: [spec.x[0], spec.x[1]], y: [spec.y[0], spec.y[1]], aspect: spec.aspect ?? .58,
      label: spec.title, axes: spec.axes !== 'hide', grid: spec.axes !== 'hide',
      params: spec.controls.map(({ target: _, ...p }) => p),
      drag, draw: s => layers.map(layer => layer(s)),
      read: s => readings.map(({ label, get }) => {
        const value = get(s), rounded = Number(value.toFixed(3));
        if (!Number.isFinite(value)) return label + ' לא מוגדר';
        // A prose label may already end in math, e.g. "height at x=3".
        // Only a formula on its own is the left side of an equation.
        const exact = Math.abs(value - rounded) < 1e-9;
        if (/^\$[^$]+\$$/.test(label))
          return label.slice(0, -1) + (exact ? ' = ' : ' \\approx ') + rounded + '$';
        return label + ' · $' + (exact ? '' : '\\approx ') + rounded + '$';
      }),
    },
  };
}
