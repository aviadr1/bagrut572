import type { TopicId } from './curriculum';
/** All text fields: Hebrew, with $...$ / $$...$$ LaTeX and **bold**. Use String.raw for LaTeX. */
export type Answer =
  | { kind: 'number'; value: number; tol?: number; display: string }            // display = LaTeX, no $
  | { kind: 'complex'; re: number; im: number; tol?: number; display: string }
  | { kind: 'choice'; options: string[]; correct: number }
  | { kind: 'open'; display: string };                                          // proofs/sketches: self-check
export interface Part { label?: string; prompt: string; answer: Answer; hints?: string[]; solution: string[] }
export interface Exercise {
  id: string;               // globally unique: "<topic>-<nn>"
  topic: TopicId;
  lesson: string;           // lesson id from curriculum.ts
  unit?: string;            // unit id: "<lesson id>/<nn-slug>"
  from?: string;            // id of the exercise this short one was split from (see exercises/drills)
  use?: 'practice' | 'quiz'; // default practice; quiz = short, one part, auto-checkable (never 'open')
  title: string;
  level: 1 | 2 | 3 | 4;    // 1 warm-up, 2 standard, 3 hard, 4 full bagrut-style question
  stem?: string;            // shared intro for multi-part questions
  parts: Part[];
}
export interface Video {
  youtubeId: string; title: string; channel: string; lang: 'he' | 'en'; topic: TopicId;
  lessons?: string[]; units?: string[]; minutes?: number; why: string;       // why: one Hebrew sentence on what it is good for
}
export interface Resource {
  title: string; url: string; source: string; topic: TopicId | 'exam';
  kind: 'exam' | 'solution' | 'matkonet' | 'worksheet' | 'summary' | 'course' | 'formula-sheet';
  year?: string; note?: string; solved?: boolean;
}
