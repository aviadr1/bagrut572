import type { Answer, Exercise } from '../../types.ts';
/** Short exercises: each one trains a single step. `chain` turns compact rows into Exercise objects. */
export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, tol });
export const cx = (re: number, im: number, display: string): Answer => ({ kind: 'complex', re, im, display });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
/** [number, level, title, prompt, answer, hints, solution, place (when it differs from the chain's)] */
export type Row = [nn: string, level: 1 | 2 | 3, title: string, prompt: string, answer: Answer, hints: string[], solution: string[], place?: string];
/**
 * place = lesson id or unit id. from = id of the big exercise the rows lead to, or null for basic repetitions.
 * Rows are ordered from easy to hard.
 */
export const chainOf = (topic: Exercise['topic']) => (from: string | null, place: string, rows: Row[]): Exercise[] =>
  rows.map(([nn, level, title, prompt, answer, hints, solution, own = place]) => ({
    id: `${topic}-d${nn}`, topic, lesson: own.split('/').slice(0, 2).join('/'),
    ...(own.split('/').length === 3 ? { unit: own } : {}), ...(from ? { from } : {}),
    level, title, parts: [{ prompt, answer, hints, solution }],
  }));
