/** Small parts of the drawings of these pages. Not a component of a page. */
import { C, Dot, Label, Poly, Seg } from '../../../lib/plot/Plot';
import { p, type P } from '../../../lib/plot/math';

export const mid = (a: P, b: P): P => p((a.x + b.x) / 2, (a.y + b.y) / 2);
export const len = (a: P, b: P): number => Math.hypot(a.x - b.x, a.y - b.y);
/** A corner with its name, pushed away from `from`. */
export function Corner({ at, name, from, color = C.a }: { at: P; name: string; from: P; color?: string }) {
  const d = len(at, from) || 1, ux = (at.x - from.x) / d, uy = (at.y - from.y) / d;
  return <><Dot at={at} r={4.5} fill={color} /><Label at={at} text={name} anchor="middle" dx={16 * ux} dy={5 - 16 * uy} fill={C.fg} size={17} /></>;
}
export const Shape = ({ pts, color = C.a, fill = 0.12, width = 3 }: { pts: P[]; color?: string; fill?: number; width?: number }) => <Poly pts={pts} close stroke={color} width={width} fill={color} fillOpacity={fill} />;
export const Line = ({ a, b, color = C.b, dash }: { a: P; b: P; color?: string; dash?: string }) => <Seg a={a} b={b} stroke={color} width={3} dash={dash} />;
