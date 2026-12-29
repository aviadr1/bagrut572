/** The authoring contract. Executable values can only be supplied by the unit's checked adapter.
 * Both the editor and build parse this shape. Students download just the selected unit and its behavior.
 */
import { z } from 'zod';
import { makeLab } from './lab';
import { compileCondition } from './decode';
import { makePreset } from './presets';
import { compileFormula, stateFormula } from '../../lib/plot/formula';

const text = z.string().trim().min(1); // use only for ids. Don't trim authored prose or LaTeX.
const prose = z.string().refine(t => t.trim().length > 0, 'חסר טקסט');
const id = text.regex(/^[A-Za-z][A-Za-z0-9_-]*$/);
const n = z.number();
const flag = z.boolean().optional();
const visible = z.enum(['show', 'hide']).optional();
const point = z.array(n).length(2);
const range = point.refine(([lo, hi]) => lo < hi, 'גבול תחתון חייב להיות קטן מהגבול העליון');
const color = z.enum(['a', 'b', 'c', 'd', 'e', 'fg', 'muted']).optional();
const label = z.string().optional();
const edge = { a: point, b: point, color, dash: flag, width: n.optional(), label };
const expression = { expression: prose.max(256), angles: z.enum(['degrees', 'radians']).optional() };
const formula = {
  ...expression, variable: id.optional(),
  from: n.optional(), to: n.optional(), color, dash: flag,
};
const mark = z.discriminatedUnion('m', [
  z.strictObject({ m: z.literal('dot'), at: point, color, r: n.optional(), hollow: flag, label }),
  z.strictObject({ m: z.literal('seg'), ...edge }),
  z.strictObject({ m: z.literal('arrow'), ...edge }),
  z.strictObject({ m: z.literal('poly'), pts: z.array(z.strictObject({ x: n, y: n })).min(2), color, close: flag, fill: flag, dash: flag }),
  z.strictObject({ m: z.literal('ring'), at: point, r: n, color, dash: flag, fill: flag }),
  z.strictObject({ m: z.literal('arc'), at: point, rpx: n.optional(), from: n, to: n, color, label }),
  z.strictObject({ m: z.literal('curve'), ...formula }).superRefine((m, ctx) => {
    try { compileFormula(m.expression, [], m.variable, m.angles); }
    catch (e) { ctx.addIssue({ code: 'custom', message: String(e) }); }
    if (m.from !== undefined && m.to !== undefined && m.from >= m.to)
      ctx.addIssue({ code: 'custom', message: 'תחום הפונקציה הפוך' });
  }),
  z.strictObject({ m: z.literal('fn'), f: id, from: n.optional(), to: n.optional(), color, dash: flag }),
  z.strictObject({ m: z.literal('area'), f: id, g: id.optional(), a: n, b: n, color }),
  z.strictObject({ m: z.literal('bar'), x: n, y: n, from: n.optional(), w: n.optional(), color, faint: flag, label }),
  z.strictObject({ m: z.literal('text'), at: point, text: z.string().optional(), color,
    anchor: z.enum(['start', 'middle', 'end']).optional(), size: n.optional(), dy: n.optional() }),
]);

const frame = {
  label: prose, x: range, y: range.optional(), aspect: n.positive().optional(),
  xName: label, yName: label, hideYName: flag, axes: visible, grid: visible,
};
const picture = { ...frame, draw: z.array(mark).min(1) };
const figure = z.strictObject(picture);
const fixed = z.strictObject({ kind: z.literal('fixed'), value: n });
const parameter = z.strictObject({ kind: z.literal('param'), param: id });
const position = z.discriminatedUnion('kind', [fixed, parameter, z.strictObject({ kind: z.literal('formula'), ...expression }), z.strictObject({ kind: z.literal('computed'), key: id })]);
const polar = z.discriminatedUnion('kind', [fixed, parameter]);
const drag = z.strictObject({
  name: prose, label, color, x: position.optional(), y: position.optional(),
  r: polar.optional(), deg: polar.optional(), around: point.optional(), set: id.optional(),
}).refine(d => d.r !== undefined
  ? d.deg !== undefined && d.x === undefined && d.y === undefined
  : d.x !== undefined && d.y !== undefined && d.deg === undefined && d.around === undefined,
  'יש להגדיר זוג קואורדינטות או רדיוס וזווית');
