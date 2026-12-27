/** Exact numbers for lines through grid points: fractions and roots as LaTeX. No React. */
import type { P } from '../../../lib/plot/math';
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** n/d as LaTeX, reduced: 3, -\frac12. d must not be 0. */
export function fracTex(n: number, d: number): string {
  const g = gcd(n, d) || 1; const a = Math.abs(n / g), b = Math.abs(d / g); const s = n * d < 0 ? '-' : '';
  return b === 1 ? `${s}${a}` : `${s}\\frac{${a}}{${b}}`;
}
/** \sqrt{n} for a whole n, simplified: 5, 2\sqrt{5}. */
export function sqrtTex(n: number): string {
  let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i * k * k) === 0) k *= i;
  const rest = n / (k * k); return rest === 1 || n === 0 ? `${n === 0 ? 0 : k}` : `${k === 1 ? '' : k}\\sqrt{${rest}}`;
}
/** Slope as LaTeX, or null for a vertical line or one point. */
export const slopeTex = (a: P, b: P): string | null => (a.x === b.x ? null : fracTex(b.y - a.y, b.x - a.x));
/** Equation of the line through two different points. */
export function lineTex(a: P, b: P): string {
  const dx = b.x - a.x, dy = b.y - a.y; if (!dx) return `x=${a.x}`;
  const n = a.y * dx - dy * a.x; if (!dy) return `y=${a.y}`;
  const m = fracTex(dy, dx); const c = fracTex(n, dx);
  return `y=${m === '1' ? '' : m === '-1' ? '-' : m}x${n === 0 ? '' : c.startsWith('-') ? c : `+${c}`}`;
}
export const same = (a: P, b: P): boolean => a.x === b.x && a.y === b.y;
/** 0 exactly when the directions are parallel. */
export const cross = (a: P, b: P, c: P, d: P): number => (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
/** 0 exactly when the directions are perpendicular. */
export const dotOf = (a: P, b: P, c: P, d: P): number => (b.x - a.x) * (d.x - c.x) + (b.y - a.y) * (d.y - c.y);
export const len2 = (a: P, b: P): number => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
/** Meeting point of line ab with line cd as exact LaTeX and as numbers; null when they are parallel. */
export function meet(a: P, b: P, c: P, d: P): { at: P; tex: string } | null {
  const w = cross(a, b, c, d); if (!w) return null;
  const t = (c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x); const nx = a.x * w + t * (b.x - a.x), ny = a.y * w + t * (b.y - a.y);
  return { at: { x: nx / w, y: ny / w }, tex: `\\left(${fracTex(nx, w)},${fracTex(ny, w)}\\right)` };
}
export const par = (n: number): string => (n < 0 ? `(${n})` : `${n}`);
export const pt = (name: string, q: P): string => `${name}(${q.x},${q.y})`;
