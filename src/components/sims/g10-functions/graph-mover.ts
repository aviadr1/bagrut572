/** The graphs of GraphMover and what can be said about them after a change. No React. */
import { broken, ZIGZAG } from '../../../data/topics/g10-functions/graphs';
import { fmt, near, sgn } from '../../../lib/plot/math';
import { ID, transform, type Trans } from '../../../lib/plot/functions';
import wording from '../../../data/sim-copy/GraphMover.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

export type Base = 'square' | 'bowl' | 'cubic' | 'zigzag';
type Mark = { x: number; y: number; kind: 'max' | 'min' };
interface Graph { f: (x: number) => number; name: string; poly?: (u: string, simple: boolean) => string; sum?: true; marks: Mark[]; anchor: [number, number]; dom?: [number, number] }
export const GRAPHS: Record<Base, Graph> = {
  square: { f: (x) => x * x, name: 'x^2', poly: (u) => `${u}^2`, marks: [{ x: 0, y: 0, kind: 'min' }], anchor: [0, 0] },
  bowl: { f: (x) => x * x - 4, name: 'x^2-4', poly: (u) => `${u}^2-4`, sum: true, marks: [{ x: 0, y: -4, kind: 'min' }], anchor: [0, -4] },
  cubic: { f: (x) => x ** 3 - 3 * x, name: 'x^3-3x', poly: (u) => `${u}^3-3${u}`, sum: true, marks: [{ x: -1, y: 2, kind: 'max' }, { x: 1, y: -2, kind: 'min' }], anchor: [-1, 2] },
  zigzag: { f: broken(ZIGZAG), name: wording.readouts.name, marks: [{ x: -1, y: 2, kind: 'max' }, { x: 2, y: -1, kind: 'min' }], anchor: [-1, 2], dom: [-4, 5] },
};
export const trans = (o: Partial<Trans> = {}): Trans => ({ ...ID, ...o });
const coef = (a: number) => (a === 1 ? '' : a === -1 ? '-' : fmt(a));
/** g in the language of f: 2f(x-1)+3. */
export function inF(t: Trans): string {
  if (t.a === 0) return t.abs === 'out' ? fmt(Math.abs(t.k)) : fmt(t.k);
  const inner = t.flip ? (t.h === 0 ? '-x' : `-(x${sgn(-t.h)})`) : `x${sgn(-t.h)}`;
  const s = `${coef(t.a)}f(${inner})${sgn(t.k)}`; return t.abs === 'out' ? `|${s}|` : s;
}
/** The same g as an explicit expression, or null for a graph without one. */
export function explicit(b: Base, t: Trans): string | null {
  const G = GRAPHS[b]; if (!G.poly || t.a === 0) return null;
  const simple = t.h === 0 && !t.flip; const u = simple ? 'x' : t.flip ? (t.h === 0 ? '(-x)' : `(-(x${sgn(-t.h)}))`) : `(x${sgn(-t.h)})`;
  const body = G.poly(u, simple); const s = `${coef(t.a)}${G.sum && t.a !== 1 ? `(${body})` : body}${sgn(t.k)}`; return t.abs === 'out' ? `|${s}|` : s;
}
/** Zeros of g on its domain: sign changes on a fine grid, and extrema that touch the axis. null: g is 0 everywhere. */
export function zeros(b: Base, t: Trans): number[] | null {
  if (t.a === 0) return t.k === 0 ? null : [];
  const G = GRAPHS[b], g = transform(G.f, { ...t, abs: 'none' }), s = t.flip ? -1 : 1, at = (x: number) => t.h + s * x, out: number[] = [];
  const add = (x: number) => { if (!out.some((z) => near(z, x, 1e-4))) out.push(x); };
  const [lo, hi] = G.dom ?? [-8, 8], N = 1440;
  for (let i = 0; i <= N; i++) { const x = at(lo + ((hi - lo) * i) / N), y = g(x); if (Math.abs(y) < 1e-9) add(x); if (i) {
    let u = at(lo + ((hi - lo) * (i - 1)) / N), v = x; const gu = g(u); if (gu * y < 0 && Math.abs(gu) > 1e-9 && Math.abs(y) > 1e-9) { for (let k = 0; k < 50; k++) { const m = (u + v) / 2; if (g(u) * g(m) <= 0) v = m; else u = m; } add((u + v) / 2); } } }
  for (const m of G.marks) if (near(t.a * m.y + t.k, 0)) add(at(m.x));
  return out.sort((p, q) => p - q);
}
/** Local extrema of g inside its domain, from left to right. */
export function extrema(b: Base, t: Trans): Mark[] {
  if (t.a === 0) return []; const s = t.flip ? -1 : 1;
  const inner = GRAPHS[b].marks.map((m): Mark => { const y = t.a * m.y + t.k, up = (m.kind === 'max') === t.a > 0; return t.abs === 'out' && y < 0 ? { x: t.h + s * m.x, y: -y, kind: up ? 'min' : 'max' } : { x: t.h + s * m.x, y, kind: up ? 'max' : 'min' }; })
    // A top that lands exactly on the axis is folded away together with both its sides.
    .map((m): Mark => (t.abs === 'out' && near(m.y, 0) ? { ...m, kind: 'min' } : m));
  const corners = t.abs === 'out' ? (zeros(b, t) ?? []).filter((z) => !inner.some((m) => near(m.x, z, 1e-4))).map((z): Mark => ({ x: z, y: 0, kind: 'min' })) : [];
  return [...inner, ...corners].sort((p, q) => p.x - q.x);
}
export function words(t: Trans): string {
  const list = [t.flip && wording.readouts.list, t.a < 0 && wording.readouts.list2, t.a !== 0 && Math.abs(t.a) !== 1 && fillSim(wording.readouts.list3, Math.abs(t.a) > 1 ? wording.readouts.list4 : wording.readouts.list5, fmt(Math.abs(t.a))),
    t.h !== 0 && fillSim(wording.readouts.list6, t.h > 0 ? wording.readouts.list7 : wording.readouts.list8, fmt(Math.abs(t.h))), t.k !== 0 && fillSim(wording.readouts.list9, t.k > 0 ? wording.readouts.list10 : wording.readouts.list11, fmt(Math.abs(t.k))), t.abs === 'out' && wording.readouts.list12].filter(Boolean);
  return list.length ? list.join(', ') : wording.readouts.words;
}
export interface Goal { t: Partial<Trans>; why: string }
export const GOALS: Record<Base, Goal[]> = {
  square: [
    { t: { k: -3 }, why: wording.goals.square1.why },
    { t: { h: 2 }, why: wording.goals.square2.why },
    { t: { h: -1, a: -1, k: 4 }, why: wording.goals.square3.why }],
  bowl: [
    { t: { k: 4 }, why: wording.goals.bowl1.why },
    { t: { a: -1 }, why: wording.goals.bowl2.why },
    { t: { abs: 'out' }, why: wording.goals.bowl3.why }],
  cubic: [
    { t: { k: 2 }, why: wording.goals.cubic1.why },
    { t: { a: 2 }, why: wording.goals.cubic2.why },
    { t: { a: -1 }, why: wording.goals.cubic3.why }],
  zigzag: [
    { t: { h: 1 }, why: wording.goals.zigzag1.why },
    { t: { flip: true }, why: wording.goals.zigzag2.why },
    { t: { h: -2, k: -1 }, why: wording.goals.zigzag3.why },
    { t: { abs: 'out' }, why: wording.goals.zigzag4.why }],
};
