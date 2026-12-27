import { readdirSync, readFileSync } from 'node:fs';
import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FACTS, type FactSet } from '../../src/components/sims/g10-functions/facts';
import { explicit, extrema, GOALS, GRAPHS, inF, trans, zeros, type Base } from '../../src/components/sims/g10-functions/graph-mover';
import { folded } from '../../src/components/sims/g10-functions/FoldOrder';
import { EXERCISES } from '../../src/data/exercises';
import { broken, brokenCurves, HILLS, TOUCH, wave, waveCurves, ZIGZAG } from '../../src/data/topics/g10-functions/graphs';
import { sameGraph, transform } from '../../src/lib/plot/functions';
import { compile } from '../../src/lib/figure';

/** Checks of this topic only. The general rules (links, formulas, quizzes) are already tested for every topic. */
const mods = import.meta.glob('../../src/components/sims/g10-functions/[A-Z]*.tsx', { eager: true }) as Record<string, { default: ComponentType<Record<string, unknown>> }>;
const html = (n: string, props: object) => renderToString(createElement(mods[`../../src/components/sims/g10-functions/${n}.tsx`]!.default, props as Record<string, unknown>));
const solved = (n: string, props: object) => html(n, props).includes('sim-try-ok');

describe('g10-functions', () => {
  it('exercise ids start with the topic id', () =>
    expect(EXERCISES.filter((e) => e.topic === 'g10-functions' && !e.id.startsWith('g10-functions-')).map((e) => e.id)).toEqual([]));
  it('graphs have the zeros and extrema that the texts name', () => {
    const h = wave(HILLS), t = wave(TOUCH), z = broken(ZIGZAG);
    for (const x of [-3, 1, 5]) expect(h(x)).toBeCloseTo(0, 9); for (const x of [-4, 2]) expect(t(x)).toBeCloseTo(0, 9); for (const x of [-3, 1, 3]) expect(z(x)).toBeCloseTo(0, 9);
    expect([h(-1), h(3), t(-2)]).toEqual([3, -3, 4]); expect(h(6.1)).toBeNaN();
  });
  it('the data of a figure draws the same graph', () => {
    for (const [f, curves] of [[wave(HILLS), waveCurves(HILLS)], [wave(TOUCH), waveCurves(TOUCH)], [broken(ZIGZAG), brokenCurves(ZIGZAG)]] as const)
      for (const c of curves) { const g = compile(c.f as string); for (let i = 0; i <= 10; i++) { const x = c.from! + ((c.to! - c.from!) * i) / 10; expect(g(x)).toBeCloseTo(f(x), 4); } }
  });
});

describe('GraphMover', () => {
  it('writes the rule in the language of f', () => {
    expect(inF(trans({ a: 2, h: 1, k: 3 }))).toBe('2f(x-1)+3'); expect(inF(trans({ h: -2, k: -1 }))).toBe('f(x+2)-1'); expect(inF(trans({ a: -1 }))).toBe('-f(x)'); expect(inF(trans({ flip: true }))).toBe('f(-x)'); expect(inF(trans({ k: -4, abs: 'out' }))).toBe('|f(x)-4|');
    expect(explicit('cubic', trans({ a: 2, h: 1 }))).toBe('2((x-1)^3-3(x-1))'); expect(explicit('bowl', trans({ a: -1 }))).toBe('-(x^2-4)'); expect(explicit('square', trans({ h: -2, k: 1 }))).toBe('(x+2)^2+1');
  });
  it('finds zeros and extrema after a change', () => {
    expect(zeros('cubic', trans({ k: 2 }))!.map((x) => +x.toFixed(3))).toEqual([-2, 1]); expect(zeros('bowl', trans())!.map((x) => +x.toFixed(3))).toEqual([-2, 2]); expect(zeros('square', trans({ k: 1 }))).toEqual([]); expect(zeros('zigzag', trans({ h: 1 }))!.map((x) => +x.toFixed(3))).toEqual([-2, 2, 4]);
    expect(extrema('bowl', trans({ abs: 'out' })).map((m) => [+m.x.toFixed(3), +m.y.toFixed(3), m.kind])).toEqual([[-2, 0, 'min'], [0, 4, 'max'], [2, 0, 'min']]);
    expect(extrema('cubic', trans({ a: -2, h: 1 })).map((m) => [m.x, m.y, m.kind])).toEqual([[0, -4, 'min'], [2, 4, 'max']]);
  });
  it('every goal is off at the start and reached by its own change', () => {
    for (const b of Object.keys(GOALS) as Base[]) GOALS[b].forEach((g, i) => {
      expect(solved('GraphMover', { initial: b, initialGoal: i + 1 }), `${b} ${i + 1} at the start`).toBe(false); expect(solved('GraphMover', { initial: b, initialGoal: i + 1, initialT: g.t }), `${b} ${i + 1}`).toBe(true);
    });
  });
  it('an odd function: both reflections give one graph', () => expect(sameGraph(transform(GRAPHS.cubic.f, trans({ flip: true })), transform(GRAPHS.cubic.f, trans({ a: -1 })))).toBe(true));
});

