import { z } from 'zod';
import { figureProblems } from '../../lib/figure.ts';
import { decodeAnswer, toExercise, decodeFigure } from './wire.ts';

const text = z.string().regex(/\S/);
export const decimalPattern = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
const decimal = z.string().regex(decimalPattern).refine(s => Number.isFinite(Number(s)), 'נדרש מספר סופי');
const n = z.number();
const flag = z.boolean().optional();
const tone = z.literal([1, 2, 3, 4, 5]).optional();
const style = { color: tone, dash: flag };
const point = z.strictObject({ x: decimal, y: decimal });
const range = z.tuple([n, n]);
const segment = { ...style, label: text.optional(), arrow: flag };
const plot = z.strictObject({
  kind: z.literal('plot'), alt: text, x: range, y: range, square: flag, axes: flag, numbers: flag,
  xName: text.optional(), yName: text.optional(), hideXName: flag, hideYName: flag,
  curves: z.array(z.strictObject({
    f: text, paramY: text.optional(), from: n.optional(), to: n.optional(), label: text.optional(),
    labelAt: point.optional(), ...style,
  })).optional(),
  asymptotes: z.array(z.union([z.strictObject({ x: n }), z.strictObject({ y: n })])).optional(),
  areas: z.array(z.strictObject({ f: text, g: text.optional(), a: n, b: n, color: tone })).optional(),
  polygons: z.array(z.strictObject({ of: z.array(point).min(3), color: tone })).optional(),
  circles: z.array(z.strictObject({ at: point, r: n.positive(), ...style })).optional(),
  segments: z.array(z.strictObject({ from: point, to: point, ...segment })).optional(),
  points: z.array(z.strictObject({
    at: point, label: z.string().optional(), hollow: flag, color: tone, pos: z.enum(['ne', 'nw', 'se', 'sw']).optional(),
  })).optional(),
});
const solid = z.strictObject({
  kind: z.literal('solid'), alt: text, az: n.optional(), el: n.optional(),
  points: z.array(z.strictObject({ name: text, x: n, y: n, z: n })).min(1)
    .refine(ps => new Set(ps.map(p => p.name)).size === ps.length, 'לכל קודקוד דרוש שם ייחודי'),
  faces: z.array(z.strictObject({ of: z.array(text).min(3) })).optional(),
  shade: z.array(z.strictObject({ of: z.array(text), color: tone })).optional(),
  segments: z.array(z.strictObject({ from: text, to: text, ...segment })).optional(),
  dots: z.array(text).optional(),
  angles: z.array(z.strictObject({ at: text, from: text, to: text, label: text.optional(), right: flag, color: tone })).optional(),
});
export const storedFigure = z.discriminatedUnion('kind', [plot, solid]);
export const figureSchema = storedFigure.transform(decodeFigure).superRefine((fig, ctx) => {
  for (const message of figureProblems(fig)) ctx.addIssue({ code: 'custom', message });
});
const display = { display: text, tol: n.nonnegative().optional() };
export const storedAnswer = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('number'), value: decimal, ...display }),
  z.strictObject({ kind: z.literal('complex'), re: decimal, im: decimal, ...display }),
  z.strictObject({ kind: z.literal('choice'), options: z.array(text).min(2), correct: z.int().nonnegative() })
    .refine(a => a.correct < a.options.length, { path: ['correct'], message: 'התשובה הנכונה חייבת להצביע על אפשרות קיימת' }),
  z.strictObject({ kind: z.literal('open'), display: text }),
]);
export const answerSchema = storedAnswer.transform(decodeAnswer);
export const partSchema = z.strictObject({
  label: text.optional(), prompt: text, answer: answerSchema,
  hints: z.array(text).optional(), solution: z.array(text).min(1),
  figure: figureSchema.optional(), solutionFigure: figureSchema.optional(), optionFigures: z.array(figureSchema).optional(),
});

const id = z.string().regex(/^[a-z0-9-]+$/);
const part = partSchema.extend({ slot: z.int().nonnegative() });
export const storedExercise = z.strictObject({
  id, unit: z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/), from: id.optional(),
  use: z.enum(['practice', 'quiz']).optional(),
  title: text.refine(t => !/[\t\n\r]/.test(t), 'הכותרת חייבת להיות בשורה אחת'),
  level: z.literal([1, 2, 3, 4]), stem: text.optional(), figure: figureSchema.optional(), parts: z.array(part).min(1),
}).superRefine((ex, ctx) => {
  if (!ex.id.startsWith(ex.unit.split('/')[0] + '-')) ctx.addIssue({ code: 'custom', path: ['id'], message: 'מזהה התרגיל חייב להתאים לנושא היחידה' });
  if (ex.use === 'quiz' && (ex.parts.length !== 1 || ex.parts[0]?.answer.kind === 'open'))
    ctx.addIssue({ code: 'custom', path: ['parts'], message: 'במבחן קצר נדרש סעיף אחד הנבדק אוטומטית' });
  ex.parts.forEach((p, i) => {
    if (p.slot !== i) ctx.addIssue({ code: 'custom', path: ['parts', i, 'slot'], message: 'מספור הסעיפים מתחיל באפס ונשמר לפי הסדר כדי לשמור את ההתקדמות' });
    if (p.optionFigures && (p.answer.kind !== 'choice' || p.answer.options.length !== p.optionFigures.length))
      ctx.addIssue({ code: 'custom', path: ['parts', i, 'optionFigures'], message: 'נדרש שרטוט אחד לכל אפשרות' });
  });
});
export const exerciseSchema = storedExercise.transform(toExercise);

export function parseBank(topic: string, data: unknown) {
  const result = z.array(exerciseSchema).safeParse(data);
  if (!result.success) throw new Error('Exercise bank ' + topic + ': ' + result.error.message);
  const ids = new Map(result.data.map(e => [e.id, e]));
  if (ids.size !== result.data.length) throw new Error('Duplicate exercise ID in ' + topic);
  for (const e of result.data) {
    if (e.topic !== topic) throw new Error('Wrong exercise bank for ' + e.id);
    if (e.from && (!ids.has(e.from) || e.from === e.id || ids.get(e.from)!.from)) throw new Error('Unknown or chained source for ' + e.id);
  }
  return result.data;
}
