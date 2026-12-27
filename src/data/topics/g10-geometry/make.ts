/** Short ways to write the exercises of this topic. Ids: practice g10-geometry-<unit number><k>, quiz g10-geometry-q<unit number><k>. A question that took the place of another one gets a number of its own (`id`), so saved answers are not mixed. */
import type { Answer, Exercise, Figure, Part } from '../../types';

type Extra = Partial<Pick<Part, 'label' | 'figure' | 'solutionFigure' | 'optionFigures'>>;
const list = (s: string | string[]) => (Array.isArray(s) ? s : [s]);
/** A number. `display` when it is not a plain number, such as '3\\sqrt2'. */
export const num = (prompt: string, value: number, hints: string | string[], solution: string | string[], display = String(value), more: Extra = {}): Part => ({ prompt, answer: { kind: 'number', value, display }, hints: list(hints), solution: list(solution), ...more });
/** An angle in degrees. */
export const deg = (prompt: string, value: number, hints: string | string[], solution: string | string[], more: Extra = {}): Part => ({ prompt, answer: { kind: 'number', value, tol: 0.01, display: `${value}^\\circ` }, hints: list(hints), solution: list(solution), ...more });
/** One right option: its index. */
export const pick = (prompt: string, options: string[], correct: number, hints: string | string[], solution: string | string[], more: Extra = {}): Part => ({ prompt, answer: { kind: 'choice', options, correct }, hints: list(hints), solution: list(solution), ...more });
/** A proof, compared by the student with the solution. */
export const prove = (prompt: string, display: string, hints: string | string[], solution: string | string[], more: Extra = {}): Part => ({ prompt, answer: { kind: 'open', display } satisfies Answer, hints: list(hints), solution: list(solution), ...more });

export function unit(id: string, no: number) {
  const lesson = id.split('/').slice(0, 2).join('/'), out: Exercise[] = []; let p = 0, q = 0;
  const base = { topic: 'g10-geometry' as const, lesson, unit: id };
  return {
    out,
    practice(level: 1 | 2 | 3 | 4, title: string, figure: Figure | null, parts: Part | Part[], stem?: string, id?: string) {
      const l = Array.isArray(parts) ? parts : [parts];
      p++;
      out.push({ id: `g10-geometry-${id ?? `${no}${p}`}`, ...base, title, level, ...(stem ? { stem } : {}), ...(figure ? { figure } : {}), parts: l });
    },
    quiz(level: 1 | 2 | 3 | 4, title: string, figure: Figure | null, part: Part, id?: string) { q++; out.push({ id: `g10-geometry-${id ?? `q${no}${q}`}`, ...base, use: 'quiz', title, level, ...(figure ? { figure } : {}), parts: [part] }); },
  };
}
