import type { TopicId } from './curriculum';
/** All text fields: Hebrew, with $...$ / $$...$$ LaTeX and **bold**. Use String.raw for LaTeX. */
export type Answer =
  | { kind: 'number'; value: number; tol?: number; display: string }            // display = LaTeX, no $
  | { kind: 'complex'; re: number; im: number; tol?: number; display: string }
  | { kind: 'choice'; options: string[]; correct: number }
  | { kind: 'open'; display: string };                                          // proofs/sketches: self-check
/** Drawings as plain data, rendered by components/practice/Figure. alt: say what is drawn, without giving the answer away. */
export type Pt = [number, number];
export type Tone = 1 | 2 | 3 | 4 | 5;                                         // --plot-1 .. --plot-5
/** f: y as an expression in x, or [x, y] as expressions in t (then from/to are required). Syntax: "x*e^(-x)", "ln(x)/x", "sqrt(4-x^2)", "abs(x)", pi. */
export interface Curve { f: string | [string, string]; from?: number; to?: number; color?: Tone; dash?: boolean; label?: string; labelAt?: Pt }
export interface PlotFigure {
  kind: 'plot'; alt: string;
  x: Pt; y: Pt;                                                               // visible ranges
  square?: boolean;                                                           // same unit on both axes (analytic geometry, Gauss plane)
  axes?: boolean; numbers?: boolean; xName?: string; yName?: string;          // axes and numbers are on by default
  curves?: Curve[];
  asymptotes?: ({ x: number } | { y: number })[];
  areas?: { f: string; g?: string; a: number; b: number; color?: Tone }[];    // between f and g (default the x axis) on [a, b]
  polygons?: { of: Pt[]; color?: Tone }[];
  circles?: { at: Pt; r: number; color?: Tone; dash?: boolean }[];
  segments?: { from: Pt; to: Pt; color?: Tone; dash?: boolean; arrow?: boolean; label?: string }[];
  points?: { at: Pt; label?: string; hollow?: boolean; color?: Tone; pos?: 'ne' | 'nw' | 'se' | 'sw' }[];
}
/** Convex solid from 3D coordinates; hidden edges are dashed automatically. Same data as components/figures/Solid.astro. */
export interface SolidFigure {
  kind: 'solid'; alt: string;
  points: Record<string, [number, number, number]>;                           // a name that starts with "_" gets no label
  faces?: string[][]; shade?: { of: string[]; color?: Tone }[];
  segments?: { from: string; to: string; label?: string; color?: Tone; arrow?: boolean; dash?: boolean }[];
  dots?: string[]; angles?: { at: string; from: string; to: string; label?: string; right?: boolean; color?: Tone }[];
  az?: number; el?: number;                                                   // viewing angles, default 28 and 17
}
export type Figure = PlotFigure | SolidFigure;
export interface Part {
  label?: string; prompt: string; answer: Answer; hints?: string[]; solution: string[];
  figure?: Figure; solutionFigure?: Figure; optionFigures?: Figure[];                  // solutionFigure: shown only inside the revealed solution; optionFigures: only with a choice answer, one per option
}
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
  figure?: Figure;          // drawn under the stem
  parts: Part[];
}
/** What the index of exercises knows (lib/exercise-index.ts). quick: fits one phone screen, see forQuick. Every Exercise is also a Brief. */
export interface Brief extends Pick<Exercise, 'id' | 'topic' | 'lesson' | 'unit' | 'from' | 'use' | 'title' | 'level'> { parts: { length: number }; quick?: true }
export interface Video {
  youtubeId: string; url?: string; title: string; channel: string; lang: 'he' | 'en'; topic: TopicId;
  lessons?: string[]; units?: string[]; minutes?: number; start?: number; why: string;       // start: second at which the relevant part begins; why: one Hebrew sentence on what it is good for
}
export interface Resource {
  /** Stable key when referenced by a paper or a mock. */
  id?: string;
  title: string; url: string; source: string; topic: TopicId | 'exam';
  kind: 'exam' | 'solution' | 'matkonet' | 'worksheet' | 'summary' | 'course' | 'formula-sheet';
  year?: string; note?: string; solved?: boolean;
}
