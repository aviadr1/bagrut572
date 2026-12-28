import type { PlotFigure, Pt } from '../data/types';

export interface Terms {
  /** first term and quotient as [modulus, degrees] */
  a: Pt; q: Pt; n: number; alt: string;
  /** segments from the origin */
  rays?: boolean; close?: boolean; circle?: boolean;
  /** how many terms get a label */
  labels?: number;
}
/** Terms of a geometric sequence in the Gauss plane, joined in order. Also used by the lessons. */
export function termsFigure({ a, q, n, alt, rays, close, circle, labels = 6 }: Terms): PlotFigure {
  const pts = Array.from({ length: n }, (_, i): Pt => {
    const r = a[0] * q[0] ** i, t = ((a[1] + i * q[1]) * Math.PI) / 180;
    return [+(r * Math.cos(t)).toFixed(4), +(r * Math.sin(t)).toFixed(4)];
  });
  const all: Pt[] = circle ? [[-a[0], -a[0]], [a[0], a[0]]] : [...pts, [0, 0]];
  const lo = [0, 1].map((k) => Math.min(...all.map((p) => p[k]!))), hi = [0, 1].map((k) => Math.max(...all.map((p) => p[k]!)));
  const pad = 0.17 * Math.max(hi[0]! - lo[0]!, hi[1]! - lo[1]!);
  // a labelled point at the end of an axis needs room between its label and the axis name
  const room = (k: 0 | 1) => (pts.some((p, i) => i < labels && Math.abs(p[1 - k]!) < pad / 2 && p[k]! > hi[k]! - pad) ? 1.9 * pad : pad);
  const steps = pts.slice(1).map((to, i) => ({ from: pts[i]!, to, color: 1 as const }));
  if (close) steps.push({ from: pts[n - 1]!, to: pts[0]!, color: 1 });
  return {
    kind: 'plot', square: true, alt, numbers: false, xName: 'Re', yName: 'Im', x: [lo[0]! - pad, hi[0]! + room(0)], y: [lo[1]! - pad, hi[1]! + room(1)],
    ...(circle ? { circles: [{ at: [0, 0] as Pt, r: a[0], color: 5 as const, dash: true }] } : {}),
    segments: [...(rays ? pts.map((to) => ({ from: [0, 0] as Pt, to, color: 3 as const, dash: true })) : []), ...steps],
    points: pts.map((at, i) => ({ at, color: 4 as const, ...(i < labels ? { label: `a_${i + 1}` } : {}), pos: `${at[1] < 0 ? 's' : 'n'}${at[0] < 0 ? 'w' : 'e'}` as 'ne' })),
  };
}
