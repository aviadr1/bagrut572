import { compileFormula } from '../../lib/plot/formula';
import type { InteractionPreset } from './schema';
import type { Drag, Mark, State, Widget, XY } from './types';
import { alg, arrow, dot } from './complex/kit';
import { bars, terms } from './sequences/draw';
import { line, n2 } from './exp-log/marks';

export type Probe = (state: State) => { value: number; slope: number };
interface Live {
  draw?: Widget['draw'];
  read?: Widget['read'];
  probe?: Probe;
  handle?: Drag;
}
const pair = ([x, y]: number[]): XY => [x, y];
const display = (v: number) => Number.isFinite(v) ? n2(v) : '\\text{, }';

/** Shared by the editor validator and the player. Compile expressions outside the render loop. */
export function makePreset(p: InteractionPreset, params: { id: string; min: number }[]): Live {
  const control = (id: string) => {
    const param = params.find(item => item.id === id);
    if (!param) throw new Error('חסר מחוון ' + id);
    return param;
  };
  switch (p.kind) {
    case 'functionGraph': {
      const { probe, variable = 'x', from, to, color = 'a', dash } = p;
      if (from !== undefined && to !== undefined && from >= to) throw new Error('תחום הפונקציה הפוך');
      if (probe) control(probe);
      if (!probe && (p.tangent || p.projection || p.handle)) throw new Error('נדרש מחוון לנקודת המעקב');
      const names = params.map(item => item.id).filter(id => id !== probe || id !== variable);
      const curve = compileFormula(p.expression, names, variable, p.angles);
      const sample = (s: State) => {
        const x = s[probe!];
        return x < (from ?? -Infinity) || x > (to ?? Infinity)
          ? { value: NaN, slope: NaN } : curve.sample(x, s);
      };
      for (const text of p.lines ?? []) {
        const literal = text.replace(/\[\[formula\]\]/g, '');
        const rest = probe ? literal.replace(/\[\[(x|value|slope)\]\]/g, '') : literal;
        if (rest.includes('[[') || rest.includes(']]')) throw new Error('שדה לא מוכר או חסרה נקודת מעקב');
      }
      return {
        handle: p.handle && probe ? { name: p.handle, x: probe, y: s => sample(s).value, color: 'c' } : undefined,
        probe: probe ? sample : undefined,
        draw(s) {
          const marks: Mark[] = [{ m: 'fn', f: x => curve.evaluate(x, s), from, to, color, dash }];
          if (p.derivative) marks.push({ m: 'fn', f: x => curve.sample(x, s).slope, from, to, color: 'c', dash: true });
          if (!probe) return marks;
          const x = s[probe], { value, slope } = sample(s);
          if (!Number.isFinite(value)) return marks;
          if (p.projection) marks.push({ m: 'seg', a: [x, 0], b: [x, value], color: 'muted', dash: true });
          if (p.tangent && Number.isFinite(slope)) marks.push(line(slope, x, value));
          if (!p.handle) marks.push(dot([x, value], 'c'));
          return marks;
        },
        read: p.lines && (s => {
          const point = probe && sample(s);
          const fields: Record<string, string> = { formula: curve.latex };
          if (point && probe) Object.assign(fields, { x: display(s[probe]), value: display(point.value), slope: display(point.slope) });
          return p.lines!.map(text => text.replace(/\[\[(.*?)\]\]/g, (_, key) => fields[key]));
        }),
      };
    }
    case 'complexPoint': {
      control('a'); control('b');
      const d = p.difference;
      return {
        draw: d && (({ a, b }) => [
          dot(pair(d.w), 'a', 'w'), dot(pair(d.z), 'a', 'z'),
          arrow(pair(d.w), pair(d.z), 'a', true), arrow([0, 0], [a, b], 'b'),
        ]),
        read: ({ a, b }) => ['$' + p.symbol + '=' + alg(a, b) + '$'],
      };
    }
    case 'geometricBars': {
      const { param, subtract = 0, divideBy = 1 } = p.ratio;
      control(param);
      return { draw: s => bars(terms(1, (s[param] - subtract) / divideBy, p.count)
        .map(v => Math.max(-p.clip, Math.min(p.clip, v)))) };
    }
    case 'exponentialFit': {
      control('a');
      if (control('q').min <= 0) throw new Error('בסיס הפונקציה המעריכית חייב להיות חיובי');
      const dots: Mark[] = p.samples.map(at => ({ m: 'dot', at: pair(at), color: 'b', r: 6 }));
      const value = ({ a, q }: State, t: number) => a * q ** t;
      return {
        draw(s) {
          const origin: Mark = { m: 'dot', at: [0, s.a], color: 'a', r: 4 };
          return [
            { m: 'fn', f: t => value(s, t), from: 0, to: p.until, color: 'a' },
            ...(p.intercept === 'inFront' ? [...dots, origin] : [origin, ...dots]),
          ];
        },
        read(s) {
          if (p.readout === 'equation') return ['$f(t)=' + s.a + '\\cdot' + s.q + '^t$'];
          const values = p.samples.map(([t]) => 'f(' + t + ')\\approx' + value(s, t).toFixed(1));
          return ['$' + values.join(',\\quad ') + '$'];
        },
      };
    }
  }
}
