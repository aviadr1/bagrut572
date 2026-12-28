/** The editor uses named coordinates and vertices instead of nested tuples and
 * maps. Decimal strings retain exact binary64 values (including -0) on a CMS
 * save. Keep this adapter independent of the validator for lazy browser loads. */
import type { Answer, Exercise, Figure, Part, Pt } from '../types.ts';
import type { z } from 'zod';
import type { storedAnswer, storedExercise, storedFigure, partSchema } from './schema.ts';

export type StoredFigure = z.input<typeof storedFigure>;
export type StoredPart = z.input<typeof partSchema>;
export type StoredExercise = z.input<typeof storedExercise>;

const decimal = (v: number) => Object.is(v, -0) ? '-0' : String(v);
const xy = ([x, y]: Pt) => ({ x: decimal(x), y: decimal(y) });
const pair = ({ x, y }: { x: string; y: string }): Pt => [Number(x), Number(y)];

export function encodeFigure(fig: Figure): StoredFigure {
  if (fig.kind === 'solid') {
    const { points, faces, ...fields } = fig;
    return {
      ...fields,
      points: Object.entries(points).map(([name, [x, y, z]]) => ({ name, x, y, z })),
      ...(faces && { faces: faces.map(of => ({ of })) }),
    };
  }
  const { xName, yName, curves, segments, polygons, circles, points, ...fields } = fig;
  return {
    ...fields,
    ...(xName === '' ? { hideXName: true } : xName && { xName }),
    ...(yName === '' ? { hideYName: true } : yName && { yName }),
    ...(curves && { curves: curves.map(({ f, labelAt, ...c }) => ({
      ...c, ...(typeof f === 'string' ? { f } : { f: f[0], paramY: f[1] }), ...(labelAt && { labelAt: xy(labelAt) }),
    })) }),
    ...(segments && { segments: segments.map(s => ({ ...s, from: xy(s.from), to: xy(s.to) })) }),
    ...(polygons && { polygons: polygons.map(p => ({ ...p, of: p.of.map(xy) })) }),
    ...(circles && { circles: circles.map(c => ({ ...c, at: xy(c.at) })) }),
    ...(points && { points: points.map(p => ({ ...p, at: xy(p.at) })) }),
  };
}

export function encodePart(part: Part): StoredPart {
  const { figure, solutionFigure, optionFigures, answer, ...fields } = part;
  return {
    ...fields,
    answer: answer.kind === 'number' ? { ...answer, value: decimal(answer.value) }
      : answer.kind === 'complex' ? { ...answer, re: decimal(answer.re), im: decimal(answer.im) } : answer,
    ...(figure && { figure: encodeFigure(figure) }),
    ...(solutionFigure && { solutionFigure: encodeFigure(solutionFigure) }),
    ...(optionFigures && { optionFigures: optionFigures.map(encodeFigure) }),
  };
}

export function encodeExercise({ topic, lesson, unit, figure, parts, ...ex }: Exercise): StoredExercise {
  if (!unit || !unit.startsWith(lesson + '/') || !lesson.startsWith(topic + '/')) throw new Error('Invalid unit for ' + ex.id);
  return {
    ...ex, unit, ...(figure && { figure: encodeFigure(figure) }),
    parts: parts.map((p, slot) => ({ slot, ...encodePart(p) })),
  };
}

/** The fixed drills have their own stable IDs and order in saved practice sets. */
export const isDrill = (e: Exercise) => /-d\d+$/.test(e.id);

export function decodeFigure(fig: StoredFigure): Figure {
  if (fig.kind === 'solid') {
    const { faces, points, ...fields } = fig;
    return {
      ...fields, points: Object.fromEntries(points.map(({name, x, y, z}) => [name, [x, y, z] as [number, number, number]])),
      ...(faces && { faces: faces.map(f => f.of) }),
    };
  }
  const { hideXName, hideYName, curves, segments, polygons, circles, points, ...fields } = fig;
  return {
    ...fields,
    ...(hideXName && { xName: '' }), ...(hideYName && { yName: '' }),
    ...(curves && { curves: curves.map(({ f, paramY, labelAt, ...c }) => ({
      ...c, f: paramY ? [f, paramY] as [string, string] : f, ...(labelAt && { labelAt: pair(labelAt) }),
    })) }),
    ...(segments && { segments: segments.map(s => ({ ...s, from: pair(s.from), to: pair(s.to) })) }),
    ...(polygons && { polygons: polygons.map(p => ({ ...p, of: p.of.map(pair) })) }),
    ...(circles && { circles: circles.map(c => ({ ...c, at: pair(c.at) })) }),
    ...(points && { points: points.map(p => ({ ...p, at: pair(p.at) })) }),
  };
}
export function decodeAnswer(a: z.input<typeof storedAnswer>): Answer {
  if (a.kind === 'number') return { ...a, value: Number(a.value) };
  if (a.kind === 'complex') return { ...a, re: Number(a.re), im: Number(a.im) };
  return a;
}
export function toExercise(ex: z.output<typeof storedExercise>): Exercise {
  const [topic, lesson] = ex.unit.split('/');
  return { ...ex, topic: topic as Exercise['topic'], lesson: topic + '/' + lesson, parts: ex.parts.map(({slot: _, ...p}) => p) };
}

/** Already checked during the static build. Do not bundle Zod or import other topics on the student page. */
export function decodeExercise({ figure, parts, ...ex }: StoredExercise): Exercise {
  return toExercise({
    ...ex, ...(figure && { figure: decodeFigure(figure) }),
    parts: parts.map(({ figure, solutionFigure, optionFigures, answer, ...p }) => ({
      ...p, answer: decodeAnswer(answer),
      ...(figure && { figure: decodeFigure(figure) }),
      ...(solutionFigure && { solutionFigure: decodeFigure(solutionFigure) }),
      ...(optionFigures && { optionFigures: optionFigures.map(decodeFigure) }),
    })),
  });
}
