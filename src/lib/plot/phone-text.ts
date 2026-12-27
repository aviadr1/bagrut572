/**
 * Places the text of a static plot for phones, at build time. A phone shows the same drawing at about half size, so its text must be
 * about twice as large in drawing units, and then there is room for fewer numbers. Pure geometry, no DOM. Y grows downwards.
 */
export type XY = [number, number];
export type Anchor = 'start' | 'middle' | 'end';
export interface Spot { x: number; y: number; anchor: Anchor; /** how much worse than the first choice */ cost?: number; /** better with this much more room around it, so that it can stay when things move */ roomy?: number }
export interface Item<T = unknown> { text: string; size: number; spots: Spot[]; /** left out when it would cover something */ optional?: boolean | /** left out from this cost on; true is 60, a covered curve or point */ number; /** keep this much clear below the line, times the size: for a subscript */ drop?: number; /** measured width, when there is one */ width?: number; data?: T }
export interface Placed<T = unknown> { text: string; x: number; y: number; anchor: Anchor; /** the box to clear, when an axis runs behind the text */ back?: { x: number; y: number; width: number; height: number }; data?: T }
export interface Scene { width: number; height: number; /** never covered */ curves: XY[][]; dots: XY[]; /** better not covered: axes, dashed lines */ lines: XY[][] }
interface Box { l: number; r: number; t: number; b: number }

/** At this size (per 560 units of drawing width) text is 11 px in a drawing 275 px wide, the narrowest on a 360 px phone. */
export const PHONE_TEXT = 22.5;

