import { describe, expect, it } from 'vitest';
import { ID, INTEGRANDS, sameGraph, STUDIES, transform, trueArea, turnover } from '../src/lib/plot/functions';
import { simpson, solidEdges, toViewer, type V3 } from '../src/lib/plot/math';
import { angleOf, body } from '../src/components/sims/SolidAngles';
import { build } from '../src/components/sims/LocusBuilder';
import { conicPoint } from '../src/components/sims/ConicExplorer';
import { formula } from '../src/components/sims/TransformLab';
import { comboTex } from '../src/components/sims/VectorAdd3D';
import { cutSquare } from '../src/components/sims/InfiniteSquares';
const d = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
describe('function studies', () => {
  for (const s of STUDIES) it(s.id, () => {
    for (let i = 1; i < 12; i++) { const x = Math.max(s.from ?? -99, s.x[0]) + (i * (s.x[1] - Math.max(s.from ?? -99, s.x[0]))) / 12; expect(d(s.f, x)).toBeCloseTo(s.f1(x), 5); expect(d(s.f1, x)).toBeCloseTo(s.f2(x), 5); }
    for (const e of s.ext) { expect(s.f1(e.x)).toBeCloseTo(0, 9); expect(s.f2(e.x) < 0).toBe(e.kind === 'מקסימום'); } for (const e of s.inf) { expect(s.f2(e.x)).toBeCloseTo(0, 9); expect(s.f2(e.x - 0.05) * s.f2(e.x + 0.05)).toBeLessThan(0); }
  });
});
describe('integrals', () => {
  for (const g of INTEGRANDS) it(g.id, () => { expect(simpson(g.f, g.a, g.b)).toBeCloseTo(g.F(g.b) - g.F(g.a), 6); expect(trueArea(g, g.a, g.b)).toBeCloseTo(simpson((x) => Math.abs(g.f(x)), g.a, g.b, 40000), 5); for (const z of g.zeros) expect(g.f(z)).toBeCloseTo(0); });
});
describe('transformations and growth', () => {
  it('equivalent forms match', () => { expect(sameGraph(transform(Math.exp, { ...ID, h: -Math.log(2) }), transform(Math.exp, { ...ID, a: 2 }))).toBe(true); expect(sameGraph(Math.exp, transform(Math.exp, { ...ID, k: 0.5 }))).toBe(false); });
  it('formulas', () => { expect(formula('ln', { ...ID, h: 2 })).toBe('\\ln(x-2)'); expect(formula('exp', { ...ID, a: -1, k: 3 })).toBe('-e^{x}+3'); expect(formula('exp', { ...ID, flip: true, h: 1 })).toBe('e^{-x+1}'); expect(formula('ln', { ...ID, abs: 'in' })).toBe('\\ln |x|'); });
  it('turnover', () => { expect(turnover(0.8)).toBeCloseTo(3.1063, 3); expect(turnover(1)).toBeNull(); expect(turnover(2)).toBe(1); });
});
describe('solids', () => {
  it('angle triangles really have the right angle, for every solid', () => {
    for (const id of ['pyramid', 'box', 'prism'] as const) for (const g of body(id, 6, 8, 7).angles) { const [v, r, x] = g.tri; expect(angleOf([r, v, x]), g.id).toBeCloseTo(90); }
    expect(angleOf(body('pyramid', 6, 8, 5).angles[0].tri)).toBeCloseTo(45); expect(angleOf(body('prism', 6, 8, 5).angles[1].tri)).toBeCloseTo(46.17, 1); expect(angleOf(body('box', 4, 4, 4).angles[0].tri)).toBeCloseTo(35.264, 2);
  });
  it('a box from a general direction hides exactly three edges', () => { const b = body('box', 1, 1, 1); expect(solidEdges(b.verts, b.faces, toViewer(-28, 22) as V3).filter((e) => e.hidden)).toHaveLength(3); });
});
describe('conics and loci', () => {
  it('focal properties', () => { for (let t = 5; t < 360; t += 25) { const e = conicPoint('ellipse', t, 5, 3); expect(Math.hypot(e.x - 4, e.y) + Math.hypot(e.x + 4, e.y)).toBeCloseTo(10); } for (const t of [-5, 0, 3, 1003]) { const h = conicPoint('hyperbola', t, 3, 4); expect(Math.abs(Math.hypot(h.x - 5, h.y) - Math.hypot(h.x + 5, h.y))).toBeCloseTo(6); } });
  it('constructions satisfy the printed equations', () => {
    for (let t = 7; t < 360; t += 13) { const m = build('mid', t, { x: 5, y: 1 }, 0).Q!; expect((m.x - 2.5) ** 2 + (m.y - 0.5) ** 2).toBeCloseTo(4); const e = build('fold', t, { x: 0, y: 0 }, 1.5).Q!; expect(e.x ** 2 / 4 + e.y ** 2 / 1.75).toBeCloseTo(1); const h = build('fold', t, { x: 0, y: 0 }, 3).Q; if (h) expect(h.x ** 2 / 4 - h.y ** 2 / 5).toBeCloseTo(1, 4); const q = build('direct', t, { x: 0, y: 0 }, 2).Q!; expect(q.y ** 2).toBeCloseTo(4 * q.x); const s = build('press', t, { x: 0, y: 0 }, 0.4).Q!; expect(s.x ** 2 / 25 + s.y ** 2 / 4).toBeCloseTo(1); }
  });
});
it('small helpers', () => { expect(comboTex([1, -0.5, 0])).toBe('\\underline u-0.5\\underline v'); expect(comboTex([0, 0, 0])).toBe('\\underline 0'); const c = cutSquare(0.5, 5); expect(c.cuts.reduce((s, r) => s + r.w * r.h, 0)).toBeCloseTo(1 - 1 / 32); });