describe('challenges of the other simulations', () => {
  const KEY: [string, object, object][] = [
    ['SlopeLab', {}, { initialM: 2, initialB: 1 }], ['ParabolaLab', { tasks: [1] }, { initialC: 6 }], ['ParabolaLab', { tasks: [2] }, { initialB: -2, initialC: -3 }], ['ParabolaLab', { tasks: [3] }, { initialA: -1 }],
    ['GapLab', { tasks: [1] }, { initialX: 4 }], ['GapLab', { tasks: [2] }, { initialX: 1.5 }], ['GapLab', { tasks: [3] }, { initialX: 5 }], ['PowerLab', { tasks: [1] }, { initialX: 0.5 }], ['PowerLab', { tasks: [2] }, { initialX: -1 }],
  ];
  it.each(KEY)('%s %j', (n, start, sol) => { expect(solved(n, start)).toBe(false); expect(solved(n, { ...start, ...sol })).toBe(true); });
  it('FactGraph: each list can be satisfied', () => { for (const k of Object.keys(FACTS) as FactSet[]) { expect(solved('FactGraph', { initial: k })).toBe(false); expect(solved('FactGraph', { initial: k, initialY: FACTS[k].solution })).toBe(true); } });
  it('GraphReader draws every graph in every mode', () => {
    for (const initial of ['hills', 'touch', 'parabola', 'fold', 'quartic']) for (const show of ['value', 'sign', 'rise', 'level']) expect(html('GraphReader', { initial, show, initialK: 1 })).not.toMatch(/NaN|undefined|katex-error/);
    expect(solved('GraphReader', { initial: 'fold', show: 'level', initialK: 4 })).toBe(true); expect(solved('GraphReader', { initial: 'fold', show: 'level', initialK: 3 })).toBe(false);
  });
  it('FoldOrder: the order matters', () => {
    expect(folded('fold-first', -4)(1)).toBe(0); expect(folded('move-first', -4)(1)).toBe(8); expect(folded('fold-first', -4)(3)).toBe(-4); expect(folded('move-first', 4)(1)).toBe(0);
    for (const initial of ['fold-first', 'move-first']) for (const initialK of [-4, 0, 1.5]) expect(html('FoldOrder', { initial, initialK })).not.toMatch(/NaN|undefined|katex-error/);
    for (const initialA of [-2, 0, 3]) expect(html('DistanceLab', { initialA })).not.toMatch(/NaN|undefined|katex-error/);
  });
});

it('g10-functions: no frontmatter field shows stray quotes or a doubled backslash', () => {
  const root = 'src/content/lessons/g10-functions';
  const files = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.mdx'));
  expect(files.length).toBe(27);
  for (const f of files) expect(readFileSync(`${root}/${f}`, 'utf8').split('---')[1], f).not.toMatch(/\\"|\\\\\\/);
});
