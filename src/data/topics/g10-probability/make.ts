/** Short ways to write the exercises of this topic. */
import type { Answer, Exercise, Figure, Part } from '../../types';

export const r = String.raw;
export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, ...(tol ? { tol } : {}) });
/** A fraction, shown as given. */
export const frac = (a: number, b: number): Answer => num(a / b, `\\frac{${a}}{${b}}`);
/** The first option is written first in the file and can stand anywhere: `correct` says which one is right. */
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const part = (prompt: string, answer: Answer, hints: string[], solution: string[], more: Partial<Part> = {}): Part => ({ prompt, answer, hints, solution, ...more });

type Level = 1 | 2 | 3 | 4;
type More = { stem?: string; figure?: Figure };
/** All exercises of one unit. `q` is practice, `quiz` has one part. */
export function unit(id: string) {
  const base = { topic: 'g10-probability' as const, lesson: id.split('/').slice(0, 2).join('/'), unit: id };
  return {
    q: (no: number, level: Level, title: string, parts: Part[], more: More = {}): Exercise => ({ ...base, id: `g10-probability-${no}`, level, title, ...more, parts }),
    quiz: (no: number, level: Level, title: string, one: Part, more: More = {}): Exercise => ({ ...base, id: `g10-probability-${no}`, use: 'quiz', level, title, ...more, parts: [one] }),
  };
}
