import wording from '../../sim-copy/ExtremumLab.json' with { type: 'json' };
import { fillSim } from '../../sim-copy/fill.ts';
/** Shapes that change with one number, and the quantity measured in them. Used by the simulation ExtremumLab and by the guided lessons (asWidget). */
import type { Drag, Frame, Mark, State, Widget, XY } from '../../interactive/types';

const r = String.raw;
/** Number for a formula: at most two digits after the point. */
export const n2 = (v: number): string => String(Math.round(v * 100) / 100 || 0);

export interface Scene {
  title: string; ask: string;
  /** the letter that changes, and its range */ v: string; min: number; max: number; step: number; init: number;
  /** what the slider changes, Hebrew with $math$ */ what: string;
  /** the measured quantity: Hebrew name, its letter, its value and its rule (the right side, LaTeX) */ q: string; Q: string; f: (x: number) => number; rule: string;
  frame: Frame; drag?: Drag[]; draw: (x: number) => Mark[]; read: (x: number) => string;
}
/** Equal units on both axes. */
const box = (label: string, x: XY, y: XY, axes = false): Frame => ({ label, x, y, aspect: Math.min(1.05, (y[1] - y[0]) / (x[1] - x[0])), axes, grid: axes });
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const txt = (at: XY, text: string, color: Mark['color'] = 'fg', dy = 5, anchor: 'start' | 'middle' | 'end' = 'middle'): Mark => ({ m: 'text', at, text, color, dy, anchor });

/** Two numbers with a given sum, as two pieces of a stick. */
export const twoNumbers = (sum: number, kind: 'product' | 'squares' | 'xxy'): Scene => {
  const f = { product: (x: number) => x * (sum - x), squares: (x: number) => x * x + (sum - x) ** 2, xxy: (x: number) => x * x * (sum - x) }[kind];
  return {
    title: wording.scenes.twoNumbers.title, ask: fillSim(wording.scenes.twoNumbers.ask, sum, kind === 'squares' ? wording.scenes.twoNumbers.ask2 : wording.scenes.twoNumbers.ask3),
    v: 'x', min: 0, max: sum, step: sum > 12 ? 1 : 0.5, init: 1, what: wording.scenes.twoNumbers.what, q: kind === 'squares' ? wording.scenes.twoNumbers.q : wording.scenes.twoNumbers.q2, Q: kind === 'squares' ? 'S' : 'P', f,
    rule: { product: `x(${sum}-x)`, squares: `x^2+(${sum}-x)^2`, xxy: `x^2(${sum}-x)` }[kind],
    frame: { label: fillSim(wording.scenes.twoNumbers.label, sum), x: [-sum * 0.06, sum * 1.06], y: [-1, 1], aspect: 0.28, axes: false, grid: false },
    drag: [{ name: wording.scenes.twoNumbers.name, x: 'x', y: 0, color: 'c' }],
    draw: (x) => [
      { m: 'seg', a: [0, 0], b: [x, 0], color: 'a', width: 12 }, { m: 'seg', a: [x, 0], b: [sum, 0], color: 'b', width: 12 },
      ...(x > sum * 0.05 ? [txt([x / 2, 0.45], n2(x), 'a')] : []), ...(x < sum * 0.95 ? [txt([(x + sum) / 2, 0.45], n2(sum - x), 'b')] : []),
    ],
    read: (x) => fillSim(wording.scenes.twoNumbers.read, n2(x), n2(sum - x)),
  };
};

/** A rope of length 4L cut into two squares: sides x and L-x. */
export const twoSquares = (L: number): Scene => ({
  title: wording.scenes.twoSquares.title, ask: fillSim(wording.scenes.twoSquares.ask, 4 * L),
  v: 'x', min: 0, max: L, step: L / 20, init: L / 5, what: wording.scenes.twoSquares.what, q: wording.scenes.twoSquares.q, Q: 'S', f: (x) => x * x + (L - x) ** 2, rule: `x^2+(${n2(L)}-x)^2`,
  frame: box(wording.scenes.twoSquares.frame, [-0.12 * L, 1.32 * L], [-0.2 * L, 1.08 * L]),
  drag: [{ name: wording.scenes.twoSquares.name, x: 'x', y: 0, color: 'c' }],
  draw: (x) => [
    { m: 'poly', pts: rect(0, 0, x, x), color: 'a', close: true, fill: true }, { m: 'poly', pts: rect(x + 0.15 * L, 0, 1.15 * L, L - x), color: 'b', close: true, fill: true },
    ...(x > 0.2 * L ? [txt([x / 2, x / 2], n2(x), 'a')] : []), ...(x < 0.8 * L ? [txt([(x + 1.3 * L) / 2, (L - x) / 2], n2(L - x), 'b')] : []),
  ],
  read: (x) => fillSim(wording.scenes.twoSquares.read, n2(x), n2(L - x)),
});

