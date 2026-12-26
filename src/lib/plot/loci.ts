/** Definitions of the complex loci: one implicit function per condition, plus its description. */
import { apollonius, dist, dot, fmt, lerp, near, p, sgn, sq, sub, type P } from './math';
export type LocusId = 'circle' | 'bisector' | 'apollonius' | 'ellipse' | 'hyperbola' | 'parabola' | 're' | 'im' | 'zzbar' | 'resq' | 'imagratio' | 'ray';
export type Shape = 'מעגל' | 'ישר' | 'אליפסה' | 'היפרבולה' | 'פרבולה' | 'קרן' | 'קטע' | 'נקודה' | 'קבוצה ריקה';
export interface Locus { id: LocusId; chip: string; points: 0 | 1 | 2; k?: { name: string; min: number; max: number; step: number; init: number }; a: P; b: P }
export const LOCI: Locus[] = [
  { id: 'circle', chip: '$|z-a|=r$', points: 1, k: { name: 'r', min: 0.5, max: 4, step: 0.5, init: 2 }, a: p(1, 1), b: p(0, 0) },
  { id: 'bisector', chip: '$|z-a|=|z-b|$', points: 2, a: p(-2, 0), b: p(2, 1), },
  { id: 'apollonius', chip: '$|z-a|=k|z-b|$', points: 2, k: { name: 'k', min: 0.25, max: 3, step: 0.25, init: 2 }, a: p(-2, 0), b: p(1, 0) },
  { id: 'ellipse', chip: '$|z-z_1|+|z-z_2|=2a$', points: 2, k: { name: '2a', min: 1, max: 9, step: 0.5, init: 6 }, a: p(-2, 0), b: p(2, 0) },
  { id: 'hyperbola', chip: '$\\big||z-z_1|-|z-z_2|\\big|=2a$', points: 2, k: { name: '2a', min: 0, max: 6, step: 0.5, init: 2 }, a: p(-2, 0), b: p(2, 0) },
  { id: 'parabola', chip: '$|z-a|=|\\text{Re}\\,z-k|$', points: 1, k: { name: 'k', min: -4, max: 4, step: 0.5, init: -1 }, a: p(1, 0), b: p(0, 0) },
  { id: 're', chip: '$\\text{Re}\\,z=k$', points: 0, k: { name: 'k', min: -4, max: 4, step: 0.5, init: 2 }, a: p(0, 0), b: p(0, 0) },
  { id: 'im', chip: '$\\text{Im}\\,z=k\\,\\text{Re}\\,z$', points: 0, k: { name: 'k', min: -3, max: 3, step: 0.5, init: 1 }, a: p(0, 0), b: p(0, 0) },
  { id: 'zzbar', chip: '$z\\cdot\\overline z=k$', points: 0, k: { name: 'k', min: 0, max: 16, step: 1, init: 9 }, a: p(0, 0), b: p(0, 0) },
  { id: 'resq', chip: '$\\text{Re}(z^2)=k$', points: 0, k: { name: 'k', min: -9, max: 9, step: 1, init: 4 }, a: p(0, 0), b: p(0, 0) },
  { id: 'imagratio', chip: '$\\frac{z-a}{z-b}$ מדומה טהור', points: 2, a: p(-2, 0), b: p(2, 0) },
  { id: 'ray', chip: '$\\arg(z-a)=\\theta$', points: 1, k: { name: '\\theta', min: 0, max: 345, step: 15, init: 60 }, a: p(-1, -1), b: p(0, 0) },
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
    case 'circle': return { shape: 'מעגל', tex: `${sq('x', a.x)}+${sq('y', a.y)}=${fmt(k * k)}`, note: 'מרחק קבוע מ־$a$: מעגל שמרכזו $a$ ורדיוסו $r$.' };
    case 'bisector': return same ? { shape: 'ישר', tex: 'a=b', note: '$a=b$: כל נקודה במישור מקיימת את התנאי.' } : { shape: 'ישר', tex: lineTex(2 * (b.x - a.x), 2 * (b.y - a.y), dot(a, a) - dot(b, b)), note: 'מרחקים שווים מ־$a$ ומ־$b$: האנך האמצעי לקטע $ab$.' };
    case 'apollonius': {
      if (same) return { shape: 'נקודה', tex: 'z=a', note: '$a=b$: רק $z=a$ (או כל המישור כש־$k=1$).' };
      const c = apollonius(a, b, k); if (!c) return { ...describe('bisector', a, b, 1), note: '$k=1$: המעגל נפתח לישר, האנך האמצעי.' };
      return { shape: 'מעגל', tex: `${sq('x', c.c.x)}+${sq('y', c.c.y)}${Math.abs(c.r * c.r * 100 - Math.round(c.r * c.r * 100)) < 1e-7 ? '=' : '\\approx'}${fmt(c.r * c.r)}`, note: 'יחס מרחקים קבוע ושונה מ־$1$: מעגל אפולוניוס. המרכז על הישר $ab$, אבל **לא** ב־$a$ ולא ב־$b$.' };
    }
    case 'ellipse': {
      if (k < D - LINE_EPS) return { shape: 'קבוצה ריקה', tex: `2a<|z_1-z_2|`, note: `הסכום קטן מהמרחק $|z_1-z_2|\\approx${fmt(D)}$: לפי אי־שוויון המשולש אין אף נקודה.` };
      if (k < D + LINE_EPS) return { shape: 'קטע', tex: `2a=|z_1-z_2|`, note: 'הסכום שווה בדיוק למרחק בין המוקדים: האליפסה נמעכת לקטע $z_1z_2$.' };
      if (same) return { shape: 'מעגל', tex: `${sq('x', a.x)}+${sq('y', a.y)}=${fmt((k * k) / 4)}`, note: 'המוקדים התלכדו: מעגל.' };
      const c2 = (D * D) / 4; const a2 = (k * k) / 4; return { shape: 'אליפסה', tex: axis(a, b) ? `\\frac{${sq('x', mid.x)}}{${fmt(a.y === b.y ? a2 : a2 - c2)}}+\\frac{${sq('y', mid.y)}}{${fmt(a.y === b.y ? a2 - c2 : a2)}}=1` : `a^2=${fmt(a2)},\\;b^2=${fmt(a2 - c2)}`, note: 'סכום מרחקים קבוע: אליפסה שמוקדיה $z_1$ ו־$z_2$.' };
    }
    case 'hyperbola': {
      if (same) return { shape: k ? 'קבוצה ריקה' : 'ישר', tex: 'z_1=z_2', note: k ? 'המוקדים התלכדו, ולכן ההפרש תמיד $0$.' : 'כל המישור.' };
      if (k > D + LINE_EPS) return { shape: 'קבוצה ריקה', tex: `2a>|z_1-z_2|`, note: `ההפרש לא יכול לעלות על $|z_1-z_2|\\approx${fmt(D)}$.` };
      if (k > D - LINE_EPS) return { shape: 'קרן', tex: `2a=|z_1-z_2|`, note: 'שתי קרניים: המשכי הקטע $z_1z_2$ משני צדדיו.' };
      if (k === 0) return { ...describe('bisector', a, b, 1), note: 'הפרש $0$: האנך האמצעי.' };
      const c2 = (D * D) / 4; const a2 = (k * k) / 4; const h = a.y === b.y; return { shape: 'היפרבולה', tex: axis(a, b) ? `\\frac{${sq(h ? 'x' : 'y', h ? mid.x : mid.y)}}{${fmt(a2)}}-\\frac{${sq(h ? 'y' : 'x', h ? mid.y : mid.x)}}{${fmt(c2 - a2)}}=1` : `a^2=${fmt(a2)},\\;b^2=${fmt(c2 - a2)}`, note: 'הפרש מרחקים קבוע: היפרבולה שמוקדיה $z_1$ ו־$z_2$.' };
    }
    case 'parabola': return Math.abs(a.x - k) < LINE_EPS ? { shape: 'ישר', tex: lineTex(0, 1, -a.y), note: '$a$ נמצא על הישר עצמו: הפרבולה מתנוונת לישר.' } : { shape: 'פרבולה', tex: `${sq('y', a.y)}=${fmt(2 * (a.x - k))}${near(a.x + k, 0) ? 'x' : `\\left(x${sgn(-(a.x + k) / 2)}\\right)`}`, note: 'מרחק מנקודה שווה למרחק מישר: פרבולה עם מוקד $a$ ומדריך $x=k$.' };
    case 're': return { shape: 'ישר', tex: `x=${fmt(k)}`, note: '$\\text{Re}\\,z=x$, ולכן זה ישר אנכי.' };
    case 'im': return { shape: 'ישר', tex: lineTex(k, -1, 0), note: 'מציבים $z=x+yi$ ומקבלים ישר דרך הראשית.' };
    case 'zzbar': return k === 0 ? { shape: 'נקודה', tex: 'z=0', note: '$|z|^2=0$ רק בראשית.' } : { shape: 'מעגל', tex: `x^2+y^2=${fmt(k)}`, note: '$z\\cdot\\overline z=|z|^2$, ולכן זה מעגל סביב הראשית ברדיוס $\\sqrt k$.' };
    case 'resq': return k === 0 ? { shape: 'ישר', tex: 'y=\\pm x', note: 'שני ישרים: $x^2=y^2$.' } : { shape: 'היפרבולה', tex: k > 0 ? `x^2-y^2=${fmt(k)}` : `y^2-x^2=${fmt(-k)}`, note: '$(x+yi)^2=(x^2-y^2)+2xyi$, ולכן זו היפרבולה שווה־שוקיים.' };
    case 'imagratio': return same ? { shape: 'קבוצה ריקה', tex: 'a=b', note: 'המנה שווה $1$ תמיד.' } : { shape: 'מעגל', tex: `${sq('x', mid.x)}+${sq('y', mid.y)}=${fmt((D * D) / 4)}`, note: 'מנה מדומה טהורה פירושה זווית ישרה $\\angle azb$: מעגל שקוטרו $ab$, בלי $a$ ובלי $b$.' };
    case 'ray': return { shape: 'קרן', tex: `\\arg(z-a)=${fmt(k)}^\\circ`, note: 'כיוון קבוע מ־$a$: קרן שיוצאת מ־$a$, בלי הנקודה $a$ עצמה ובלי הצד השני של הישר.' };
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
