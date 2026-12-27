/**
 * Class tests of a grade: the shape of the data and short ways to write it. The structure is ours (docs/grade10-plan.md, "Proposed class tests").
 * Every part names the unit that teaches it, so a mistake leads to the right lesson.
 */
import type { ExamPart } from '../mock-exams';
import type { Answer, Exercise, Figure, PlotFigure, Pt } from '../types';

export interface ClassQuestion extends Omit<Exercise, 'parts' | 'id'> { id: string; number: number; chapter: string; parts: ExamPart[] }
export interface ClassTest {
  id: string; title: string; blurb: string; questions: ClassQuestion[];
  minutes: number; /** how many questions the student answers; without it, all */ choose?: number;
}

export const R = String.raw;
export const n = (value: number, display = String(value)): Answer => ({ kind: 'number', value, display });
/** A rounded number: two digits after the point, and a tolerance for rounding on the way. */
export const about = (value: number, tol = 0.05): Answer => ({ kind: 'number', value, display: value.toFixed(2), tol });
export const angle = (value: number): Answer => ({ kind: 'number', value, display: `${value.toFixed(2)}^\\circ`, tol: 0.1 });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });

/** `unit` without its prefix "g10-". */
export const p = (points: number, unit: string, prompt: string, answer: Answer, ...solution: string[]): ExamPart => ({ points, review: `g10-${unit}`, prompt, answer, solution });
type Q = Omit<ClassQuestion, 'id' | 'number' | 'chapter' | 'topic' | 'lesson' | 'level'>;
/** The topic and the lesson of a question are those of its first part. */
export function test(id: string, title: string, blurb: string, more: { minutes: number; choose?: number; chapters?: string[] }, questions: Q[]): ClassTest {
  const { chapters, ...rest } = more;
  return { id, title, blurb, ...rest, questions: questions.map((q, i) => {
    const lesson = q.parts[0]!.review!.split('/').slice(0, 2).join('/');
    return { ...q, id: `${id}-q${i + 1}`, number: i + 1, chapter: chapters?.[i] ?? '', level: 4, topic: lesson.split('/')[0] as ClassQuestion['topic'], lesson };
  }) };
}

/** A graph on axes. */
export const plot = (alt: string, x: Pt, y: Pt, more: Omit<PlotFigure, 'kind' | 'alt' | 'x' | 'y'>): Figure => ({ kind: 'plot', alt, x, y, ...more });
export const rad = (d: number) => (d * Math.PI) / 180;
export const atan = (v: number) => (Math.atan(v) * 180) / Math.PI;