/** Profit = (gain per item)(number of items), as a rectangle. `up`: the gain grows by `a` and the number falls by `b` at each step. */
export const profit = (o: { gain: number; count: number; a: number; b: number; max: number; q?: string; steps?: string }): Scene => {
  const g = (x: number) => o.gain + o.a * x, c = (x: number) => o.count + o.b * x, sg = (k: number) => (k < 0 ? '-' : '+') + (Math.abs(k) === 1 ? '' : Math.abs(k)) + 'x';
  const top = Math.max(c(0), c(o.max)), wide = Math.max(g(0), g(o.max));
  return {
    title: wording.scenes.profit.title, ask: wording.scenes.profit.ask, v: 'x', min: 0, max: o.max, step: 1, init: 0,
    what: o.steps ?? wording.scenes.profit.what, q: o.q ?? wording.scenes.profit.q, Q: 'P', f: (x) => g(x) * c(x), rule: `(${o.gain}${sg(o.a)})(${o.count}${sg(o.b)})`,
    frame: { label: wording.scenes.profit.label, x: [-wide * 0.2, wide * 1.1], y: [-top * 0.16, top * 1.1], aspect: 0.7, axes: false, grid: false },
    draw: (x) => [
      { m: 'poly', pts: rect(0, 0, g(0), c(0)), color: 'muted', close: true, dash: true }, { m: 'poly', pts: rect(0, 0, g(x), c(x)), color: 'a', close: true, fill: true },
      txt([g(x) / 2, 0], n2(g(x)), 'b', 20), txt([0, c(x) / 2], n2(c(x)), 'c', 5, 'end'),
    ],
    read: (x) => fillSim(wording.scenes.profit.read, n2(g(x)), n2(c(x))),
  };
};

/** Rectangle from a rope. walls: number of sides of length x that the rope pays for; the side y is paid `ys` times. */
export const fence = (rope: number, xs: number, ys: 1 | 2): Scene => {
  const top = rope / xs, y = (x: number) => (rope - xs * x) / ys, W = rope / ys, k = xs / ys;
  const yTex = `${n2(W)}-${k === 1 ? '' : n2(k)}x`;
  return {
    title: ys === 1 ? wording.scenes.fence.title : xs > 2 ? wording.scenes.fence.title2 : wording.scenes.fence.title3, ask: fillSim(wording.scenes.fence.ask, rope), v: 'x', min: 0, max: top, step: top > 12 ? 1 : 0.5, init: Math.max(1, Math.round(top / 6)),
    what: wording.scenes.fence.what, q: wording.scenes.fence.q, Q: 'S', f: (x) => x * y(x), rule: `x(${yTex})`,
    frame: box(wording.scenes.fence.frame, [-0.12 * W, 1.12 * W], [-0.12 * W, Math.max(top, 0.5 * W) + 0.14 * W]),
    drag: [{ name: wording.scenes.fence.name, x: (s: State) => y(s.x!), y: 'x', color: 'c' }],
    draw: (x) => [
      { m: 'poly', pts: rect(0, 0, y(x), x), color: 'a', close: true, fill: true },
      ...(ys === 1 ? [{ m: 'seg', a: [-0.1 * W, 0], b: [1.1 * W, 0], color: 'fg', width: 6 } as Mark, txt([0.92 * W, 0], wording.scenes.fence.draw, 'fg', 20)] : []),
      ...Array.from({ length: xs - 2 }, (_, i): Mark => ({ m: 'seg', a: [(y(x) * (i + 1)) / (xs - 1), 0], b: [(y(x) * (i + 1)) / (xs - 1), x], color: 'a', width: 2.5 })),
      ...(x > 0.12 * W ? [txt([0, x / 2], n2(x), 'b', 5, 'end')] : []), txt([y(x) / 2, x], n2(y(x)), 'c', -8),
    ],
    read: (x) => fillSim(wording.scenes.fence.read, n2(x), n2(y(x))),
  };
};

