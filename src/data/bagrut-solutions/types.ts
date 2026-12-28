import { z } from 'zod';
import { text } from '../exam-catalog/base.ts';

/** CMS objects with labeled coordinates, converted to the existing renderer's tuples. */
const number = z.number();
const color = z.literal([1, 2, 3, 4, 5]);
export type PlotColor = z.infer<typeof color>;
const pt = z.strictObject({ x: number, y: number }).transform(({ x, y }): [number, number] => [x, y]);
const range = pt.refine(([min, max]) => min < max, 'Expected an increasing axis range');
const flag = z.boolean().optional();
const label = text.optional();
const style = { color: color.optional(), dash: flag };
const center = { cx: number, cy: number, r: number.positive() };
const position = { at: pt, color: color.optional() };
const offset = { dx: number.optional(), dy: number.optional() };
const diagram = z.strictObject({
  alt: text, caption: label, x: range, y: range, axes: flag, xName: label, yName: label, grid: flag,
  circles: z.strictObject({ ...center, ...style, fill: flag }).array().optional(),
  polys: z.strictObject({ pts: pt.array().min(2), ...style, close: flag, fill: flag }).array().optional(),
  segments: z.strictObject({ from: pt, to: pt, ...style, arrow: flag }).array().optional(),
  arcs: z.strictObject({ ...center, startDeg: number, endDeg: number, color: color.optional(), label }).array().optional(),
  dots: z.strictObject({ ...position, ...offset, label, hollow: flag }).array().optional(),
  texts: z.strictObject({ ...position, text }).array().optional(),
});
const step = z.strictObject({ title: text, explain: text, math: text.array().optional(), reason: label });
const part = z.strictObject({ label: text, ask: text, diagram: diagram.optional(), steps: step.array().min(1), answer: text });
export const solutionSchema = z.strictObject({
  id: z.string().regex(/^(572|582)-\d{4}-\d+-q[1-5]$/), setup: text, diagram: diagram.optional(),
  parts: part.array().min(1), mistakes: text.array().optional(),
});
export type BagrutDiagramSpec = z.output<typeof diagram>;
export type SolutionStep = z.output<typeof step>;
export type SolutionPart = z.output<typeof part>;
export type BagrutFullSolution = z.output<typeof solutionSchema>;
