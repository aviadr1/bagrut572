/** Short ways to write the exercises of this topic. The number of an exercise is fixed for good: progress is saved under its id. */
import type { Answer, Exercise, Figure, Part } from '../../types.ts';

export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, ...(tol ? { tol } : {}) });
/** The first argument is the place of the right option, counted from 0. */
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });
type Extra = Partial<Pick<Part, 'figure' | 'solutionFigure' | 'optionFigures'>>;
export const part = (prompt: string, answer: Answer, hints: string[], solution: string[], extra: Extra = {}): Part => ({ prompt, answer, hints, solution, ...extra });

/** `code` is two digits, lesson and unit. Practice is numbered from 1, quiz from 11: g10-algebra-1101, g10-algebra-1111. */
export function unitOf(lesson: string, unit: string, code: number) {
  const list: Exercise[] = [];
  const add = (nn: number, level: Exercise['level'], title: string, parts: Part[], more: { stem?: string; figure?: Figure; use?: 'quiz' }) => {
    list.push({ id: `g10-algebra-${code}${String(nn).padStart(2, '0')}`, topic: 'g10-algebra', lesson: `g10-algebra/${lesson}`, unit: `g10-algebra/${lesson}/${unit}`, level, title, parts, ...more });
  };
  type L = Exercise['level'];
  return {
    list,
    /** one-part practice */
    p: (nn: number, level: L, title: string, prompt: string, answer: Answer, hints: string[], solution: string[], extra?: Extra) => add(nn, level, title, [part(prompt, answer, hints, solution, extra)], {}),
    /** practice with several parts */
    m: (nn: number, level: L, title: string, stem: string, parts: Part[], figure?: Figure) => add(nn, level, title, parts, figure ? { stem, figure } : { stem }),
    /** quiz question; numbers from 11 */
    q: (nn: number, level: L, title: string, prompt: string, answer: Answer, hints: string[], solution: string[], extra?: Extra) => add(nn, level, title, [part(prompt, answer, hints, solution, extra)], { use: 'quiz' }),
  };
}