const params = z.array(z.strictObject({
  id, label: prose, min: n, max: n, step: n.positive(), init: n, target: n, slider: visible, show: id.optional(), format: z.enum(['degrees', 'degreesRounded']).optional(),
})).min(1);
const preset = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('functionGraph'), ...formula, probe: id.optional(), tangent: flag,
    derivative: flag, projection: flag, handle: prose.optional(), lines: z.array(prose).min(1).optional(),
    intro: prose.optional(),
  }),
  z.strictObject({
    kind: z.literal('exponentialFit'), until: n.positive(), samples: z.array(point).min(1),
    intercept: z.enum(['behindSamples', 'inFront']), readout: z.enum(['equation', 'atSamples']),
  }),
  z.strictObject({
    kind: z.literal('complexPoint'), symbol: text.regex(/^[A-Za-z]$/),
    difference: z.strictObject({ w: point, z: point }).optional(),
  }),
  z.strictObject({
    kind: z.literal('geometricBars'), count: z.int().min(1).max(100), clip: n.positive(),
    ratio: z.strictObject({ param: id, subtract: n.optional(), divideBy: n.positive().optional() }),
  }),
]);
export type InteractionPreset = z.infer<typeof preset>;
const widget = z.strictObject({
  ...frame, params, drag: z.array(drag).optional(), read: id.optional(),
  draw: id.optional(), marks: picture.draw.optional(), preset: preset.optional(),
}).refine(w => w.preset ? !w.draw : Boolean(w.draw) !== Boolean(w.marks), 'יש לבחור ציור אחד, תבנית או פעולת ציור');
const op = z.enum(['eq', 'ne', 'lt', 'lte', 'gt', 'gte']);
const condition = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('all'), tests: z.array(z.strictObject({
    param: id, op, value: n,
  })).min(1) }),
  z.strictObject({ kind: z.literal('formula'), ...expression, op, value: n, tol: n.positive().optional() }),
  z.strictObject({ kind: z.literal('probe'), tests: z.array(z.strictObject({
    quantity: z.enum(['value', 'slope']), op, value: n, tol: n.positive().optional(),
  })).min(1) }),
  z.strictObject({ kind: z.literal('predicate'), key: id }),
]);

const choice = { text: prose, say: prose };
const options = z.array(z.strictObject({ ...choice, ok: flag })).min(2)
  .refine(a => new Set(a.map(o => o.text)).size === a.length, 'התשובות צריכות להיות שונות')
  .refine(a => a.filter(o => o.ok).length === 1, 'צריך לסמן תשובה נכונה אחת');
const sub = z.strictObject({ ask: prose, options });
const help = z.strictObject({ nudge: prose, sub: sub.optional(), explain: prose });
const base = { slot: z.int().positive(), title: prose, text: prose, figure: figure.optional() };
const graded = { ...base, help, done: prose };
const answer = { display: prose, tol: n.nonnegative().optional() };
const real = { kind: z.literal('number'), value: n };
const complex = { kind: z.literal('complex'), re: n, im: n };
const step = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('explain'), ...base, next: prose.optional() }),
  z.strictObject({ kind: z.literal('predict'), ...base, options: z.array(z.strictObject(choice)).min(2), reveal: prose, revealFigure: figure.optional() }),
  z.strictObject({ kind: z.literal('choice'), ...graded, options, keepOrder: flag }),
  z.strictObject({
    kind: z.literal('input'), ...graded, help: help.extend({ sub }), before: z.string().optional(),
    answer: z.discriminatedUnion('kind', [z.strictObject({ ...real, ...answer }), z.strictObject({ ...complex, ...answer })]),
    wrong: z.array(z.discriminatedUnion('kind', [z.strictObject({ ...real, say: prose }), z.strictObject({ ...complex, say: prose })])).min(1),
  }),
  z.strictObject({ kind: z.literal('blanks'), ...graded, lines: z.array(prose).min(1), blanks: z.array(z.strictObject({
    answer: prose, others: z.array(z.strictObject({ tex: prose, say: prose })).min(1),
  })).min(1) }),
  z.strictObject({ kind: z.literal('order'), ...graded, lines: z.array(z.strictObject({ text: prose, why: prose })).min(3) }),
  z.strictObject({ kind: z.literal('find'), ...graded, lines: z.array(z.strictObject({ ...choice, wrong: flag }))
    .refine(a => a.filter(l => l.wrong).length === 1, 'צריך לסמן שורה שגויה אחת') }),
  z.strictObject({ kind: z.literal('match'), ...graded, pairs: z.array(z.strictObject({
    left: z.discriminatedUnion('kind', [z.strictObject({ kind: z.literal('text'), text: prose }), z.strictObject({ kind: z.literal('figure'), ...picture })]),
    right: prose, hint: prose,
  })).min(3) }),
  z.strictObject({ kind: z.literal('manipulate'), ...graded, help: help.extend({ sub }), widget, goal: condition,
    preview: z.enum(['auto', 'featured', 'guidedOnly']).optional(), previewText: prose.optional(),
    near: z.array(z.strictObject({ when: condition.optional(), say: prose })).min(1) }),
  z.strictObject({ kind: z.literal('recap'), ...base, points: z.array(prose).min(2), model: prose }),
]);

