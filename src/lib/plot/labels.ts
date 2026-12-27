/**
 * Keeps the text of a live plot apart, with the rules of phone-text.ts: labels of points first, then the names of the axes,
 * and an axis number that would touch one of them is left out. So is the label of a point that has no free place at all, until it has one. A label stays where it is until something is in its way,
 * and does not go back by itself, so nothing flickers while a point is dragged.
 */
import { around, placeText, type Anchor, type Item, type Placed, type Spot, type XY } from './phone-text';

export interface LabelIn { text: string; size: number; /** where the author put it */ home: Spot; /** the point it names */ at: XY; /** belongs to a handle */ handle?: boolean; /** has a subscript */ sub?: boolean; /** measured width */ width?: number; /** index of the spot it had */ last?: number; /** the same offset from the point as a moment ago, preferred over everything */ kept?: Spot; /** may not move now: stays at `kept`, or is left out while something is there */ locked?: boolean }
export interface NameIn { text: string; size: number; spots: Spot[]; last?: number }
export interface Settled { x: number; y: number; anchor: Anchor; /** index of the spot, to pass back as `last` */ spot: number }
export interface Input { width: number; height: number; labels: LabelIn[]; names: NameIn[]; ticks: { text: string; size: number; at: Spot }[]; handles: XY[] }

/** Index of `kept`: after the author's place and two rings of eight. */
const KEPT = 17;
/** Text written on its point or in the middle of an area has no other place to go. At the top edge (y 14) the plot has pushed the label onto its point, so there it may move. */
export const centred = (l: LabelIn): boolean => l.home.y > 14 && Math.abs(l.home.y - l.at[1]) <= 8 && Math.abs(l.home.x - l.at[0]) <= 5;
/** The browser's line box is higher than the letters that phone-text.ts measures. */
const ROOM = 1.2;

export function settle({ width, height, labels, names, ticks, handles }: Input): { labels: (Settled | null)[]; names: (Settled | null)[]; ticks: boolean[] } {
  // Spot 0 is the author's. The spot of the last time is preferred over it, and both over the rest.
  const spotsOf = (all: Spot[], last = 0) => all.map((s, i) => ({ ...s, cost: i === last ? 0 : i ? 10 + i : 5, roomy: i === last ? 0 : 9 }));
  type Ref = { kind: 'label' | 'name' | 'tick'; i: number; spots: Spot[] };
  const label = labels.map((l, i): Item<Ref> => {
    const spots = l.locked && l.kept ? [l.kept] : centred(l) ? [l.home] : spotsOf([l.home, ...around(l.at, l.size, l.handle ? 11 : 8), ...around(l.at, l.size, 24), ...(l.kept ? [l.kept] : [])], l.kept ? KEPT : l.last);
    return { text: l.text, size: l.size * ROOM, width: l.width, spots, optional: centred(l) || l.handle ? false : 500, drop: l.sub ? 0.45 : 0.25, data: { kind: 'label', i, spots } };
  });
  const rank = (i: number) => (centred(labels[i]) ? 0 : labels[i].handle ? 1 : 2);
  const order = label.map((_, i) => i).sort((a, b) => rank(a) - rank(b) || a - b);
  const placed = placeText<Ref>({ width, height, curves: [], dots: handles, lines: [] }, [
    ...order.map((i) => label[i]),
    ...names.map((n, i): Item<Ref> => { const spots = spotsOf(n.spots, n.last); return { text: n.text, size: n.size * ROOM, spots, drop: 0.25, optional: true, data: { kind: 'name', i, spots } }; }),
    ...ticks.map((t, i): Item<Ref> => ({ text: t.text, size: t.size * ROOM, spots: [t.at], drop: 0.25, optional: true, data: { kind: 'tick', i, spots: [t.at] } })),
  ]);
  const out = { labels: labels.map((): Settled | null => null), names: names.map((): Settled | null => null), ticks: ticks.map(() => false) };
  for (const q of placed) {
    const { kind, i, spots } = q.data!; const spot = spots.findIndex((s) => same(s, q)); const s: Settled = { x: spots[spot].x, y: spots[spot].y, anchor: q.anchor, spot: kind === 'label' && labels[i].locked ? KEPT : spot };
    if (kind === 'label') out.labels[i] = s; else if (kind === 'name') out.names[i] = s; else out.ticks[i] = true;
  }
  return out;
}
const same = (s: Spot, q: Placed) => s.anchor === q.anchor && Math.abs(s.x - q.x) < 0.06 && Math.abs(s.y - q.y) < 0.06;

