import { makeLab } from './lab';
import { compileFormula, stateFormula } from '../../lib/plot/formula';
import { makePreset, type Probe } from './presets';
import type { GuideRecord } from './schema';
export type { GuideRecord } from './schema';
import type { Drag, Figure, Frame, Guided, Mark, Param, State, Step, Widget, XY } from './types';

/** A reference can reach only a callback of the declared type in this particular unit's module.
 * Drawing, live numerical readouts and nontrivial predicates need a renderer or math implementation.
 * All authored settings, solution witnesses, prompts, feedback, diagrams and hints live in the record.
 */
type Curve = (x: number) => number;
type Position = (s: State) => number;
type Rule = (s: State) => boolean;
type Functions = {
  draw: Widget['draw'];
  read: NonNullable<Widget['read']>;
  curve: Curve;
  predicate: Rule;
  format: NonNullable<Param['show']>;
  position: Position;
  set: NonNullable<Drag['set']>;
};
export type GuideBehaviors = { [K in keyof Functions]?: Record<string, Functions[K]> };
export type GuideAdapter = GuideBehaviors | ((record: GuideRecord) => GuideBehaviors);

export function curveOf(mark: Mark, side: 'f' | 'g' = 'f'): Curve {
  if (side === 'f' && (mark.m === 'fn' || mark.m === 'area')) return mark.f;
  if (side === 'g' && mark.m === 'area' && mark.g) return mark.g;
  throw new Error('Missing curve in guided figure');
}
export function asPosition(value: Drag['x']): Position {
  if (typeof value === 'function') return value;
  throw new Error('Expected computed handle position');
}

type RecordStep = GuideRecord['steps'][number];
type RecordFigure = NonNullable<RecordStep['figure']>;
export type RecordWidget = Extract<RecordStep, {kind: 'manipulate'}>['widget'];
export function widgetSettings(record: GuideRecord, slot: number): RecordWidget {
  const step = record.steps[slot - 1];
  if (step?.kind !== 'manipulate') throw new Error(record.unit + ': no widget at step ' + slot);
  return step.widget;
}
type RecordDrag = NonNullable<RecordWidget['drag']>[number];
type Condition = Extract<RecordStep, {kind: 'manipulate'}>['goal'];

const compare = {
  eq: (a: number, b: number) => a === b, ne: (a: number, b: number) => a !== b,
  lt: (a: number, b: number) => a < b, lte: (a: number, b: number) => a <= b,
  gt: (a: number, b: number) => a > b, gte: (a: number, b: number) => a >= b,
};
export function matches(tests: Extract<Condition, { kind: 'all' }>['tests'], state: State) {
  return tests.every(t => compare[t.op](state[t.param], t.value));
}
function comparison({ op, value, tol }: { op: keyof typeof compare; value: number; tol?: number }) {
  if (tol !== undefined && op !== 'eq' && op !== 'ne') throw new Error('סבילות מתאימה רק להשוואת שוויון או אי־שוויון מדויק');
  return (actual: number) => Number.isFinite(actual) && (tol === undefined
    ? compare[op](actual, value) : (Math.abs(actual - value) < tol) === (op === 'eq'));
}
export function compileCondition(c: Exclude<Condition, { kind: 'predicate' }>, ids: string[], probe?: Probe): Rule {
  if (c.kind === 'all') {
    if (c.tests.some(t => !ids.includes(t.param))) throw new Error('התנאי מתייחס למחוון חסר');
    return s => matches(c.tests, s);
  }
  if (c.kind === 'formula') {
    const get = stateFormula(c, ids), test = comparison(c);
    return s => test(get(s));
  }
  if (!probe) throw new Error('התנאי דורש נקודת מעקב');
  const tests = c.tests.map(t => ({ quantity: t.quantity, test: comparison(t) }));
  return s => {
    const point = probe(s);
    return tests.every(({ quantity, test }) => test(point[quantity]));
  };
}
const show = (s?: 'show' | 'hide') => s === undefined ? undefined : s === 'show';
const point = (p: number[]): XY => [p[0], p[1]];
function frame(f: RecordFigure | RecordWidget): Frame {
  return { label: f.label, x: point(f.x), y: f.y && point(f.y), aspect: f.aspect,
    xName: f.xName, yName: f.hideYName ? '' : f.yName, axes: show(f.axes), grid: show(f.grid) };
}

