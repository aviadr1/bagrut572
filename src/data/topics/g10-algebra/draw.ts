/** Drawings of the algebra topic as plain figure data, for exercises and for <Figure figure={...} /> inside a unit. */
import type { Curve, PlotFigure, Pt, Tone } from '../../types.ts';

const n = (v: number) => String(Math.round(v * 1e4) / 1e4);
/** A free text, centred on its point. `span` is the width of the picture in units. */
export const text = (at: Pt, label: string, span: number, color?: Tone): Curve => {
  const px = span / 340, w = label.replace(/[_^{}]/g, '').length;
  return { f: n(at[1]), from: at[0], to: at[0], label, labelAt: [at[0] - w * 4.3 * px, at[1] - 5 * px], color };
};

export interface Rect { x: number; y: number; w: number; h: number; label?: string; color?: Tone }
/** Rectangles in equal scales (area pictures). `words`: [x, y, text, colour] for the lengths of the sides. */
export function rects(alt: string, x: Pt, y: Pt, list: Rect[], words: [number, number, string, Tone?][] = []): PlotFigure {
  const span = x[1] - x[0];
  return {
    kind: 'plot', alt, x, y, square: true, axes: false, numbers: false,
    polygons: list.map((r) => ({ of: [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]], color: r.color })),
    curves: [...list.filter((r) => r.label).map((r) => text([r.x + r.w / 2, r.y + r.h / 2], r.label!, span, r.color)), ...words.map(([a, b, t, c]) => text([a, b], t, span, c))],
  };
}

/** One coloured part of a number line. No `from` / `to` = goes on forever. `shut` = the end itself belongs. */
export interface Span { from?: number; to?: number; shutFrom?: boolean; shutTo?: boolean; color?: Tone; row?: number }
/** A number line from a to b with chosen marks. Spans in row 1, 2... float above the line. */
export function line(alt: string, a: number, b: number, marks: number[], spans: Span[]): PlotFigure {
  const w = b - a, pad = w * 0.06, x: Pt = [a - pad, b + pad], span = x[1] - x[0], rows = Math.max(0, ...spans.map((s) => s.row ?? 0)), up = w * 0.085;
  const at = (s: Span) => (s.row ?? 0) * up;
  return {
    kind: 'plot', alt, x, y: [-w * 0.13, w * 0.07 + rows * up], square: true, axes: false, numbers: false,
    segments: [
      { from: [x[0], 0], to: [x[1], 0], color: 5, arrow: true },
      ...marks.map((m) => ({ from: [m, -w * 0.014] as Pt, to: [m, w * 0.014] as Pt, color: 5 as Tone })),
      ...spans.map((s) => s.from === undefined && s.to !== undefined
        ? { from: [s.to, at(s)] as Pt, to: [a - pad * 0.6, at(s)] as Pt, color: s.color ?? 2, arrow: true }
        : { from: [s.from ?? a, at(s)] as Pt, to: [s.to ?? b + pad * 0.4, at(s)] as Pt, color: s.color ?? 2, arrow: s.to === undefined }),
    ],
    points: spans.flatMap((s) => [
      ...(s.from === undefined ? [] : [{ at: [s.from, at(s)] as Pt, hollow: !s.shutFrom, color: s.color ?? (2 as Tone) }]),
      ...(s.to === undefined ? [] : [{ at: [s.to, at(s)] as Pt, hollow: !s.shutTo, color: s.color ?? (2 as Tone) }]),
    ]),
    curves: marks.map((m) => text([m, -w * 0.075], m < 0 ? `−${-m}` : String(m), span, 5)),
  };
}