// An independent visual problem has no saved step number and never renumbers the guide.
const coord = prose.max(256);
const location = z.strictObject({ x: coord, y: coord });
const lab = z.strictObject({
  title: prose, text: prose, hint: prose, done: prose,
  x: range, y: range, axes: visible, aspect: n.positive().optional(),
  controls: z.array(z.strictObject({ id, label: prose, min: n, max: n, step: n.positive(), init: n, target: n })).min(1),
  layers: z.array(z.discriminatedUnion('m', [
    z.strictObject({ m: z.literal('curve'), expression: coord, color, dash: flag }),
    z.strictObject({ m: z.literal('dot'), ...location.shape, label, color, handle: prose.optional() }),
    z.strictObject({ m: z.literal('bar'), x: n, expression: coord, label, color }),
    z.strictObject({ m: z.literal('poly'), pts: z.array(location).min(2), close: flag, fill: flag, color, dash: flag }),
  ])).min(1),
  readings: z.array(z.strictObject({ label: prose, expression: coord })).min(1),
  residual: coord,
}).superRefine((spec, ctx) => {
  try {
    const live = makeLab(spec);
    const problem = (message: string) => ctx.addIssue({ code: 'custom', message });
    if (new Set(spec.controls.map(p => p.id)).size !== spec.controls.length) problem('מזהי המחוונים חייבים להיות שונים');
    for (const p of spec.controls) {
      const valid = (v: number) => v >= p.min && v <= p.max && Math.abs((v - p.min) / p.step - Math.round((v - p.min) / p.step)) < 1e-6;
      if (p.max <= p.min || !valid(p.init) || !valid(p.target)) problem('ערך התחלתי או פתרון מחוץ לסולם המחוון ' + p.id);
    }
    const state = (k: 'init' | 'target') => Object.fromEntries(spec.controls.map(p => [p.id, p[k]]));
    if (live.goal(state('init')) || !live.goal(state('target'))) problem('הפעילות צריכה להתחיל ללא פתרון ולהגיע אליו בערכי היעד');
  } catch (e) { ctx.addIssue({ code: 'custom', message: String(e) }); }
});
export type Lab = z.infer<typeof lab>;