const num = (e: Element, a: string) => Number(e.getAttribute(a)); const last = new WeakMap<Element, number>();
/** A label that has just changed its place keeps it for this many pixels of movement, even when the author's rule flips it back. */
const CALM = 40;
interface Memory { spot: number; dx: number; dy: number; anchor: Anchor; from: XY; /** the drag in which it moved */ drag?: number }
const memory = new WeakMap<Element, Memory>();
const spotOf = (e: Element): Spot => ({ x: num(e, 'data-x'), y: num(e, 'data-y'), anchor: e.getAttribute('data-anchor') as Anchor });
const write = (e: Element, s: Settled) => { e.setAttribute('x', String(s.x)); e.setAttribute('y', String(s.y)); e.setAttribute('text-anchor', s.anchor); last.set(e, s.spot); };
let down = false, drags = 0; const live = new Set<() => void>();
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', () => { down = true; drags++; }, true);
  for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { down = false; requestAnimationFrame(() => live.forEach((f) => f())); }, true);
}
/** Settles the plot once more whenever the pointer goes up. Returns the way to stop. */
export function settleOnRelease(again: () => void): () => void { live.add(again); return () => { live.delete(again); }; }
/** Runs after every render of a Plot. React owns the text; data-x, data-y and data-anchor keep the author's place, and x, y and text-anchor are set here. */
export function settlePlot(svg: SVGSVGElement, width: number, height: number): void {
  const labels = [...svg.querySelectorAll('.sim-label')], names = [...svg.querySelectorAll('.sim-axis-name text')].filter((e) => e.textContent), ticks = [...svg.querySelectorAll('.sim-tick text')];
  const at = labels.map((e): XY => [num(e, 'data-px'), num(e, 'data-py')]);
  const recent = (e: Element, i: number) => { const m = memory.get(e); return m && Math.hypot(at[i][0] - m.from[0], at[i][1] - m.from[1]) <= CALM ? m : undefined; };
  // While the pointer is down a label moves out of the way once. If something comes to its new place too, it is left out until the way is free or the pointer is up.
  const locked = labels.map((e, i) => down && !e.closest('.sim-handle') && recent(e, i)?.drag === drags);
  const keep = labels.map((e, i): Spot | undefined => {
    const m = recent(e, i), home = spotOf(e); if (!m) return undefined;
    return locked[i] || Math.hypot(home.x - at[i][0] - m.dx, home.y - at[i][1] - m.dy) > 12 ? { x: at[i][0] + m.dx, y: at[i][1] + m.dy, anchor: m.anchor } : undefined;
  });
  const done = settle({
    width, height,
    labels: labels.map((e, i) => ({ text: e.textContent!, size: num(e, 'font-size'), home: spotOf(e), at: at[i], kept: keep[i], locked: locked[i], handle: !!e.closest('.sim-handle'), width: (e as SVGTextElement).getComputedTextLength() || undefined, sub: !!e.querySelector('tspan[dy="4"]'), last: memory.get(e)?.spot })),
    names: names.map((e) => ({ text: e.textContent!, size: 14, last: last.get(e), spots: [spotOf(e), { x: num(e, 'data-x2'), y: num(e, 'data-y2'), anchor: (e.getAttribute('data-anchor2') ?? e.getAttribute('data-anchor')) as Anchor }] })),
    ticks: ticks.map((e) => ({ text: e.textContent!, size: 12, at: { x: num(e, 'x'), y: num(e, 'y'), anchor: e.getAttribute('text-anchor') as Anchor } })),
    handles: [...svg.querySelectorAll('.sim-halo')].map((e): XY => [num(e, 'cx'), num(e, 'cy')]),
  });
  // display, not visibility: with reduced motion the site's transitions keep a hidden text for one more frame
  const show = (e: Element, on: boolean) => { (e as SVGElement).style.display = on ? '' : 'none'; };
  labels.forEach((e, i) => {
    const s = done.labels[i], m = memory.get(e); show(e, !!s); if (!s) return;
    const dx = s.x - at[i][0], dy = s.y - at[i][1]; write(e, s);
    if (!m) memory.set(e, { spot: s.spot, dx, dy, anchor: s.anchor, from: [-1e9, 0] }); // the first place is no change
    else if (s.spot !== KEPT) memory.set(e, { spot: s.spot, dx, dy, anchor: s.anchor, ...(Math.hypot(dx - m.dx, dy - m.dy) > 12 ? { from: at[i], drag: down ? drags : undefined } : { from: m.from, drag: m.drag }) });
  });
  ticks.forEach((e, i) => show(e, done.ticks[i]));
  names.forEach((e, i) => { const s = done.names[i]; show(e, !!s); if (s) write(e, s); });
}
