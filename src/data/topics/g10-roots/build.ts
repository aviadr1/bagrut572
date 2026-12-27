/** Short builders for the exercises of this topic. */
import type { Answer, Curve, Exercise, Part, PlotFigure, Pt } from '../../types';

export const r = String.raw;
export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, ...(tol !== undefined && { tol }) });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });

/** [prompt, answer, hints, solution steps, drawings] */
export type P = [prompt: string, answer: Answer, hints: string[], solution: string[], figures?: Pick<Part, 'figure' | 'solutionFigure' | 'optionFigures'>];
const part = ([prompt, answer, hints, solution, figures]: P): Part => ({ prompt, answer, hints, solution, ...figures });
type Level = Exercise['level'];

/** Builders for one unit: p = practice with one or more parts, q = a quiz question. */
export function unit(lesson: string, slug: string) {
  const base = { topic: 'g10-roots' as const, lesson: `g10-roots/${lesson}`, unit: `g10-roots/${lesson}/${slug}` };
  return {
    p: (n: number, level: Level, title: string, stem: string, ...parts: P[]): Exercise => ({ ...base, id: `g10-roots-${n}`, level, title, ...(stem && { stem }), parts: parts.map(part) }),
    q: (n: number, level: Level, title: string, ...one: P): Exercise => ({ ...base, id: `g10-roots-${n}`, use: 'quiz', level, title, parts: [part(one)] }),
  };
}
/** Puts a drawing under the stem. */
export const withFigure = (figure: PlotFigure, e: Exercise): Exercise => ({ ...e, figure });
export const plot = (alt: string, x: Pt, y: Pt, curves: Curve[], more: Partial<PlotFigure> = {}): PlotFigure => ({ kind: 'plot', alt, x, y, curves, ...more });