export const guideSchema = z.strictObject({
  lab: lab.optional(),
  version: z.literal(1), unit: text.regex(/^[a-z0-9-]+\/\d\d-[a-z0-9-]+\/\d\d-[a-z0-9-]+$/),
  goal: prose, minutes: z.int().min(3).max(9), steps: z.array(step).min(6).max(12), takeaways: z.array(prose).min(1).max(3),
}).superRefine((guide, ctx) => {
  const problem = (index: number, message: string) => ctx.addIssue({ code: 'custom', path: ['steps', index], message });
  if (guide.steps.at(-1)?.kind !== 'recap') problem(guide.steps.length - 1, 'הצעד האחרון צריך להיות סיכום');
  if (guide.steps.filter(s => s.kind === 'explain').length > 2) problem(0, 'אפשר לכלול עד שני צעדי הסבר');
  if (new Set(guide.steps.map(s => s.kind)).size < 4) problem(0, 'צריך לכלול לפחות ארבעה סוגי צעדים');
  let hasFeatured = false;
  guide.steps.forEach((s, i) => {
    if (s.slot !== i + 1) problem(i, 'מספר הצעד שמור להתקדמות של תלמידים');
    if (s.kind === 'blanks') {
      const used = new Set([...s.lines.join('\n').matchAll(/\[\[(\d+)\]\]/g)].map(m => Number(m[1])));
      if (used.size !== s.blanks.length || s.blanks.some((_, n) => !used.has(n + 1))) problem(i, 'מספרי ההשלמות צריכים להתאים לתשובות');
    }
    if (s.kind === 'input' && s.wrong.some(w => w.kind !== s.answer.kind)) problem(i, 'סוג התשובה השגויה צריך להתאים לתשובה הנכונה');
    if (s.kind !== 'manipulate') return;
    if (s.preview === 'featured') {
      if (hasFeatured) problem(i, 'אפשר לבחור רק פעילות אחת להצגה ראשונה');
      hasFeatured = true;
    }
    const ids = new Set(s.widget.params.map(p => p.id));
    if (ids.size !== s.widget.params.length) problem(i, 'לכל מחוון צריך להיות מזהה שונה');
    for (const p of s.widget.params) {
      if (p.format && p.show) problem(i, 'יש לבחור עיצוב אחד למחוון');
      const valid = (v: number) => v >= p.min && v <= p.max && Math.abs((v - p.min) / p.step - Math.round((v - p.min) / p.step)) < 1e-6;
      if (p.max <= p.min || !valid(p.init) || !valid(p.target)) problem(i, 'ערך התחלתי או פתרון מחוץ לסולם המחוון ' + p.id);
      if (p.slider === 'hide' && !s.widget.drag?.some(d =>
        [d.x, d.y, d.r, d.deg].some(axis => axis?.kind === 'param' && axis.param === p.id))) {
        problem(i, 'למחוון מוסתר צריך להיות אמצעי גרירה ' + p.id);
      }
    }
    try {
      const { preset, params, marks, read } = s.widget;
      if (preset?.kind === 'functionGraph' && preset.intro) {
        if (!preset.probe) problem(i, 'גרף בפתיחה דורש נקודת מעקב');
      }
      const live = preset && makePreset(preset, params);
      if (live?.handle && s.widget.drag?.some(d => d.name === live.handle!.name)) problem(i, 'שם נקודת המעקב כבר בשימוש');
      if (live?.read && read) problem(i, 'לתבנית יש כבר חישוב חי');
      if (live && !live.draw && !marks) problem(i, 'לתבנית חסר ציור');
      for (const rule of [s.goal, ...s.near.map(r => r.when)]) {
        if (!rule || rule.kind === 'predicate') continue;
        const test = compileCondition(rule, [...ids], live?.probe);
        if (rule === s.goal) {
          const state = (key: 'init' | 'target') => Object.fromEntries(params.map(p => [p.id, p[key]]));
          if (test(state('init'))) problem(i, 'המטרה כבר הושגה במצב ההתחלתי');
          if (!test(state('target'))) problem(i, 'הפתרון לא משיג את המטרה');
        }
      }
      for (const d of s.widget.drag ?? []) {
        for (const axis of [d.x, d.y]) if (axis?.kind === 'formula') stateFormula(axis, [...ids]);
      }
    } catch (e) { problem(i, String(e)); }
    if (s.near.slice(0, -1).some(r => !r.when)) problem(i, 'משוב ללא תנאי חייב להופיע אחרון');
    for (const d of s.widget.drag ?? []) {
      if ([d.x, d.y, d.r, d.deg].some(a => a?.kind === 'param' && !ids.has(a.param))) problem(i, 'גרירה מתייחסת למחוון חסר');
    }
  });
});
export type GuideRecord = z.infer<typeof guideSchema>;
