import { describe, expect, it } from 'vitest';
import { parseAnswer } from '../src/lib/answers';
import { compileFormula } from '../src/lib/plot/formula';
import { dragPoint, dragTo } from '../src/lib/interactive-logic';
import { guideSchema } from '../src/data/interactive/schema';
import { compileCondition, decodeGuide } from '../src/data/interactive/decode';
import { makePreset } from '../src/data/interactive/presets';
import { guideErrors } from '../src/cms/guides';
import raw from '../src/data/guides/g10-derivative/03-tangent/02-given-slope.json';

describe('authored real functions', () => {
  it('keeps the source, renders LaTeX and binds sliders without changing the answer language', () => {
    const curve = compileFormula('a*q^t', ['a', 'q'], 't');
    expect(curve.source).toBe('a*q^t');
    expect(curve.latex).toContain('q^{t}');
    expect(curve.evaluate(3, { a: 3, q: 2 })).toBe(24);
    expect(curve.evaluate(3, { a: 4, q: 0.5 })).toBe(0.5);
    expect(curve.sample(3, { a: 3, q: 2 }).slope).toBeCloseTo(24 * Math.log(2));
    expect(parseAnswer('a*q^t').ok).toBe(false);
  });

  it.each([
    ['-x^2 + 3x', -2, -10, 7],
    ['2^3^2', 0, 512, 0],
    ['sin(x)', 0, 0, Math.PI / 180],
    ['log_2(x)', 8, 3, 1 / (8 * Math.LN2)],
    ['exp(x) / (1+x)', 0, 1, 0],
    ['sqrt(x+1)', 3, 2, 0.25],
    ['x^x', 2, 4, 4 * (1 + Math.LN2)],
    ['abs(x)', -2, 2, -1],
    ['x^0', 0, 1, 0],
    ['ln(x) * x', 1, 0, 1],
  ] as const)('evaluates %s and its first derivative', (source, x, value, slope) => {
    const result = compileFormula(source).sample(x);
    expect(result.value).toBeCloseTo(value, 10);
    expect(result.slope).toBeCloseTo(slope, 10);
  });

  it('keeps angles explicit and does not invent a tangent or draw across a gap', () => {
    expect(compileFormula('sin(x)', [], 'x', 'radians').sample(0).slope).toBe(1);
    expect(compileFormula('tan(x)').evaluate(90)).toBeNaN();
    expect(compileFormula('abs(x)').sample(0).slope).toBeNaN();
    for (const source of ['1/x', 'ln(x)', 'sqrt(x-1)', 'log_1(x)', '1/(1/x)']) {
      expect(compileFormula(source).evaluate(0)).toBeNaN();
    }
    expect(compileCondition({ kind: 'probe', tests: [{ quantity: 'slope', op: 'ne', value: 1 }] }, [], () => ({ value: 0, slope: NaN }))({})).toBe(false);
  });

  it.each(['z+x', 'constructor(x)', 'sin(x', 'x=2', 'x;2', 'x.foo', 'x[1]', 'cis(x)', '1+'.repeat(150) + '1'])(
    'rejects invalid input %s before publishing', expression => {
      const record = structuredClone(raw);
      record.steps[1].widget!.preset.expression = expression;
      expect(guideErrors('guides', record).length).toBeGreaterThan(0);
    });
});

describe('function graph authoring', () => {
  it('shares the authored graph with the intro without leaking the solution or progress', () => {
    const record = guideSchema.parse(raw);
    const step = decodeGuide(record).steps[1];
    if (step.kind !== 'manipulate') throw Error('Expected graph');
    const intro = step.widget.intro!;
    expect(intro.preset.expression).toBe('x^3 - 3*x');
    expect(intro.params[0]).not.toHaveProperty('target');
    expect(JSON.parse(JSON.stringify(intro))).toEqual(intro);
    const source = record.steps[1];
    if (source.kind !== 'manipulate' || source.widget.preset?.kind !== 'functionGraph') throw Error('Expected graph');
    delete source.widget.preset.probe;
    expect(guideSchema.safeParse(record).success).toBe(false);
  });

  it('uses the same sample for a moving tangent, readouts, drag, success and hints', () => {
    const record = guideSchema.parse(raw);
    const source = record.steps[1];
    if (source.kind !== 'manipulate' || source.widget.preset?.kind !== 'functionGraph') throw Error('Expected graph fixture');
    Object.assign(source.widget.preset, { handle: 'P', derivative: true, projection: true });
    const live = decodeGuide(guideSchema.parse(record)).steps[1];
    if (live.kind !== 'manipulate') throw Error('Expected graph');
    const w = live.widget, handle = w.drag![0];
    const state = dragTo(handle, w.params, { x: 0 }, 2.05, 100);
    expect(dragPoint(handle, state)).toEqual([2, 2]);
    expect(live.goal(state)).toBe(true);
    expect(live.near[0].when({ x: 0 })).toBe(true);
    expect(w.read!(state)).toEqual(['הגובה $2$', 'השיפוע $9$']);
    const curves = w.draw(state).filter(m => m.m === 'fn');
    expect(curves.map(m => m.f(3))).toEqual([18, 24, 11]);
    source.widget.preset.expression = 'x^2';
    expect(guideSchema.safeParse(record).success).toBe(false); // stale solution witness
  });

  it('compares state formulas and validates all parameter references', () => {
    const near = compileCondition({ kind: 'formula', expression: 'a*q^4', op: 'eq', value: 101.25, tol: 5 }, ['a', 'q']);
    expect(near({ a: 20, q: 1.5 })).toBe(true);
    expect(near({ a: 20, q: 1 })).toBe(false);
    expect(() => compileCondition({ kind: 'formula', expression: 'a+x', op: 'eq', value: 0 }, ['a'])).toThrow();
    expect(() => compileCondition({ kind: 'formula', expression: 'a', op: 'lt', value: 0, tol: 1 }, ['a'])).toThrow();
  });

  it('accepts moving coefficients and shows a gap for an undefined point', () => {
    const preset = makePreset({
      kind: 'functionGraph', expression: 'a*sqrt(x)', probe: 't', tangent: true,
      lines: ['$[[formula]]$', '$[[value]]$'],
    }, [{ id: 'a', min: 1 }, { id: 't', min: -2 }]);
    expect(preset.probe!({ a: 2, t: 4 })).toEqual({ value: 4, slope: 0.5 });
    expect(preset.draw!({ a: 2, t: -1 })).toHaveLength(1);
    expect(preset.read!({ a: 2, t: -1 }).join()).not.toMatch(/NaN|undefined|Infinity/);
  });

  it('preserves both point orders and the sequence clipping policy', () => {
    const params = [{ id: 'a', min: 1 }, { id: 'q', min: 0.5 }];
    for (const intercept of ['inFront', 'behindSamples'] as const) {
      const live = makePreset({ kind: 'exponentialFit', until: 3, samples: [[1, 6]], intercept, readout: 'atSamples' }, params);
      const dots = live.draw!({ a: 3, q: 2 }).slice(1);
      expect(dots.map(d => d.color)).toEqual(intercept === 'inFront' ? ['b', 'a'] : ['a', 'b']);
      expect(live.read!({ a: 3, q: 2 })).toEqual(['$f(1)\\approx6.0$']);
    }
    const live = makePreset({ kind: 'geometricBars', ratio: { param: 'q' }, count: 4, clip: 3 }, params);
    expect(live.draw!({ q: -2 }).map(m => m.m === 'bar' && m.y)).toEqual([1, -2, 3, -3]);
  });
});
