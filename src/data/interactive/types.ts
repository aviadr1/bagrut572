/**
 * Guided player types. Author src/data/guides/<unit id>.json and bind functions in src/data/interactive/<unit id>.ts.
 * Full guide with an example: docs/interactive.md. Text = Hebrew with $...$ / $$...$$ LaTeX and **bold**.
 */
import type { Answer } from '../types';
export type Text = string;
export type State = Record<string, number>;
export type XY = [number, number];
export type Color = 'a' | 'b' | 'c' | 'd' | 'e' | 'fg' | 'muted';

/* ---------- pictures ---------- */
/** Labels use the small markup of src/lib/plot: a_1, q^2, z_{n+1}, \bar{z}, \u{v}; or plain Hebrew. */
export type Mark =
  | { m: 'dot'; at: XY; color?: Color; r?: number; hollow?: boolean; label?: string }
  | { m: 'seg' | 'arrow'; a: XY; b: XY; color?: Color; dash?: boolean; width?: number; label?: string }
  | { m: 'poly'; pts: XY[]; color?: Color; close?: boolean; fill?: boolean; dash?: boolean }
  | { m: 'ring'; at: XY; r: number; color?: Color; dash?: boolean; fill?: boolean }
  | { m: 'arc'; at: XY; rpx?: number; from: number; to: number; color?: Color; label?: string }   // degrees; rpx = radius in pixels
  | { m: 'fn'; f: (x: number) => number; from?: number; to?: number; color?: Color; dash?: boolean }
  | { m: 'area'; f: (x: number) => number; g?: (x: number) => number; a: number; b: number; color?: Color }
  | { m: 'bar'; x: number; y: number; from?: number; w?: number; color?: Color; faint?: boolean; label?: string }
  | { m: 'text'; at: XY; text: string; color?: Color; anchor?: 'start' | 'middle' | 'end'; size?: number; /** pixels down */ dy?: number };
export interface Frame {
  /** What a blind student should know about the picture. */ label: string;
  x: XY; /** Without y the units are square, centred on 0. */ y?: XY; /** height / width, default 0.7 */ aspect?: number;
  xName?: string; yName?: string; axes?: boolean; grid?: boolean;
}
export interface Figure extends Frame { draw: Mark[] }
export interface Param { id: string; label: Text; min: number; max: number; step: number; init: number; /** LaTeX of the value */ show?: (v: number, s: State) => string; /** false = only the handle changes it */ slider?: boolean }
/** A draggable point: Cartesian (x, y) or polar (r, deg) around `around`. A string is a param id, a number or function is fixed. */
export interface Drag { name: string; label?: string; color?: Color; x?: string | number | ((s: State) => number); y?: string | number | ((s: State) => number); r?: string | number; deg?: string | number; around?: XY; /** The parameters for a point dragged to (x, y), when its place is not a parameter itself. */ set?: (x: number, y: number) => State }
/** Serializable inputs for a free exploration. Never send targets or grading callbacks. */
export interface GraphIntro {
  preset: Extract<import('./schema').InteractionPreset, { kind: 'functionGraph' }>;
  frame: Frame;
  params: Omit<Param, 'show' | 'slider'>[];
}
export interface Widget extends Frame { intro?: GraphIntro; params: Param[]; drag?: Drag[]; draw: (s: State) => Mark[]; /** Live lines under the picture. Do not give the goal away. */ read?: (s: State) => Text[] }

/* ---------- reactions ---------- */
/** say = what a tutor answers to exactly this choice. */
export interface Option { text: Text; say: Text; ok?: boolean }
export interface SmallQuestion { ask: Text; options: Option[] }
/** The ladder after wrong answers: 1 nudge, 2 smaller question (sub), 3 explanation, and then the student goes on. */
export interface Help { nudge: Text; sub?: SmallQuestion; explain: Text }
interface Base { title: Text; text: Text; figure?: Figure }
interface Graded extends Base { help: Help; /** After a right answer: why it works, or what to notice. */ done: Text }

export type Step =
  | (Base & { kind: 'explain'; next?: string })
  /** A guess before the explanation. Nothing is marked right or wrong. */
  | (Base & { kind: 'predict'; options: { text: Text; say: Text }[]; reveal: Text; revealFigure?: Figure })
  | (Graded & { kind: 'choice'; options: Option[]; keepOrder?: true })
  | (Graded & { kind: 'input'; /** LaTeX before the field, for example "a_7=" */ before?: string; answer: Extract<Answer, { kind: 'number' | 'complex' }>; /** Typical wrong values; [re, im] for complex. */ wrong: { value: number | [number, number]; say: Text }[]; help: Help & { sub: SmallQuestion } })
  /** [[1]], [[2]]... inside the formulas of `lines`; blanks[0] fills [[1]]. */
  | (Graded & { kind: 'blanks'; lines: Text[]; blanks: { answer: string; others: { tex: string; say: Text }[] }[] })
  /** Lines in the right order; the player shuffles them. `why` = why this line comes at this point; said on the second wrong try, when this is the first place that is wrong. */
  | (Graded & { kind: 'order'; lines: { text: Text; why: Text }[] })
  /** One line is wrong. Every other line needs a `say` that explains why it is fine. */
  | (Graded & { kind: 'find'; lines: { text: Text; say: Text; wrong?: true }[] })
  | (Graded & { kind: 'match'; pairs: { left: Text | Figure; right: Text; hint: Text }[] })
  | (Graded & { kind: 'manipulate'; preview?: 'auto' | 'featured' | 'guidedOnly'; previewText?: Text; widget: Widget; goal: (s: State) => boolean; /** One state that reaches the goal; checked by the tests and shown at the end of the ladder. */ solution: State; near: { when: (s: State) => boolean; say: Text }[]; help: Help & { sub: SmallQuestion } })
  | (Base & { kind: 'recap'; /** What a good answer mentions; the student ticks them. */ points: Text[]; model: Text });

export type Preview = Pick<Extract<Step, {kind: 'manipulate'}>, 'title' | 'text' | 'widget' | 'preview' | 'previewText' | 'goal' | 'done' | 'near'> & { help: Pick<Help, 'nudge'> };
export interface Guided { lab?: Preview; /** One line under the title: what the student will be able to do. */ goal: Text; minutes: number; steps: Step[]; /** 1-3 lines to remember, shown at the end. */ takeaways: Text[] }

/** Point in space to the plane of the picture: x to the lower left, y to the right, z up. */
export const space = (x: number, y: number, z: number): XY => [y - 0.45 * x, z - 0.35 * x];
/** Degrees to a point. */
export const polar = (r: number, deg: number): XY => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
