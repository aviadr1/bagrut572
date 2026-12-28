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
  const rule = (c: Condition): Rule => c.kind === 'predicate' ? bind('predicate', c.key)
    : s => matches(c.tests, s);
  const mark = (m: RecordFigure['draw'][number]): Mark => {
    switch (m.m) {
      case 'dot': case 'arc': case 'ring': return { ...m, at: point(m.at) };
      case 'text': return { ...m, at: point(m.at), text: m.text ?? '' };
      case 'seg': case 'arrow': return { ...m, a: point(m.a), b: point(m.b) };
      case 'poly': return { ...m, pts: m.pts.map(p => [p.x, p.y]) };
      case 'fn': return { ...m, f: bind('curve', m.f) };
      case 'area': return { ...m, f: bind('curve', m.f), g: m.g ? bind('curve', m.g) : undefined };
      case 'bar': return m;
    }
  };
  const figure = (f: RecordFigure): Figure => ({ ...frame(f), draw: f.draw.map(mark) });
  const fixed = (a: RecordDrag['r']) => a?.kind === 'fixed' ? a.value : a?.param;
  const position = (a: RecordDrag['x']) => a?.kind === 'computed' ? bind('position', a.key) : fixed(a);
  const drag = (d: RecordDrag): Drag => ({
    ...d, x: position(d.x), y: position(d.y), r: fixed(d.r), deg: fixed(d.deg),
    around: d.around && point(d.around), set: d.set ? bind('set', d.set) : undefined,
  });
  const widget = (w: RecordWidget): Widget => {
    const marks = w.marks?.map(mark);
    return {
      ...frame(w), draw: marks ? () => marks : bind('draw', w.draw!), read: w.read ? bind('read', w.read) : undefined,
      params: w.params.map(({ show: format, slider, target: _, ...p }) =>
        ({ ...p, slider: show(slider), show: format ? bind('format', format) : undefined })),
      drag: w.drag?.map(drag),
    };
  };
  const step = ({ slot: _, figure: picture, ...s }: RecordStep): Step => {
    const image = picture && figure(picture);
    switch (s.kind) {
      case 'manipulate': return {
        ...s, figure: image, widget: widget(s.widget), goal: rule(s.goal),
        solution: Object.fromEntries(s.widget.params.map(p => [p.id, p.target])),
        near: s.near.map(n => ({ when: n.when ? rule(n.when) : () => true, say: n.say })),
      };
      case 'input': return { ...s, figure: image,
        wrong: s.wrong.map(w => ({ say: w.say, value: w.kind === 'number' ? w.value : [w.re, w.im] })) };
      case 'match': return { ...s, figure: image, pairs: s.pairs.map(p => ({ ...p, left: p.left.kind === 'text' ? p.left.text : figure(p.left) })) };
      case 'predict': return { ...s, figure: image, revealFigure: s.revealFigure && figure(s.revealFigure) };
      case 'choice': return { ...s, figure: image, keepOrder: s.keepOrder || undefined };
      case 'find': return { ...s, figure: image, lines: s.lines.map(l => ({ ...l, wrong: l.wrong || undefined })) };
      default: return { ...s, figure: image };
    }
  };
  return { goal: record.goal, minutes: record.minutes, steps: record.steps.map(step), takeaways: record.takeaways };
}