/** Points at distance x from the corners, going round: a parallelogram inside a rectangle a by b. */
export const inner = (a: number, b: number): Scene => ({
  title: wording.scenes.inner.title, ask: wording.scenes.inner.ask, v: 'x', min: 0, max: b, step: 0.5, init: 1, what: wording.scenes.inner.what, q: wording.scenes.inner.q, Q: 'S',
  f: (x) => a * b - (a + b) * x + 2 * x * x, rule: `${a * b}-${a + b}x+2x^2`, frame: box(fillSim(wording.scenes.inner.frame, a, b), [-0.12 * a, 1.12 * a], [-0.14 * a, b + 0.14 * a]),
  drag: [{ name: 'E', x: 'x', y: 0, color: 'c' }],
  draw: (x) => [
    { m: 'poly', pts: rect(0, 0, a, b), color: 'fg', close: true }, { m: 'poly', pts: [[x, 0], [a, x], [a - x, b], [0, b - x]], color: 'a', close: true, fill: true },
    ...(x >= 1 ? [txt([x / 2, 0], 'x', 'c', 18), txt([a * 1.03, x / 2], 'x', 'c', 5, 'start'), txt([a - x / 2, b], 'x', 'c', -7), txt([-a * 0.03, b - x / 2], 'x', 'c', 5, 'end')] : []),
  ],
  read: (x) => fillSim(wording.scenes.inner.read, n2(x), n2((a + b) * x - 2 * x * x)),
});

/** Triangle AEF in a rectangle: AB=a (bottom), BC=b, BE=x on BC, CF=k x on CD. */
export const corner = (a: number, b: number, k = 1): Scene => {
  const max = Math.min(b, a / k), f = (x: number) => a * b - (a * x) / 2 - ((b - x) * k * x) / 2 - (b * (a - k * x)) / 2;
  return {
    title: wording.scenes.corner.title, ask: wording.scenes.corner.ask, v: 'x', min: 0, max, step: 0.5, init: 1, what: wording.scenes.corner.what, q: wording.scenes.corner.q, Q: 'S', f, rule: '',
    frame: box(wording.scenes.corner.frame, [-0.14 * a, 1.16 * a], [-0.14 * a, b + 0.14 * a]), drag: [{ name: 'E', label: 'E', x: a, y: 'x', color: 'c' }],
    draw: (x) => [{ m: 'poly', pts: rect(0, 0, a, b), color: 'fg', close: true }, { m: 'poly', pts: [[0, 0], [a, x], [a - k * x, b]], color: 'a', close: true, fill: true },
      txt([0, 0], 'A', 'fg', 17, 'end'), txt([a, 0], 'B', 'fg', 17, 'start'), txt([a, b], 'C', 'fg', -5, 'start'), txt([0, b], 'D', 'fg', -5, 'end'), txt([a - k * x, b], 'F', 'c', -7)],
    read: (x) => `$BE=${n2(x)}$, $\\;CF=${n2(k * x)}$`,
  };
};