const NARROW = /[.,|'’il:]/, WIDE = /[−+=×w-]/, SMALL = /[⁻⁰¹²³⁴-⁹ᵗˣⁿ₀-₉]/;
export const textWidth = (s: string, size: number) => size * [...s].reduce((n, c) => n + (NARROW.test(c) ? 0.29 : /[()\s]/.test(c) ? 0.38 : SMALL.test(c) ? 0.42 : c === '-' || !WIDE.test(c) ? 0.54 : 0.78), 0);
const boxOf = (text: string, size: number, s: Spot, w = textWidth(text, size)): Box => {
  const l = s.anchor === 'start' ? s.x : s.anchor === 'end' ? s.x - w : s.x - w / 2;
  return { l, r: l + w, t: s.y - size * 0.72, b: s.y + size * (/[()|,'gjpqy]/.test(text) ? 0.24 : 0.04) };
};
const grow = (b: Box, dx: number, dy = dx): Box => ({ l: b.l - dx, r: b.r + dx, t: b.t - dy, b: b.b + dy });
const has = (b: Box, [x, y]: XY) => x > b.l && x < b.r && y > b.t && y < b.b;
/** Points along a polyline, close enough together that no text fits between two of them. */
export const dense = (pts: XY[], gap = 3): XY[] => pts.flatMap((q, i): XY[] => {
  const o = pts[i - 1]; if (!o) return [q];
  const n = Math.max(1, Math.min(400, Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / gap)));
  return Array.from({ length: n }, (_, k): XY => [o[0] + ((q[0] - o[0]) * (k + 1)) / n, o[1] + ((q[1] - o[1]) * (k + 1)) / n]);
});

/** Places the items in order of importance. The first ones choose first; an optional item with no free spot is dropped. */
export function placeText<T>(scene: Scene, items: Item<T>[]): Placed<T>[] {
  const curves = scene.curves.map((c) => dense(c)), lines = scene.lines.map((c) => dense(c));
  const taken: Box[] = [], out: Placed<T>[] = [];
  for (const it of items) {
    let best: { spot: Spot; box: Box; cost: number } | undefined;
    for (const spot of it.spots) {
      const box = boxOf(it.text, it.size, spot, it.width), near = grow(box, 2.5), apart = grow(it.drop ? { ...box, b: Math.max(box.b, spot.y + it.drop * it.size) } : box, it.size * 0.22, 1);
      let cost = spot.cost ?? 0;
      if (box.l < 2 || box.r > scene.width - 2 || box.t < 2 || box.b > scene.height - 2) cost += 1000;
      for (const o of taken) if (apart.l < o.r && apart.r > o.l && apart.t < o.b && apart.b > o.t) cost += 500;
      if (spot.roomy) { const wide = grow(apart, spot.roomy); for (const o of taken) if (wide.l < o.r && wide.r > o.l && wide.t < o.b && wide.b > o.t) cost += 25; }
      for (const c of curves) { const n = c.filter((q) => has(near, q)).length; if (n) cost += 60 + 2 * n; }
      for (const d of scene.dots) if (has(grow(box, 5), d)) cost += 60;
      for (const c of lines) if (c.some((q) => has(grow(box, 2), q))) cost += 34;
      if (!best || cost < best.cost) best = { spot, box, cost };
    }
    if (!best || (it.optional && best.cost >= (it.optional === true ? 60 : it.optional))) continue;
    taken.push(it.drop ? { ...best.box, b: Math.max(best.box.b, best.spot.y + it.drop * it.size) } : best.box);
    const r = (v: number) => Math.round(v * 10) / 10;
    const { box } = best, crossed = lines.some((c) => c.some((q) => has(box, q)));
    const back = crossed ? { x: r(box.l), y: r(box.t), width: r(box.r - box.l), height: r(box.b - box.t) } : undefined;
    out.push({ back, text: it.text, x: r(best.spot.x), y: r(best.spot.y), anchor: best.spot.anchor, data: it.data });
  }
  return out;
}

/** Spots around a point: right, left, above, below and the corners, `gap` away. */
export function around([x, y]: XY, size: number, gap = 8, cost = 0): Spot[] {
  const up = y - gap, down = y + gap + size * 0.7, mid = y + size * 0.33;
  return ([[x + gap, up, 'start'], [x - gap, up, 'end'], [x + gap, down, 'start'], [x - gap, down, 'end'], [x + gap + 3, mid, 'start'], [x - gap - 3, mid, 'end'], [x, up - 3, 'middle'], [x, down + 3, 'middle']] as const)
    .map(([a, b, anchor]) => ({ x: a, y: b, anchor, cost }));
}
/** Where the number of a tick may stand: next to its axis, on either side, and a little to the side when a line runs through it. */
export const xTickSpots = (x: number, axis: number, size: number): Spot[] => [0.92, -0.3].flatMap((k, i) => ([[0, 'middle', 0], [4, 'start', 6], [-4, 'end', 6]] as const).map(([d, anchor, cost]) => ({ x: x + d, y: axis + k * size, anchor, cost: cost + i * 9 })));
export const yTickSpots = (y: number, axis: number, size: number): Spot[] => ([[-6, 'end'], [6, 'start']] as const).flatMap(([d, anchor], i) => ([[0.33, 0], [-0.2, 6], [0.92, 6]] as const).map(([k, cost]) => ({ x: axis + d, y: y + k * size, anchor, cost: cost + i * 9 })));

/** Round steps, about `slots` of them. */
export function niceTicks([a, b]: XY, slots: number): number[] {
  const raw = (b - a) / slots, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map((k) => k * p).find((s) => s >= raw * (1 - 1e-9))!;
  const out: number[] = [];
  for (let k = Math.ceil(a / step); k * step <= b; k++) out.push(Math.round(k * step * 1e6) / 1e6);
  return out;
}
/** Ticks for a phone, most important first: values of marked points and lines, then the author's own or every second or fifth round one. */
export function phoneTicks(wide: number[], own: boolean, marked: number[], named: number[] = []): number[] {
  const near = (v: number, list: number[]) => list.some((m) => Math.abs(m - v) < 1e-6);
  const step = wide.length > 1 ? wide[1]! - wide[0]! : 1;
  const every = (k: number) => wide.filter((v) => v !== 0 && Math.abs(v / step / k - Math.round(v / step / k)) < 1e-6);
  const rest = own ? wide : every([1, 2, 5, 10].find((k) => every(k).length <= 6) ?? 10);
  // a labelled point on the axis already says its number
  return [...new Set([...wide.filter((v) => near(v, marked)), ...rest])].filter((v) => v !== 0 && !near(v, named));
}
