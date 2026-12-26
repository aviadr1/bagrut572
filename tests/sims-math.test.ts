import { xStep } from '../src/lib/plot/Plot';
import { describe as group, expect, it } from 'vitest';
import * as M from '../src/lib/plot/math';
import { describe, implicit, lineTex, LOCI, sides } from '../src/lib/plot/loci';
const { p } = M;
const close = (a: M.P, b: M.P, d = 9) => { expect(a.x).toBeCloseTo(b.x, d); expect(a.y).toBeCloseTo(b.y, d); };

group('complex numbers', () => {
  it('multiplies, inverts and handles zero', () => {
    close(M.mul(p(2, 1), p(1, 1)), p(1, 3)); close(M.inv(p(3, 4))!, p(0.12, -0.16));
    expect(M.inv(p(0, 0))).toBeNull(); expect(M.argDeg(p(0, 0))).toBeNull(); expect(M.argDeg(p(-1, -1))).toBeCloseTo(225); expect(M.argDeg(p(1, -0))).toBe(0);
  });
  it('de Moivre matches repeated multiplication', () => {
    const z = { r: 1.3, deg: 77 }; let w = p(1, 0);
    for (let n = 1; n <= 12; n++) { w = M.mul(w, M.toP(z)); close(M.toP(M.powPolar(z, n)), w, 8); }
  });
  it('roots solve z^n = w and sum to zero', () => {
    for (let n = 2; n <= 12; n++) { const w = { r: 1.7, deg: 95 }; const rs = M.nthRoots(w, n); expect(rs).toHaveLength(n);
      for (const r of rs) close(M.toP(M.powPolar(r, n)), M.toP(w), 8); close(rs.map(M.toP).reduce(M.add), p(0, 0), 8); }
  });
});
group('geometric sequences', () => {
  it('polygonOf gives the period', () => {
    expect(M.polygonOf({ r: 1, deg: 72 })).toEqual({ k: 5, turns: 1 }); expect(M.polygonOf({ r: 1, deg: 144 })).toEqual({ k: 5, turns: 2 }); expect(M.polygonOf({ r: 1, deg: 300 })).toEqual({ k: 6, turns: 1 });
    expect(M.polygonOf({ r: 1, deg: 0 })?.k).toBe(1); expect(M.polygonOf({ r: 0.9, deg: 72 })).toBeNull();
  });
  it('partial sums match the closed form, and q = 1 is safe', () => {
    const a = p(1.5, -0.5); const q = M.toP({ r: 0.8, deg: 50 }); const S = M.partialSums(a, q, 200); close(S[200], M.sumCentre(a, q)!, 8);
    expect(M.sumCentre(a, p(1, 0))).toBeNull(); close(M.partialSums(a, p(1, 0), 4)[4], p(6, -2)); close(M.partialSums(a, M.toP({ r: 1, deg: 45 }), 8)[8], p(0, 0));
    expect(M.geoSumReal(3, 1, 5)).toBe(15); expect(M.geoSumReal(1, -0.5, 3)).toBeCloseTo(0.75);
  });
  it('z1 with q = 0 has no NaN', () => { for (const t of M.geoTerms({ r: 2, deg: 30 }, { r: 0, deg: 0 }, 6)) expect(Number.isFinite(t.r + t.deg)).toBe(true); });
  it('real and imaginary terms', () => { expect(M.isReal({ r: 1, deg: 180 })).toBe(true); expect(M.isImag({ r: 1, deg: 270 })).toBe(true); expect(M.isImag({ r: 1, deg: 45 })).toBe(false); });
});
group('loci', () => {
  const box = { x0: -6, x1: 6, y0: -6, y1: 6 };
  it('every contour point satisfies its condition', () => {
    for (const l of LOCI.filter((x) => x.id !== 'ray')) { const k = l.k?.init ?? 0; const segs = M.contour(implicit(l.id, l.a, l.b, k), box); expect(segs.length, l.id).toBeGreaterThan(10);
      for (const [s] of segs) { const [u, v] = sides(l.id, s, l.a, l.b, k); expect(Math.abs(u - v), l.id).toBeLessThan(0.1); } }
  });
  it('apollonius circle', () => { const c = M.apollonius(p(-2, 0), p(1, 0), 2)!; close(c.c, p(2, 0)); expect(c.r).toBeCloseTo(2); expect(M.apollonius(p(-2, 0), p(1, 0), 1)).toBeNull(); });
  it('describes shapes, equations and degenerate cases', () => {
    const a = p(-2, 0); const b = p(2, 0);
    expect(describe('ellipse', a, b, 6).tex).toBe('\\frac{x^2}{9}+\\frac{y^2}{5}=1'); expect(describe('ellipse', a, b, 4).shape).toBe('קטע'); expect(describe('ellipse', a, b, 3).shape).toBe('קבוצה ריקה');
    expect(describe('hyperbola', a, b, 2).tex).toBe('\\frac{x^2}{1}-\\frac{y^2}{3}=1'); expect(describe('hyperbola', a, b, 5).shape).toBe('קבוצה ריקה');
    expect(describe('apollonius', p(-2, 0), p(1, 0), 2).tex).toBe('(x-2)^2+y^2=4'); expect(describe('apollonius', a, b, 1).shape).toBe('ישר');
    expect(describe('parabola', p(1, 0), b, -1).tex).toBe('y^2=4x'); expect(describe('bisector', a, p(2, 1), 0).shape).toBe('ישר');
  });
  it('bisector equation is right', () => { const a = p(-2, 0); const b = p(2, 1); expect(describe('bisector', a, b, 0).tex).toBe('y=-4x+0.5'); expect(M.dist(p(0, 0.5), a)).toBeCloseTo(M.dist(p(0, 0.5), b)); expect(lineTex(1, 0, -3)).toBe('x=3'); });
});
group('fold construction', () => {
  it('gives an ellipse or a hyperbola', () => {
    for (let t = 5; t < 360; t += 20) { const f1 = p(0, 0); const m = M.toP({ r: 6, deg: t });
      const e = M.foldPoint(f1, p(3, 0), m)!; expect(M.dist(e, f1) + M.dist(e, p(3, 0))).toBeCloseTo(6);
      const h = M.foldPoint(f1, p(9, 0), m); if (h) expect(Math.abs(M.dist(h, f1) - M.dist(h, p(9, 0)))).toBeCloseTo(6); }
  });
});
group('3D and calculus', () => {
  it('line and plane', () => {
    expect(M.linePlane([0, 0, 1], [1, 0, 0], [0, 0, 1], 0)).toEqual({ kind: 'parallel', dist: 1 }); expect(M.linePlane([0, 0, 0], [1, 0, 0], [0, 0, 1], 0).kind).toBe('inside');
    const m = M.linePlane([0, 0, 2], [1, 0, -1], [0, 0, 1], 0); expect(m.kind).toBe('meet'); if (m.kind === 'meet') { expect(m.point).toEqual([2, 0, 0]); expect(m.angle).toBeCloseTo(45); } expect(M.linePlane([0, 0, 0], [0, 0, 0], [0, 0, 1], 0).kind).toBe('invalid');
  });
  it('integrates', () => { expect(M.simpson((x) => 1 / x, 1, Math.E)).toBeCloseTo(1, 8); expect(M.riemann(Math.exp, 0, 1, 2000)).toBeCloseTo(Math.E - 1, 5); });
});
group('formatting', () => {
  it('numbers and complex numbers', () => {
    expect(M.fmt(-0.001)).toBe('0'); expect(M.fmt(2.5)).toBe('2.5'); expect(M.fmt(10)).toBe('10'); expect(M.fmt(100, 0)).toBe('100'); expect(M.fmt(NaN)).toBe('?'); expect(M.eq(1 / 3)).toBe('\\approx 0.33'); expect(M.eq(0.5)).toBe('= 0.5');
    expect(M.cTex(p(0, -1))).toBe('-i'); expect(M.cTex(p(2, 1))).toBe('2+i'); expect(M.cTex(p(0, 0))).toBe('0'); expect(M.cTex(p(-1, -2.5))).toBe('-1-2.5i'); expect(M.cis({ r: 1, deg: 60 })).toBe('\\text{cis}\\,60^\\circ'); expect(M.sq('x', -2)).toBe('(x+2)^2');
  });
  it('polar snapping', () => { expect(M.snapPolar(M.toP({ r: 0.98, deg: 71 }))).toEqual({ r: 1, deg: 72 }); expect(M.snapPolar(p(0, 0)).r).toBe(0); expect(M.snapPolar(M.toP({ r: 1.5, deg: 359.6 })).deg).toBe(0); });
});

group('ticks of an index axis', () => {
  for (const w of [260, 350, 560, 900]) for (const span of [2.6, 3.5, 4.6, 8.8]) it(`n axis of length ${span} at ${w}px has whole steps`, () => expect(xStep(span, w, 'n') % 1).toBe(0));
  it('other axes keep fractions', () => expect(xStep(2.6, 560, 'x')).toBeLessThan(1));
});