/** Rectangle in a right triangle with its right angle at the origin: legs p (along x) and h. */
export const inRight = (p: number, h: number): Scene => {
  const y = (x: number) => h - (h / p) * x;
  return {
    title: wording.scenes.inRight.title, ask: wording.scenes.inRight.ask, v: 'x', min: 0, max: p, step: 0.5, init: 1, what: wording.scenes.inRight.what, q: wording.scenes.inRight.q, Q: 'S', f: (x) => x * y(x), rule: `x(${n2(h)}-${h === p ? '' : n2(h / p)}x)`,
    frame: box(wording.scenes.inRight.frame, [-0.14 * p, 1.1 * p], [-0.12 * p, h + 0.1 * p]), drag: [{ name: wording.scenes.inRight.name, x: 'x', y: (s) => y(s.x!), color: 'c' }],
    draw: (x) => [{ m: 'poly', pts: [[0, 0], [p, 0], [0, h]], color: 'fg', close: true }, { m: 'poly', pts: rect(0, 0, x, y(x)), color: 'a', close: true, fill: true },
      ...(x > 0.1 * p ? [txt([x / 2, 0], n2(x), 'c', 18)] : []), ...(y(x) > 0.12 * h ? [txt([0, y(x) / 2], n2(y(x)), 'b', 5, 'end')] : [])],
    read: (x) => fillSim(wording.scenes.inRight.read, n2(x), n2(y(x))),
  };
};
/** Rectangle standing on the base a of a triangle with height h; y is the height of the rectangle. */
export const onBase = (a: number, h: number): Scene => {
  const w = (y: number) => a - (a / h) * y, t = 0.35 * a, L = (y: number) => (t * y) / h;
  return {
    title: wording.scenes.onBase.title, ask: wording.scenes.onBase.ask, v: 'y', min: 0, max: h, step: 0.5, init: 1, what: wording.scenes.onBase.what, q: wording.scenes.onBase.q, Q: 'S', f: (y) => y * w(y), rule: `y(${n2(a)}-${a === h ? '' : n2(a / h)}y)`,
    frame: box(wording.scenes.onBase.frame, [-0.08 * a, 1.08 * a], [-0.12 * a, h + 0.08 * a]), drag: [{ name: wording.scenes.onBase.name, x: (s) => L(s.y!), y: 'y', color: 'c' }],
    draw: (y) => [{ m: 'poly', pts: [[0, 0], [a, 0], [t, h]], color: 'fg', close: true }, { m: 'poly', pts: rect(L(y), 0, L(y) + w(y), y), color: 'a', close: true, fill: true }, { m: 'seg', a: [t, y], b: [t, h], color: 'b', dash: true },
      ...(h - y > 0.15 * h ? [txt([t, (y + h) / 2], n2(h - y), 'b', 5, 'start')] : []), txt([L(y) + w(y) / 2, 0], n2(w(y)), 'c', 18)],
    read: (y) => fillSim(wording.scenes.onBase.read, n2(y), n2(w(y))),
  };
};
/** Rhombus with a given sum of diagonals. */
export const rhombus = (sum: number): Scene => ({
  title: wording.scenes.rhombus.title, ask: fillSim(wording.scenes.rhombus.ask, sum), v: 'x', min: 0, max: sum, step: 0.5, init: 3, what: wording.scenes.rhombus.what, q: wording.scenes.rhombus.q, Q: 'S', f: (x) => (x * (sum - x)) / 2, rule: `\\frac{x(${sum}-x)}2`,
  frame: { ...box(wording.scenes.rhombus.frame, [-0.56 * sum, 0.56 * sum], [-0.53 * sum, 0.53 * sum]) }, drag: [{ name: wording.scenes.rhombus.name, x: (s) => s.x! / 2, y: 0, set: (x) => ({ x: 2 * Math.abs(x) }), color: 'c' }],
  draw: (x) => [{ m: 'poly', pts: [[-x / 2, 0], [0, (sum - x) / 2], [x / 2, 0], [0, (x - sum) / 2]], color: 'a', close: true, fill: true }, { m: 'seg', a: [-x / 2, 0], b: [x / 2, 0], color: 'c' }, { m: 'seg', a: [0, (x - sum) / 2], b: [0, (sum - x) / 2], color: 'b' }],
  read: (x) => fillSim(wording.scenes.rhombus.read, n2(x), n2(sum - x)),
});
interface Curve { f: (x: number) => number; tex: string }
type Win = { x: XY; y: XY };
const curves = (list: Curve[], w: Win, from?: number): Mark[] => list.map((c, i): Mark => ({ m: 'fn', f: c.f, from: from ?? w.x[0], to: w.x[1], color: i ? 'd' : 'b' }));
const plane = (label: string, w: Win): Frame => ({ label, ...w, aspect: 0.85 });
const handle = (f: (x: number) => number): Drag[] => [{ name: 'P', label: 'P', x: 't', y: (s) => f(s.t!), color: 'c' }];

