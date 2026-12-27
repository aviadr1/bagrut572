/** Short forms for writing the exercises of this topic. Loaded by plain node too, so only type imports. */
import type { Answer, Curve, Exercise, Figure, Part, PlotFigure } from '../../types';
export const R = String.raw;
export const n = (value: number, display = String(value), tol?: number): Answer => (tol === undefined ? { kind: 'number', value, display } : { kind: 'number', value, display, tol });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const plot = (alt: string, x: [number, number], y: [number, number], curves: Curve[], more: Partial<PlotFigure> = {}): PlotFigure => ({ kind: 'plot', alt, x, y, curves, square: true, ...more });
type Extra = Pick<Part, 'figure' | 'solutionFigure' | 'optionFigures'>;
export const part = (prompt: string, answer: Answer, hints: string[], solution: string[], extra: Extra = {}): Part => ({ prompt, answer, hints, solution, ...extra });

/** Writers for one lesson: p a practice question, q a quiz question, m a question with parts. */
export function lesson(name: string) {
  const topic = 'g10-functions' as const, L = `${topic}/${name}`;
  const one = (id: string, use: Exercise['use']) => (unit: string, level: Exercise['level'], title: string, prompt: string, answer: Answer, hints: string[], solution: string[], extra: Extra = {}): Exercise =>
    ({ id: `${topic}-${id}`, topic, lesson: L, unit: `${L}/${unit}`, use, level, title, parts: [part(prompt, answer, hints, solution, extra)] });
  return {
    p: (no: number, ...a: Parameters<ReturnType<typeof one>>) => one(String(no), 'practice')(...a),
    q: (no: number, ...a: Parameters<ReturnType<typeof one>>) => one(`q${no}`, 'quiz')(...a),
    m: (no: number, unit: string, level: Exercise['level'], title: string, stem: string, parts: Part[], figure?: Figure): Exercise =>
      ({ id: `${topic}-${no}`, topic, lesson: L, unit: `${L}/${unit}`, use: 'practice', level, title, stem, parts, ...(figure ? { figure } : {}) }),
  };
}
