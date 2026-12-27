/** Small pieces for the scenes of the grade 10 lesson openings, in the shape `ideas/Drawing.astro` takes. */
type P = [number, number];
type C = 1 | 2 | 3 | 4 | 5;
/** A closed shape. The number of points must divide 240, so that the corners stay sharp. */
export const poly = (pts: P[], color: C = 1, more: object = {}) => {
  const at = (t: number, k: 0 | 1) => { const i = Math.min(Math.floor(t + 1e-9), pts.length - 1), a = pts[i]!, b = pts[(i + 1) % pts.length]!; return a[k] + (b[k] - a[k]) * (t - i); };
  return { x: (t: number) => at(t, 0), y: (t: number) => at(t, 1), t: [0, pts.length] as P, color, fill: true, thin: true, ...more };
};
export const rect = (x: number, y: number, w: number, h: number, color: C = 1, more: object = {}) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color, more);
export const circle = (x: number, y: number, r: number, color: C = 1, more: object = {}) => ({ x: (t: number) => x + r * Math.cos(t), y: (t: number) => y + r * Math.sin(t), t: [0, 6.2832] as P, color, fill: true, thin: true, ...more });
/** A person of height h who stands at (x, y). `hand` = where the right hand is. */
export const person = (x: number, y: number, h: number, hand: P = [x + 0.24 * h, y + 0.4 * h], color: C = 4) => ({
  curves: [circle(x, y + 0.87 * h, 0.13 * h, color)],
  segments: ([[[x, y + 0.74 * h], [x, y + 0.38 * h]], [[x, y + 0.38 * h], [x - 0.16 * h, y]], [[x, y + 0.38 * h], [x + 0.16 * h, y]], [[x, y + 0.66 * h], [x - 0.22 * h, y + 0.42 * h]], [[x, y + 0.66 * h], hand]] as [P, P][]).map(([from, to]) => ({ from, to, color })),
});
/** A box seen from the front, a little from the right and above. */
export const box = (x: number, y: number, w: number, h: number, dx: number, dy: number, color: C = 1) => [rect(x, y, w, h, color), poly([[x, y + h], [x + w, y + h], [x + w + dx, y + h + dy], [x + dx, y + h + dy]], color), poly([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]], color)];