/** Vertical segment between an upper graph and a lower one. */
export const segment = (up: Curve, low: Curve, range: XY, w: Win, step = 0.5, rule = ''): Scene => ({
  title: wording.scenes.segment.title, ask: fillSim(wording.scenes.segment.ask, up.tex, low.tex), v: 't', min: range[0], max: range[1], step, init: range[0] + step, what: wording.scenes.segment.what, q: wording.scenes.segment.q, Q: 'd', f: (t) => up.f(t) - low.f(t), rule,
  frame: plane(wording.scenes.segment.frame, w), drag: handle(up.f),
  draw: (t) => [...curves([up, low], w), { m: 'seg', a: [t, low.f(t)], b: [t, up.f(t)], color: 'a', width: 5 }, { m: 'dot', at: [t, low.f(t)], color: 'a' }],
  read: (t) => fillSim(wording.scenes.segment.read, n2(up.f(t)), n2(low.f(t))),
});
/** Rectangle under y=a-x^2, symmetric around the y axis. */
export const underParabola = (a: number, step = 0.5, measure: 'area' | 'perimeter' = 'area'): Scene => {
  const f = (x: number) => a - x * x, max = Math.floor(Math.sqrt(a) / step) * step, W = Math.sqrt(a) * 1.25;
  return {
    title: wording.scenes.underParabola.title, ask: fillSim(wording.scenes.underParabola.ask, a), v: 't', min: 0, max, step, init: step, what: wording.scenes.underParabola.what, q: measure === 'area' ? wording.scenes.underParabola.q : wording.scenes.underParabola.q2, Q: measure === 'area' ? 'S' : 'P',
    f: (t) => (measure === 'area' ? 2 * t * f(t) : 4 * t + 2 * f(t)), rule: measure === 'area' ? `2t(${a}-t^2)` : `4t+2(${a}-t^2)`,
    frame: plane(wording.scenes.underParabola.frame, { x: [-W, W], y: [-a * 0.14, a * 1.14] }), drag: handle(f),
    draw: (t) => [{ m: 'fn', f, color: 'b' }, { m: 'poly', pts: rect(-t, 0, t, f(t)), color: 'a', close: true, fill: true }],
    read: (t) => fillSim(wording.scenes.underParabola.read, n2(2 * t), n2(f(t))),
  };
};
/** Triangle O, B(t,0), P(t,f(t)), or O, A(base,0), P. The height is |f|. */
export const triangle = (c: Curve, w: Win, max: number, step: number, base?: number, rule = ''): Scene => ({
  title: wording.scenes.triangle.title, ask: fillSim(wording.scenes.triangle.ask, c.tex), v: 't', min: 0, max, step, init: step, what: wording.scenes.triangle.what, q: wording.scenes.triangle.q, Q: 'S', f: (t) => ((base ?? t) * Math.abs(c.f(t))) / 2, rule,
  frame: plane(wording.scenes.triangle.frame, w), drag: handle(c.f),
  draw: (t) => [{ m: 'fn', f: c.f, color: 'b' }, { m: 'poly', pts: [[0, 0], [base ?? t, 0], [t, c.f(t)]], color: 'a', close: true, fill: true }, ...(base ? [{ m: 'seg', a: [t, 0], b: [t, c.f(t)], color: 'd', dash: true } as Mark] : [])],
  read: (t) => fillSim(wording.scenes.triangle.read, n2(base ?? t), n2(Math.abs(c.f(t)))),
});
/** Rectangle under sqrt(x) that ends at x=a. */
export const underRoot = (a: number, step = 0.5): Scene => ({
  title: wording.scenes.underRoot.title, ask: fillSim(wording.scenes.underRoot.ask, a), v: 't', min: 0, max: a, step, init: step, what: wording.scenes.underRoot.what, q: wording.scenes.underRoot.q, Q: 'S', f: (t) => (a - t) * Math.sqrt(t), rule: `(${a}-t)\\sqrt t`,
  frame: plane(wording.scenes.underRoot.frame, { x: [-a * 0.08, a * 1.1], y: [-Math.sqrt(a) * 0.16, Math.sqrt(a) * 1.2] }), drag: handle(Math.sqrt),
  draw: (t) => [{ m: 'fn', f: Math.sqrt, from: 0, color: 'b' }, { m: 'poly', pts: rect(t, 0, a, Math.sqrt(t)), color: 'a', close: true, fill: true }],
  read: (t) => fillSim(wording.scenes.underRoot.read, n2(a - t), n2(Math.sqrt(t))),
});
/** Rectangle between the axes and y=sqrt(a-x). */
export const rootDown = (a: number, step = 0.5): Scene => {
  const f = (x: number) => Math.sqrt(Math.max(0, a - x));
  return {
    title: wording.scenes.rootDown.title, ask: fillSim(wording.scenes.rootDown.ask, a), v: 't', min: 0, max: a, step, init: step, what: wording.scenes.rootDown.what, q: wording.scenes.rootDown.q, Q: 'S', f: (t) => t * f(t), rule: `t\\sqrt{${a}-t}`,
    frame: plane(wording.scenes.rootDown.frame, { x: [-a * 0.08, a * 1.1], y: [-Math.sqrt(a) * 0.16, Math.sqrt(a) * 1.2] }), drag: handle(f),
    draw: (t) => [{ m: 'fn', f, from: 0, to: a, color: 'b' }, { m: 'poly', pts: rect(0, 0, t, f(t)), color: 'a', close: true, fill: true }], read: (t) => fillSim(wording.scenes.rootDown.read, n2(t), n2(f(t))),
  };
};
/** From A(a,0) to a point of sqrt(x). square: the measured quantity is d^2. */
export const nearest = (a: number, max: number, step: number, square = false): Scene => {
  const d2 = (t: number) => (t - a) ** 2 + t, top = max * 0.62;
  return {
    title: wording.scenes.nearest.title, ask: fillSim(wording.scenes.nearest.ask, a), v: 't', min: 0, max, step, init: 0, what: wording.scenes.nearest.what, q: square ? wording.scenes.nearest.q : wording.scenes.nearest.q2, Q: square ? 'd^2' : 'd',
    f: (t) => (square ? d2(t) : Math.sqrt(d2(t))), rule: square ? `(t-${a})^2+t` : `\\sqrt{(t-${a})^2+t}`,
    frame: box(wording.scenes.nearest.frame, [-0.1 * max, max * 1.08], [-0.2 * max, top], true), drag: handle(Math.sqrt),
    draw: (t) => [{ m: 'fn', f: Math.sqrt, from: 0, color: 'b' }, { m: 'seg', a: [a, 0], b: [t, Math.sqrt(t)], color: 'a', width: 3.5 }, { m: 'dot', at: [a, 0], color: 'd' }, txt([a, 0], 'A', 'd', 20)],
    read: (t) => `$P(${n2(t)},\\;${n2(Math.sqrt(t))})$`,
  };
};

