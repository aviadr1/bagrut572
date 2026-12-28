import wording from '../../data/sim-copy/LociExplorer.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill.ts';
/** Definitions of the complex loci: one implicit function per condition, plus its description. */
import { apollonius, dist, dot, fmt, lerp, near, p, sgn, sq, sub, type P } from './math';
export type LocusId = 'circle' | 'bisector' | 'apollonius' | 'ellipse' | 'hyperbola' | 'parabola' | 're' | 'im' | 'zzbar' | 'resq' | 'imagratio' | 'ray';
export type Shape = 'מעגל' | 'ישר' | 'אליפסה' | 'היפרבולה' | 'פרבולה' | 'קרן' | 'קטע' | 'נקודה' | 'קבוצה ריקה';
export interface Locus { id: LocusId; chip: string; points: 0 | 1 | 2; k?: { name: string; min: number; max: number; step: number; init: number }; a: P; b: P }
export const LOCI: Locus[] = [
  { id: 'circle', chip: wording.loci.circle.chip, points: 1, k: { name: 'r', min: 0.5, max: 4, step: 0.5, init: 2 }, a: p(1, 1), b: p(0, 0) },
  { id: 'bisector', chip: wording.loci.bisector.chip, points: 2, a: p(-2, 0), b: p(2, 1), },
  { id: 'apollonius', chip: wording.loci.apollonius.chip, points: 2, k: { name: 'k', min: 0.25, max: 3, step: 0.25, init: 2 }, a: p(-2, 0), b: p(1, 0) },
  { id: 'ellipse', chip: wording.loci.ellipse.chip, points: 2, k: { name: '2a', min: 1, max: 9, step: 0.5, init: 6 }, a: p(-2, 0), b: p(2, 0) },
  { id: 'hyperbola', chip: wording.loci.hyperbola.chip, points: 2, k: { name: '2a', min: 0, max: 6, step: 0.5, init: 2 }, a: p(-2, 0), b: p(2, 0) },
  { id: 'parabola', chip: wording.loci.parabola.chip, points: 1, k: { name: 'k', min: -4, max: 4, step: 0.5, init: -1 }, a: p(1, 0), b: p(0, 0) },
  { id: 're', chip: wording.loci.re.chip, points: 0, k: { name: 'k', min: -4, max: 4, step: 0.5, init: 2 }, a: p(0, 0), b: p(0, 0) },
  { id: 'im', chip: wording.loci.im.chip, points: 0, k: { name: 'k', min: -3, max: 3, step: 0.5, init: 1 }, a: p(0, 0), b: p(0, 0) },
  { id: 'zzbar', chip: wording.loci.zzbar.chip, points: 0, k: { name: 'k', min: 0, max: 16, step: 1, init: 9 }, a: p(0, 0), b: p(0, 0) },
  { id: 'resq', chip: wording.loci.resq.chip, points: 0, k: { name: 'k', min: -9, max: 9, step: 1, init: 4 }, a: p(0, 0), b: p(0, 0) },
  { id: 'imagratio', chip: wording.loci.imagratio.chip, points: 2, a: p(-2, 0), b: p(2, 0) },
  { id: 'ray', chip: wording.loci.ray.chip, points: 1, k: { name: '\\theta', min: 0, max: 345, step: 15, init: 60 }, a: p(-1, -1), b: p(0, 0) },
];
const LINE_EPS = 1e-9;
/** Left and right sides of the condition at z, for the live comparison. */
export function sides(id: LocusId, z: P, a: P, b: P, k: number): [number, number] {
  const da = dist(z, a); const db = dist(z, b);
  switch (id) {
    case 'circle': return [da, k]; case 'bisector': return [da, db]; case 'apollonius': return [da, k * db];
    case 'ellipse': return [da + db, k]; case 'hyperbola': return [Math.abs(da - db), k]; case 'parabola': return [da, Math.abs(z.x - k)];
    case 're': return [z.x, k]; case 'im': return [z.y, k * z.x]; case 'zzbar': return [dot(z, z), k]; case 'resq': return [z.x * z.x - z.y * z.y, k];
    case 'imagratio': return [dot(sub(z, a), sub(z, b)), 0];
    case 'ray': { if (da < LINE_EPS) return [NaN, k]; let t = (Math.atan2(z.y - a.y, z.x - a.x) * 180) / Math.PI; if (t < -1e-9) t += 360; return [Math.abs(t) < 1e-9 ? 0 : t, k]; }
  }
}
/** Signed function whose zero set is the locus (away from degenerate cases, which `degenerate` handles). */
export const implicit = (id: LocusId, a: P, b: P, k: number) => (x: number, y: number): number => {
  const z = p(x, y);
  if (id === 'hyperbola') { const d = dist(z, a) - dist(z, b); return k === 0 ? d : d * d - k * k; }
  if (id === 'parabola') return (x - a.x) ** 2 + (y - a.y) ** 2 - (x - k) ** 2;
  const [l, r] = sides(id, z, a, b, k); return l - r;
};
/** What the locus is, including the degenerate cases that a contour would miss. */
export function describe(id: LocusId, a: P, b: P, k: number): { shape: Shape; tex: string; note: string } {
  const same = dist(a, b) < LINE_EPS; const D = dist(a, b); const mid = lerp(a, b, 0.5);
  switch (id) {
    case 'circle': return { shape: 'מעגל', tex: `${sq('x', a.x)}+${sq('y', a.y)}=${fmt(k * k)}`, note: wording.loci.circle.note };
    case 'bisector': return same ? { shape: 'ישר', tex: 'a=b', note: wording.loci.bisector.note } : { shape: 'ישר', tex: lineTex(2 * (b.x - a.x), 2 * (b.y - a.y), dot(a, a) - dot(b, b)), note: wording.loci.bisector.note2 };
    case 'apollonius': {
      if (same) return { shape: 'נקודה', tex: 'z=a', note: wording.loci.apollonius.note };
      const c = apollonius(a, b, k); if (!c) return { ...describe('bisector', a, b, 1), note: wording.loci.apollonius.note2 };
      return { shape: 'מעגל', tex: `${sq('x', c.c.x)}+${sq('y', c.c.y)}${Math.abs(c.r * c.r * 100 - Math.round(c.r * c.r * 100)) < 1e-7 ? '=' : '\\approx'}${fmt(c.r * c.r)}`, note: wording.loci.apollonius.note3 };
    }
    case 'ellipse': {
      if (k < D - LINE_EPS) return { shape: 'קבוצה ריקה', tex: `2a<|z_1-z_2|`, note: fillSim(wording.loci.ellipse.note, fmt(D)) };
      if (k < D + LINE_EPS) return { shape: 'קטע', tex: `2a=|z_1-z_2|`, note: wording.loci.ellipse.note2 };
      if (same) return { shape: 'מעגל', tex: `${sq('x', a.x)}+${sq('y', a.y)}=${fmt((k * k) / 4)}`, note: wording.loci.ellipse.note3 };
      const c2 = (D * D) / 4; const a2 = (k * k) / 4; return { shape: 'אליפסה', tex: axis(a, b) ? `\\frac{${sq('x', mid.x)}}{${fmt(a.y === b.y ? a2 : a2 - c2)}}+\\frac{${sq('y', mid.y)}}{${fmt(a.y === b.y ? a2 - c2 : a2)}}=1` : `a^2=${fmt(a2)},\\;b^2=${fmt(a2 - c2)}`, note: wording.loci.ellipse.note4 };
    }
    case 'hyperbola': {
      if (same) return { shape: k ? 'קבוצה ריקה' : 'ישר', tex: 'z_1=z_2', note: k ? wording.loci.hyperbola.note : wording.loci.hyperbola.note2 };
      if (k > D + LINE_EPS) return { shape: 'קבוצה ריקה', tex: `2a>|z_1-z_2|`, note: fillSim(wording.loci.hyperbola.note3, fmt(D)) };
      if (k > D - LINE_EPS) return { shape: 'קרן', tex: `2a=|z_1-z_2|`, note: wording.loci.hyperbola.note4 };
      if (k === 0) return { ...describe('bisector', a, b, 1), note: wording.loci.hyperbola.note5 };
      const c2 = (D * D) / 4; const a2 = (k * k) / 4; const h = a.y === b.y; return { shape: 'היפרבולה', tex: axis(a, b) ? `\\frac{${sq(h ? 'x' : 'y', h ? mid.x : mid.y)}}{${fmt(a2)}}-\\frac{${sq(h ? 'y' : 'x', h ? mid.y : mid.x)}}{${fmt(c2 - a2)}}=1` : `a^2=${fmt(a2)},\\;b^2=${fmt(c2 - a2)}`, note: wording.loci.hyperbola.note6 };
    }
    case 'parabola': return Math.abs(a.x - k) < LINE_EPS ? { shape: 'ישר', tex: lineTex(0, 1, -a.y), note: wording.loci.parabola.note } : { shape: 'פרבולה', tex: `${sq('y', a.y)}=${fmt(2 * (a.x - k))}${near(a.x + k, 0) ? 'x' : `\\left(x${sgn(-(a.x + k) / 2)}\\right)`}`, note: wording.loci.parabola.note2 };
    case 're': return { shape: 'ישר', tex: `x=${fmt(k)}`, note: wording.loci.re.note };
    case 'im': return { shape: 'ישר', tex: lineTex(k, -1, 0), note: wording.loci.im.note };
    case 'zzbar': return k === 0 ? { shape: 'נקודה', tex: 'z=0', note: wording.loci.zzbar.note } : { shape: 'מעגל', tex: `x^2+y^2=${fmt(k)}`, note: wording.loci.zzbar.note2 };
    case 'resq': return k === 0 ? { shape: 'ישר', tex: 'y=\\pm x', note: wording.loci.resq.note } : { shape: 'היפרבולה', tex: k > 0 ? `x^2-y^2=${fmt(k)}` : `y^2-x^2=${fmt(-k)}`, note: wording.loci.resq.note2 };
    case 'imagratio': return same ? { shape: 'קבוצה ריקה', tex: 'a=b', note: wording.loci.imagratio.note } : { shape: 'מעגל', tex: `${sq('x', mid.x)}+${sq('y', mid.y)}=${fmt((D * D) / 4)}`, note: wording.loci.imagratio.note2 };
    case 'ray': return { shape: 'קרן', tex: `\\arg(z-a)=${fmt(k)}^\\circ`, note: wording.loci.ray.note };
  }
}
const axis = (a: P, b: P) => Math.abs(a.x - b.x) < LINE_EPS || Math.abs(a.y - b.y) < LINE_EPS;
/** Ax + By + C = 0 with small whole coefficients when possible. */
export function lineTex(A: number, B: number, Cc: number): string {
  if (Math.abs(B) < LINE_EPS) return `x=${fmt(-Cc / A)}`;
  const m = -A / B; const n = -Cc / B; const slope = fmt(m, 3); const sTex = slope === '0' ? '' : slope === '1' ? 'x' : slope === '-1' ? '-x' : `${slope}x`;
  const approx = Math.abs(m * 1000 - Math.round(m * 1000)) > 1e-6 || Math.abs(n * 1000 - Math.round(n * 1000)) > 1e-6;
  return `y${approx ? '\\approx ' : '='}${sTex}${sTex ? sgn(n, 3) : fmt(n, 3)}`;
}
