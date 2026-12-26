import type { Answer, Exercise, Part } from '../../types';

export const r = String.raw;
export const num = (value: number, display = String(value), tol?: number): Answer => ({ kind: 'number', value, display, tol });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });

/** [prompt, answer, hints, solution steps] */
export type P = [string, Answer, string[], string[]];
const part = ([prompt, answer, hints, solution]: P): Part => ({ prompt, answer, hints, solution });
type Level = Exercise['level'];

/** Builders for one unit: p = practice with one or more parts, q = quiz item. */
export function unit(lesson: string, slug: string) {
  const base = { topic: 'sequences' as const, lesson, unit: `${lesson}/${slug}` };
  return {
    p: (n: number, level: Level, title: string, stem: string, ...parts: P[]): Exercise => ({ ...base, id: `sequences-${n}`, level, title, ...(stem && { stem }), parts: parts.map(part) }),
    q: (n: number, level: Level, title: string, ...one: P): Exercise => ({ ...base, id: `sequences-${n}`, use: 'quiz', level, title, parts: [part(one)] }),
  };
}
