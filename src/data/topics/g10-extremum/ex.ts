/** Short ways to write the exercises of this topic. */
import type { Answer, Exercise, Figure, Part, PlotFigure, Pt, Tone } from '../../types';

export const r = String.raw;
export const num = (value: number, display = String(value), tol?: number): Answer => (tol === undefined ? { kind: 'number', value, display } : { kind: 'number', value, display, tol });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const part = (prompt: string, answer: Answer, hints: string[], ...solution: string[]): Part => ({ prompt, answer, hints, solution });
/** `no`: a number of its own, for a question that took the place of another one, so saved answers are not mixed. */
type More = { stem?: string; figure?: Figure; no?: number };
/** The exercises of one unit: practice ids go on from `first`, quiz ids from `firstQuiz`. */
export function unit(id: string, first: number, firstQuiz: number, practice: [Exercise['level'], string, More, ...Part[]][], quiz: [Exercise['level'], string, Part, Figure?][]): Exercise[] {
  const lesson = id.split('/').slice(0, 2).join('/'), two = (n: number) => String(n).padStart(2, '0'), topic = 'g10-extremum' as const;
  return [
    ...practice.map(([level, title, { no, ...more }, ...parts], i): Exercise => ({ id: `${topic}-${two(no ?? first + i)}`, topic, lesson, unit: id, level, title, ...more, parts })),
    ...quiz.map(([level, title, p, figure], i): Exercise => ({ id: `${topic}-q${two(firstQuiz + i)}`, topic, lesson, unit: id, use: 'quiz', level, title, ...(figure ? { figure } : {}), parts: [p] })),
  ];
}
type Corner = 'ne' | 'nw' | 'se' | 'sw';
/** A drawing without axes, in equal units: filled shapes, named points, and segments with a length written on them. */
export const shape = (alt: string, x: Pt, y: Pt, polygons: [Pt[], Tone][], points: [Pt, string, Corner][] = [], segments: [Pt, Pt, string, Tone?][] = []): PlotFigure => ({
  kind: 'plot', alt, x, y, square: true, axes: false, numbers: false, polygons: polygons.map(([of, color]) => ({ of, color })),
  points: points.map(([at, label, pos]) => ({ at, label, pos, color: 4 })), segments: segments.map(([from, to, label, color = 2]) => ({ from, to, label, color })),
});
