import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Figure from '../src/components/practice/Figure';
import { EXERCISES } from '../src/data/exercises';
import type { PlotFigure, SolidFigure } from '../src/data/types';
import { compile, figureProblems, project } from '../src/lib/figure';

const plot: PlotFigure = { kind: 'plot', alt: 'גרף', x: [-1, 5], y: [-1, 2], curves: [{ f: 'x*e^(-x)' }, { f: ['2cos(t)', 'sin(t)'], from: 0, to: 6.3 }], points: [{ at: [1, 0.37], label: 'A' }], asymptotes: [{ y: 0 }], areas: [{ f: 'x*e^(-x)', a: 0, b: 2 }] };
const cube: SolidFigure = {
  kind: 'solid', alt: 'קובייה',
  points: { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] },
  faces: ['ABCD', 'EFGH', 'ABFE', 'BCGF', 'CDHG', 'DAEH'].map((s) => [...s]), segments: [{ from: 'A', to: 'G' }], angles: [{ at: 'A', from: 'C', to: 'G', label: 'α' }],
};

describe('expressions', () => {
  it.each<[string, number, number]>([
    ['x*e^(-x)', 1, 1 / Math.E], ['xe^x', 2, 2 * Math.E ** 2], ['-x^2', 3, -9], ['2^-x', 1, 0.5], ['2x/4x', 3, 4.5], ['ln(x)/x', Math.E, 1 / Math.E],
    ['sqrt(4-x^2)', 0, 2], ['abs(x-3)+1', 1, 3], ['2^3^2', 0, 512], ['8-3-2', 0, 3], ['2(x+1)(x-1)', 2, 6], ['cos(pi*t)', 1, -1], ['x-1', 5, 4],
  ])('%s at %d', (src, x, want) => expect(compile(src)(x)).toBeCloseTo(want, 10));
  it.each(['', 'x+', '(x', 'foo', 'ln x', 'x)', '*2'])('rejects "%s"', (src) => expect(() => compile(src)).toThrow());
});

describe('figures', () => {
  it('finds hidden edges: a cube shows 9 of its 12 edges', () => expect(project(cube, 340).edges.map((e) => e.seen).sort()).toEqual([...Array(3).fill(false), ...Array(9).fill(true)]));
  it('accepts good figures', () => expect([figureProblems(plot), figureProblems(cube)]).toEqual([[], []]));
  it('renders with an accessible name', () => { for (const f of [plot, cube]) { const html = renderToStaticMarkup(createElement(Figure, { figure: f })); expect(html).toContain(`role="img" aria-label="${f.alt}"`); expect(html).not.toMatch(/NaN|undefined/); } });
  it.each([
    [{ ...plot, alt: ' ' }, 'alt'], [{ ...plot, points: [{ at: [NaN, 0] }] }, 'finite'], [{ ...plot, curves: [{ f: 'x+' }] }, 'unexpected'], [{ ...plot, curves: [{ f: 'x+100' }] }, 'not visible'],
    [{ ...plot, curves: [{ f: ['t', 't'] }] }, 'from and to'], [{ ...plot, points: [{ at: [9, 9] }] }, 'outside'], [{ ...cube, dots: ['Z'] }, 'unknown point'],
  ] as [PlotFigure | SolidFigure, string][])('reports a broken figure %#', (f, word) => expect(figureProblems(f).join()).toContain(word));
});

describe('figures in the exercises', () => {
  const parts = EXERCISES.flatMap((e) => e.parts.map((part, i) => ({ id: `${e.id}/${i}`, part })));
  it('can be drawn', () => {
    const all = [...EXERCISES.map((e) => ({ id: e.id, figs: e.figure ? [e.figure] : [] })), ...parts.map(({ id, part }) => ({ id, figs: [...(part.figure ? [part.figure] : []), ...(part.optionFigures ?? [])] }))];
    expect(all.flatMap(({ id, figs }) => figs.flatMap((f) => figureProblems(f).map((m) => `${id}: ${m}`)))).toEqual([]);
  });
  it('option figures match the options', () => {
    const bad = parts.filter(({ part }) => part.optionFigures && (part.answer.kind !== 'choice' || part.answer.options.length !== part.optionFigures.length));
    expect(bad.map((b) => b.id)).toEqual([]);
  });
});
