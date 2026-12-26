/** The site motif: terms z, zq, zq^2, ... of a geometric sequence in the Gauss plane. */
export type Pt = [re: number, im: number];

export function terms(z: Pt, r: number, deg: number, count: number): Pt[] {
  const t = (deg * Math.PI) / 180;
  const q: Pt = [r * Math.cos(t), r * Math.sin(t)];
  const out: Pt[] = [z];
  for (let i = 1; i < count; i++) {
    const [a, b] = out[i - 1];
    out.push([a * q[0] - b * q[1], a * q[1] + b * q[0]]);
  }
  return out;
}

const f = (x: number) => +x.toFixed(4);
/** SVG has y pointing down, the plane has Im pointing up. */
export const xy = ([a, b]: Pt) => `${f(a)} ${f(-b)}`;
/** One closed triangle 0, zq^n, zq^(n+1). All of them are similar to each other. */
export const triangles = (p: Pt[]) => p.slice(1).map((b, i) => `M0 0L${xy(p[i])}L${xy(b)}Z`);
export const pathOf = (p: Pt[]) => 'M' + p.map(xy).join('L');
