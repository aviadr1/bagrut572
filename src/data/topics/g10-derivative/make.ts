/** Short forms for the exercises of this topic. */
import type { Answer, Curve, Exercise, Figure, Part, PlotFigure, Pt } from '../../types.ts';

export const n = (value: number, display = String(value), tol?: number): Answer => (tol === undefined ? { kind: 'number', value, display } : { kind: 'number', value, display, tol });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const open = (display: string): Answer => ({ kind: 'open', display });
export const plot = (alt: string, x: Pt, y: Pt, curves: Curve[], more: Partial<PlotFigure> = {}): PlotFigure => ({ kind: 'plot', alt, x, y, curves, ...more });
export const part = (prompt: string, answer: Answer, hints: string[], solution: string[], more: Partial<Part> = {}): Part => ({ prompt, answer, hints, solution, ...more });

type Level = Exercise['level'];
/** `unit` is "01-rate-of-change/01-steady-or-changing". */
const make = (use: 'practice' | 'quiz') => (no: number, unit: string, level: Level, title: string, parts: Part | Part[], more: { stem?: string; figure?: Figure } = {}): Exercise => ({
  id: `g10-derivative-${use === 'quiz' ? 'q' : ''}${no}`, topic: 'g10-derivative', lesson: `g10-derivative/${unit.split('/')[0]}`, unit: `g10-derivative/${unit}`, use, level, title, ...more, parts: Array.isArray(parts) ? parts : [parts],
});
export const practice = make('practice');
export const quiz = make('quiz');
