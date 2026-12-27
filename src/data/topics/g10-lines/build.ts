import type { Answer, Exercise, Part, PlotFigure, Pt, Tone } from '../../types';

export const r = String.raw;
export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, tol });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
type Pos = 'ne' | 'nw' | 'se' | 'sw';
/** Plane with equal units. pts: { A: [1, 2, 'nw'] }; poly and seg use the names of the points. */
export function plane(alt: string, x: Pt, y: Pt, d: { pts?: Record<string, [number, number, Pos?]>; poly?: string[]; seg?: (string | [string, Tone])[]; dash?: string[]; lines?: (string | [string, Tone])[]; upright?: number[]; /** false when the numbers would give the answer away */ numbers?: boolean }): PlotFigure {
  const at = (n: string): Pt => { const q = d.pts![n]!; return [q[0], q[1]]; };
  return {
    kind: 'plot', alt, x, y, square: true, ...(d.numbers === false && { numbers: false }),
    polygons: d.poly?.map((s) => ({ of: [...s].map(at), color: 1 })),
    segments: [...(d.seg ?? []).map((s) => (typeof s === 'string' ? ([s, 3] as const) : s)).map(([s, c]) => ({ from: at(s[0]!), to: at(s[1]!), color: c })),
      ...(d.dash ?? []).map((s) => ({ from: at(s[0]!), to: at(s[1]!), color: 4 as Tone, dash: true })),
      ...(d.upright ?? []).map((k) => ({ from: [k, y[0]] as Pt, to: [k, y[1]] as Pt, color: 2 as Tone }))],
    curves: d.lines?.map((l, i) => (typeof l === 'string' ? { f: l, color: ((i % 3) + 1) as Tone } : { f: l[0], color: l[1] })),
    points: Object.entries(d.pts ?? {}).filter(([n]) => !n.startsWith('_')).map(([label, [a, b, pos]]) => ({ at: [a, b] as Pt, label, pos })),
  };
}
/** [prompt, answer, hints, solution steps, figure of the solution] */
export type P = [string, Answer, string[], string[], PlotFigure?];
const part = ([prompt, answer, hints, solution, solutionFigure]: P): Part => ({ prompt, answer, hints, solution, ...(solutionFigure && { solutionFigure }) });
/** Builders for one unit: p = practice with one or more parts, q = quiz item. fig is null when there is no drawing. */
export function unit(lesson: string, slug: string) {
  const base = { topic: 'g10-lines' as const, lesson: `g10-lines/${lesson}`, unit: `g10-lines/${lesson}/${slug}` };
  return {
    p: (n: number, level: Exercise['level'], title: string, stem: string, fig: PlotFigure | null, ...parts: P[]): Exercise => ({ ...base, id: `g10-lines-${n}`, level, title, ...(stem && { stem }), ...(fig && { figure: fig }), parts: parts.map(part) }),
    q: (n: number, level: Exercise['level'], title: string, fig: PlotFigure | null, ...one: P): Exercise => ({ ...base, id: `g10-lines-${n}`, use: 'quiz', level, title, ...(fig && { figure: fig }), parts: [part(one)] }),
  };
}