export function decodeGuide(record: GuideRecord, adapter: GuideAdapter = {}): Guided {
  const behaviors = typeof adapter === 'function' ? adapter(record) : adapter;
  function bind<K extends keyof Functions>(kind: K, key: string): Functions[K] {
    const map = behaviors[kind];
    if (!map || !Object.hasOwn(map, key) || typeof map[key] !== 'function') {
      throw new Error(record.unit + ': missing ' + kind + ' behavior ' + key);
    }
    return map[key];
  }
  const mark = (m: RecordFigure['draw'][number]): Mark => {
    switch (m.m) {
      case 'dot': case 'arc': case 'ring': return { ...m, at: point(m.at) };
      case 'text': return { ...m, at: point(m.at), text: m.text ?? '' };
      case 'seg': case 'arrow': return { ...m, a: point(m.a), b: point(m.b) };
      case 'poly': return { ...m, pts: m.pts.map(p => [p.x, p.y]) };
      case 'curve': {
        const { expression, variable, angles, from, to, color, dash } = m;
        const curve = compileFormula(expression, [], variable, angles);
        return { m: 'fn', f: x => curve.evaluate(x), from, to, color, dash };
      }
      case 'fn': return { ...m, f: bind('curve', m.f) };
      case 'area': return { ...m, f: bind('curve', m.f), g: m.g ? bind('curve', m.g) : undefined };
      case 'bar': return m;
    }
  };
  const figure = (f: RecordFigure): Figure => ({ ...frame(f), draw: f.draw.map(mark) });
  const fixed = (a: RecordDrag['r']) => a?.kind === 'fixed' ? a.value : a?.param;
  const position = (a: RecordDrag['x'], ids: string[]) => a?.kind === 'formula' ? stateFormula(a, ids)
    : a?.kind === 'computed' ? bind('position', a.key) : fixed(a);
  const drag = (d: RecordDrag, ids: string[]): Drag => ({
    ...d, x: position(d.x, ids), y: position(d.y, ids), r: fixed(d.r), deg: fixed(d.deg),
    around: d.around && point(d.around), set: d.set ? bind('set', d.set) : undefined,
  });
  const widget = (w: RecordWidget, live?: ReturnType<typeof makePreset>): Widget => {
    const marks = w.marks?.map(mark);
    const draw = live?.draw;
    const ids = w.params.map(p => p.id);
    const handles = w.drag?.map(d => drag(d, ids));
    return {
      ...frame(w),
      intro: w.preset?.kind === 'functionGraph' && w.preset.intro ? {
        preset: w.preset, frame: frame(w),
        params: w.params.map(({ id, label, min, max, step, init }) => ({ id, label, min, max, step, init })),
      } : undefined,
      draw: marks ? (draw ? s => [...marks, ...draw(s)] : () => marks) : draw ?? bind('draw', w.draw!),
      read: live?.read ?? (w.read ? bind('read', w.read) : undefined),
      params: w.params.map(({ show: key, format, slider, target: _, ...p }) =>
        ({ ...p, slider: show(slider), show: format
          ? (v: number) => String(format === 'degreesRounded' ? Math.round(v * 100) / 100 : v) + '^\\circ'
          : key ? bind('format', key) : undefined })),
      drag: live?.handle ? [...(handles ?? []), live.handle] : handles,
    };
  };
  const step = ({ slot: _, figure: picture, ...s }: RecordStep): Step => {
    const image = picture && figure(picture);
    switch (s.kind) {
      case 'manipulate': {
        const live = s.widget.preset && makePreset(s.widget.preset, s.widget.params);
        const ids = s.widget.params.map(p => p.id);
        const rule = (c: Condition) => c.kind === 'predicate' ? bind('predicate', c.key) : compileCondition(c, ids, live?.probe);
        return {
          ...s, figure: image, widget: widget(s.widget, live), goal: rule(s.goal),
          solution: Object.fromEntries(s.widget.params.map(p => [p.id, p.target])),
          near: s.near.map(n => ({ when: n.when ? rule(n.when) : () => true, say: n.say })),
        };
      }
      case 'input': return { ...s, figure: image,
        wrong: s.wrong.map(w => ({ say: w.say, value: w.kind === 'number' ? w.value : [w.re, w.im] })) };
      case 'match': return { ...s, figure: image, pairs: s.pairs.map(p => ({ ...p, left: p.left.kind === 'text' ? p.left.text : figure(p.left) })) };
      case 'predict': return { ...s, figure: image, revealFigure: s.revealFigure && figure(s.revealFigure) };
      case 'choice': return { ...s, figure: image, keepOrder: s.keepOrder || undefined };
      case 'find': return { ...s, figure: image, lines: s.lines.map(l => ({ ...l, wrong: l.wrong || undefined })) };
      default: return { ...s, figure: image };
    }
  };
  return { ...(record.lab && { lab: makeLab(record.lab) }), goal: record.goal, minutes: record.minutes, steps: record.steps.map(step), takeaways: record.takeaways };
}