const c = (tex: string, f: (x: number) => number): Curve => ({ tex, f });
/** The scenes of the units, by the name used in <ExtremumLab initial="..." />. The guided lessons build their own, with other numbers. */
export const SCENES = {
  numbers: twoNumbers(20, 'product'),
  ropes: twoSquares(3),
  price: profit({ gain: 10, count: 80, a: 1, b: -4, max: 20, steps: wording.scenes.price.steps }),
  trip: { ...profit({ gain: 90, count: 40, a: -1, b: 1, max: 50, q: wording.scenes.trip.q, steps: wording.scenes.trip.steps }), ask: wording.scenes.trip.ask },
  fence: fence(40, 2, 2),
  wall: fence(40, 2, 1),
  pens: fence(60, 3, 2),
  square: inner(10, 10),
  inRectangle: inner(12, 8),
  corner: { ...corner(8, 8), rule: r`32-4x+\frac{x^2}2` },
  right: inRight(12, 9),
  base: onBase(20, 10),
  rhombus: rhombus(20),
  gap: segment(c('2x+3', (x) => 2 * x + 3), c('x^2', (x) => x * x), [-1, 3], { x: [-2.2, 4], y: [-2, 11] }, 0.25, '2t+3-t^2'),
  cubicGap: segment(c('3x^2', (x) => 3 * x * x), c('x^3', (x) => x ** 3), [0, 3], { x: [-0.6, 3.6], y: [-3, 30] }, 0.25, '3t^2-t^3'),
  arch: underParabola(27),
  triangle: triangle(c('9x-x^2', (x) => 9 * x - x * x), { x: [-1.2, 10.2], y: [-3, 24] }, 9, 0.5, undefined, r`\frac{9t^2-t^3}2`),
  below: { ...triangle(c('x^3-12x', (x) => x ** 3 - 12 * x), { x: [-0.8, 4.2], y: [-19, 6] }, 3.25, 0.25, 3, r`\frac{3(12t-t^3)}2`) },
  root: underRoot(12),
  rootDown: rootDown(27, 1),
  nearest: nearest(2.5, 7, 0.25),
  nearestSquare: nearest(2.5, 7, 0.25, true),
  rootGap: segment(c(r`\sqrt x`, Math.sqrt), c(r`\frac x4`, (x) => x / 4), [0, 16], { x: [-1.5, 18], y: [-0.8, 5] }, 0.5, r`\sqrt t-\frac t4`),
} satisfies Record<string, Scene>;
export type SceneId = keyof typeof SCENES;

/** The same drawing as a widget of a guided lesson. */
export const asWidget = (s: Scene, read = true): Widget => ({
  ...s.frame, params: [{ id: s.v, label: s.what, min: s.min, max: s.max, step: s.step, init: s.init, show: n2 }], drag: s.drag,
  draw: (st) => s.draw(st[s.v]!), read: (st) => [s.read(st[s.v]!), ...(read ? [`${s.q}: $${n2(s.f(st[s.v]!))}$`] : [])],
});
/** The drawing standing still at one value. */
export const still = (s: Scene, x: number) => ({ ...s.frame, draw: s.draw(x) });
