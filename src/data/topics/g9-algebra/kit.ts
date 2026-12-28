/** Short helpers for g9-algebra exercises. IDs are fixed: g9-algebra-01 .. g9-algebra-84. */
import type { Answer, Exercise, Figure, Part } from '../../types.ts';

export const num = (value: number, display = String(value), tol?: number): Answer => ({
  kind: 'number',
  value,
  display,
  ...(tol ? { tol } : {}),
});

/** First argument is the 0-based index of the correct option. */
export const pick = (correct: number, ...options: string[]): Answer => ({
  kind: 'choice',
  options,
  correct,
});

type Extra = Partial<Pick<Part, 'figure' | 'solutionFigure' | 'optionFigures'>>;
export const part = (prompt: string, answer: Answer, hints: string[], solution: string[], extra: Extra = {}): Part => ({
  prompt,
  answer,
  hints,
  solution,
  ...extra,
});

export function unitOf(lesson: string, unit: string) {
  const list: Exercise[] = [];
  const add = (
    idNum: number,
    level: Exercise['level'],
    title: string,
    parts: Part[],
    more: { stem?: string; figure?: Figure; use?: 'quiz' }
  ) => {
    list.push({
      id: `g9-algebra-${String(idNum).padStart(2, '0')}`,
      topic: 'g9-algebra',
      lesson: `g9-algebra/${lesson}`,
      unit: `g9-algebra/${lesson}/${unit}`,
      level,
      title,
      parts,
      ...more,
    });
  };
  type L = Exercise['level'];
  return {
    list,
    p: (idNum: number, level: L, title: string, prompt: string, answer: Answer, hints: string[], solution: string[], extra?: Extra) =>
      add(idNum, level, title, [part(prompt, answer, hints, solution, extra)], {}),
    m: (idNum: number, level: L, title: string, stem: string, parts: Part[], figure?: Figure) =>
      add(idNum, level, title, parts, figure ? { stem, figure } : { stem }),
    q: (idNum: number, level: L, title: string, prompt: string, answer: Answer, hints: string[], solution: string[], extra?: Extra) =>
      add(idNum, level, title, [part(prompt, answer, hints, solution, extra)], { use: 'quiz' }),
  };
}
