/** Short forms for writing the exercises of this topic. */
import type { Answer, Exercise, Figure, Part } from '../../types';

export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, ...(tol ? { tol } : {}) });
/** Rounded to two digits after the point. */
export const about = (value: number): Answer => ({ kind: 'number', value, display: value.toFixed(2), tol: 0.011 });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const part = (prompt: string, answer: Answer, hints: string[], solution: string[], more: Partial<Part> = {}): Part => ({ prompt, answer, hints, solution, ...more });

type More = { stem?: string; figure?: Figure };
/** `lesson` is "01-data", `unit` is "01-variables". Practice is numbered from <lesson><unit>01, the quiz from <lesson><unit>51. */
export function unit(lesson: string, slug: string) {
  const id = `g10-statistics/${lesson}`, first = `g10-statistics-${Number(lesson.slice(0, 2))}${Number(slug.slice(0, 2))}`; let p = 0, q = 50;
  const make = (use: 'practice' | 'quiz', level: 1 | 2 | 3 | 4, title: string, parts: Part[], more: More): Exercise =>
    ({ id: `${first}${String(use === 'quiz' ? ++q : ++p).padStart(2, '0')}`, topic: 'g10-statistics', lesson: id, unit: `${id}/${slug}`, ...(use === 'quiz' ? { use } : {}), level, title, ...more, parts });
  return {
    practice: (level: 1 | 2 | 3 | 4, title: string, more: More, ...parts: Part[]) => make('practice', level, title, parts, more),
    quiz: (level: 1 | 2 | 3 | 4, title: string, more: More, one: Part) => make('quiz', level, title, [one], more),
  };
}
