/** Short ways to write the exercises of this topic. */
import type { Answer, Exercise, Part, PlotFigure } from '../../types.ts';

export const UNITS = [
  '01-ratios/01-why-fixed', '01-ratios/02-find-a-side', '01-ratios/03-find-an-angle', '01-ratios/04-combined',
  '02-values/01-growing-angle', '02-values/02-special-angles', '02-values/03-identities', '02-values/04-combined',
  '03-shapes/01-isosceles', '03-shapes/02-rectangle-and-rhombus', '03-shapes/03-trapezoid', '03-shapes/04-area-with-sine', '03-shapes/05-obtuse-angle', '03-shapes/06-with-letters', '03-shapes/07-combined',
];
type Level = 1 | 2 | 3 | 4;
type More = { stem?: string; figure?: PlotFigure };
/** unit: 1 to 15. Ids: g10-trig-<unit><nn>; from nn = 51 on they are for the test of the unit. */
const make = (unit: number, nn: number, level: Level, title: string, more: More, parts: Part[], use?: 'quiz'): Exercise => {
  const id = UNITS[unit - 1]!, two = (n: number) => String(n).padStart(2, '0');
  return { id: `g10-trig-${two(unit)}${two(nn)}`, topic: 'g10-trig', lesson: `g10-trig/${id.split('/')[0]}`, unit: `g10-trig/${id}`, ...(use ? { use } : {}), title, level, ...more, parts };
};
export const practice = (unit: number, nn: number, level: Level, title: string, more: More, ...parts: Part[]) => make(unit, nn, level, title, more, parts);
export const quiz = (unit: number, nn: number, level: Level, title: string, more: More, part: Part) => make(unit, 50 + nn, level, title, more, [part], 'quiz');
export const part = (prompt: string, answer: Answer, hints: string[], ...solution: string[]): Part => ({ prompt, answer, hints, solution });

/** An exact answer. */
export const exact = (value: number, display = String(value)): Answer => ({ kind: 'number', value, display });
/** A rounded length or area: two digits after the point. The tolerance also accepts a calculation with values rounded to four digits. */
export const about = (value: number): Answer => ({ kind: 'number', value, display: value.toFixed(2), tol: Math.max(0.02, 0.001 * Math.abs(value)) });
/** A rounded angle in degrees. */
export const angle = (value: number): Answer => ({ kind: 'number', value, display: `${value.toFixed(2)}^\\circ`, tol: 0.1 });
export const degrees = (value: number): Answer => ({ kind: 'number', value, display: `${value}^\\circ` });
export const pick = (correct: number, ...options: string[]): Answer => ({ kind: 'choice', options, correct });
export const proof = (display: string): Answer => ({ kind: 'open', display });
