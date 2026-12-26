/** Shared by the guided lessons of `vectors`: short vector markup and flat drawings of solids. Not a lesson. */
import type { Color, Figure, Frame, Mark, XY } from '../types';

/** String.raw with two shortcuts inside formulas: @AB' is an arrow over AB', ~u is an underlined u (also ~n_1). */
export const r = (s: TemplateStringsArray, ...v: unknown[]): string =>
  String.raw(s, ...v)
    .replace(/@([A-Z]'?[A-Z]'?)/g, String.raw`\overrightarrow{$1}`)
    .replace(/~([a-z0](?:_\d)?)/g, String.raw`\underline{$1}`);

export type P3 = [number, number, number];
export type Points = Record<string, P3>;
/** a + k1*v1 + k2*v2 ... in space. */
export const go = (a: P3, ...steps: [number, P3][]): P3 =>
  steps.reduce<P3>((p, [k, v]) => [p[0] + k * v[0], p[1] + k * v[1], p[2] + k * v[2]], a);
export const mid = (a: P3, b: P3, k = 0.5): P3 => [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1]), a[2] + k * (b[2] - a[2])];

type Style = { color?: Color; dash?: boolean; width?: number };
/** A solid seen from direction `az` (degrees around z) and height `el`. x comes towards the viewer, y goes right, z up. */
export function scene(pts: Points, az = 28, el = 16) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
  const flat = ([x, y, z]: P3): XY => [y * Math.cos(a) - x * Math.sin(a), z * Math.cos(e) - (x * Math.cos(a) + y * Math.sin(a)) * Math.sin(e)];
  const at = (p: string | P3): XY => flat(typeof p === 'string' ? pts[p] : p);
  const all = Object.values(pts).map(flat);
  const mean = (i: 0 | 1) => (Math.min(...all.map((p) => p[i])) + Math.max(...all.map((p) => p[i]))) / 2;
  const c: XY = [mean(0), mean(1)];
  const size = Math.max(...all.map((p) => p[0])) - Math.min(...all.map((p) => p[0]));
  const known: [XY, XY][] = [];
  const learn = (list: string) => list.split(' ').forEach((e) => { const [p, q] = e.split('-'); if (q) known.push([at(p), at(q)]); });
  const gap = (p: XY, [a, b]: [XY, XY]) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(p[0] - a[0] - k * dx, p[1] - a[1] - k * dy);
  };
  /** The place around p, at distance d, that is farthest from all known edges; outwards when it does not matter. */
  const away = (p: XY, d: number): XY => {
    let best: XY = p, top = -Infinity;
    for (let i = 0; i < 24; i++) {
      const g = (i * Math.PI) / 12, z: XY = [p[0] + d * Math.cos(g), p[1] + d * Math.sin(g)];
      const out = (Math.cos(g) * (p[0] - c[0]) + Math.sin(g) * (p[1] - c[1])) / size;
      const score = Math.min(d, ...known.map((e) => gap(z, e))) / d + 0.25 * out;
      if (score > top) { top = score; best = z; }
    }
    return [best[0], best[1] - size * 0.02];
  };
  return {
    at,
    /** 'A-B B-C' */
    edges: (list: string, s: Style = {}): Mark[] => { learn(list); return list.split(' ').map((k) => { const [p, q] = k.split('-'); return { m: 'seg', a: at(p), b: at(q), color: 'muted', width: 1.6, ...s }; }); },
    seg: (p: string | P3, q: string | P3, s: Style = {}): Mark => ({ m: 'seg', a: at(p), b: at(q), width: 2.6, ...s }),
    /** An arrow with its name beside the middle (never on the line). side = 1 or -1. */
    arrow: (p: string | P3, q: string | P3, color: Color, label?: string, side = 1): Mark[] => {
      const A = at(p), B = at(q), L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, k = (side * size * 0.06) / L;
      return [{ m: 'arrow', a: A, b: B, color, width: 3 }, ...(label ? [{ m: 'text', at: [(A[0] + B[0]) / 2 - (B[1] - A[1]) * k, (A[1] + B[1]) / 2 + (B[0] - A[0]) * k - size * 0.02], text: label, color } as Mark] : [])];
    },
    face: (list: (string | P3)[], color: Color = 'c'): Mark => ({ m: 'poly', pts: list.map(at), close: true, fill: true, color }),
    dot: (p: string | P3, color: Color = 'b', rad = 5): Mark => ({ m: 'dot', at: at(p), color, r: rad }),
    /** Names of vertices, kept off the edges drawn so far and off `more` ('A-B A-C'), the edges that are still to come. */
    names: (list: string, more = '', k = 0.07): Mark[] => { learn(more); return list.split(' ').map((n) => ({ m: 'text', at: away(at(n), size * k), text: n, size: 15 })); },
    /** A name at a chosen offset, in units of the drawing. */
    name: (n: string, dx: number, dy: number, color: Color = 'fg', text = n): Mark => ({ m: 'text', at: [at(n)[0] + dx, at(n)[1] + dy], text, color, size: 15 }),
    frame: (label: string, pad = 0.14): Frame => {
      const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]), m = size * pad;
      const x: XY = [Math.min(...xs) - m, Math.max(...xs) + m], y: XY = [Math.min(...ys) - m, Math.max(...ys) + m];
      return { label, x, y, aspect: (y[1] - y[0]) / (x[1] - x[0]), axes: false, grid: false };
    },
  };
}
export const figure = (f: Frame, ...draw: (Mark | Mark[])[]): Figure => ({ ...f, draw: draw.flat() });

/** Box ABCDA'B'C'D' with AB along x, AD along y, AA' up. */
export const box = (a: number, b: number, c: number): Points => ({
  A: [0, 0, 0], B: [a, 0, 0], C: [a, b, 0], D: [0, b, 0], "A'": [0, 0, c], "B'": [a, 0, c], "C'": [a, b, c], "D'": [0, b, c],
});
export const BOX_FRONT = "B-C C-D B-B' C-C' D-D' A'-B' B'-C' C'-D' D'-A'";
export const BOX_BACK = "A-B A-D A-A'";

/** Coordinate axes for a scene whose points include the corners of the wanted view. */
export function axes(S: ReturnType<typeof scene>, x: number, y: number, z: number): Mark[] {
  const tip = (p: P3, n: string): Mark[] => {
    const [a, b] = [S.at([0, 0, 0]), S.at(p)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [{ m: 'arrow', a, b, color: 'muted', width: 1.4 }, { m: 'text', at: [b[0] + ((b[0] - a[0]) / L) * 0.3, b[1] + ((b[1] - a[1]) / L) * 0.3 - 0.1], text: n, color: 'muted', size: 14 }];
  };
  return [...tip([x, 0, 0], 'x'), ...tip([0, y, 0], 'y'), ...tip([0, 0, z], 'z')];
}
