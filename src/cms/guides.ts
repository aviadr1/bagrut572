import type { Collection, Field, VariableFieldType } from '@sveltia/cms';
import { z } from 'zod';
import { guideSchema } from '../data/interactive/schema';

const labels: Record<string, string> = {
  lab: 'פעילות פתיחה עצמאית', controls: 'מחוונים', layers: 'שכבות בציור', readings: 'ערכים חיים',
  residual: 'ביטוי השווה לאפס בכל פתרון נכון',
  version: 'גרסה', unit: 'יחידה', minutes: 'משך בדקות', goal: 'מטרה', steps: 'שלבי השיעור', takeaways: 'מה לוקחים מהשיעור',
  slot: 'מיקום שמור להתקדמות', title: 'כותרת', text: 'טקסט', figure: 'שרטוט', next: 'כפתור המשך', reveal: 'ההסבר שנחשף',
  revealFigure: 'שרטוט אחרי הניחוש', options: 'אפשרויות', ok: 'תשובה נכונה', say: 'משוב', keepOrder: 'לשמור על הסדר',
  before: 'לפני השדה', answer: 'תשובה', display: 'תשובה להצגה', tol: 'סטייה מותרת', value: 'ערך', re: 'חלק ממשי', im: 'חלק מדומה',
  wrong: 'טעות', lines: 'שורות', why: 'נימוק', blanks: 'מקומות להשלמה', others: 'תשובות שגויות', tex: 'נוסחה',
  pairs: 'זוגות', left: 'צד שמאל', right: 'צד ימין', hint: 'רמז', points: 'נקודות עיקריות', model: 'דרך החשיבה',
  help: 'עזרה', nudge: 'רמז ראשון', sub: 'שאלת עזר', ask: 'שאלה', explain: 'הסבר', done: 'משוב להצלחה',
  widget: 'המחשה אינטראקטיבית', near: 'משוב לפי מצב', when: 'מתי להציג', tests: 'תנאים מצטברים', param: 'מזהה מחוון', op: 'השוואה',
  params: 'מחוונים', id: 'מזהה', min: 'מינימום', max: 'מקסימום', step: 'גודל הצעד', init: 'ערך התחלתי', target: 'ערך לפתרון',
  slider: 'הצגת המחוון', show: 'עיצוב הערך', drag: 'נקודות גרירה', name: 'שם', deg: 'זווית במעלות', around: 'מרכז',
  draw: 'ציור', marks: 'ציור קבוע', read: 'חישוב חי', key: 'מפתח חישוב', set: 'חישוב הגרירה', f: 'פונקציה', g: 'פונקציה שנייה',
  label: 'תיאור', aspect: 'יחס ממדים', xName: 'שם ציר x', yName: 'שם ציר y', hideYName: 'הסתרת שם ציר y',
  axes: 'צירים', grid: 'רשת', at: 'מיקום', color: 'צבע', r: 'רדיוס', hollow: 'נקודה ריקה', dash: 'קו מקווקו',
  width: 'עובי', pts: 'קודקודים', close: 'צורה סגורה', fill: 'מילוי', rpx: 'רדיוס בפיקסלים', from: 'התחלה', to: 'סוף',
  w: 'רוחב', faint: 'גוון בהיר', anchor: 'עיגון', size: 'גודל', dy: 'הזזה אנכית', item: 'ערך',
  predict: 'ניחוש', choice: 'בחירה', input: 'הקלדה', order: 'סידור', find: 'איתור טעות', match: 'התאמה',
  manipulate: 'חקירה', recap: 'סיכום', number: 'מספר', complex: 'מספר מרוכב', all: 'כל התנאים', predicate: 'בדיקה מתוכנתת',
  fixed: 'ערך קבוע', computed: 'חישוב', dot: 'נקודה', seg: 'קטע', arrow: 'חץ', poly: 'מצולע', ring: 'מעגל', arc: 'קשת',
  formula: 'ביטוי לפי מחוונים', preset: 'תבנית אינטראקטיבית', functionGraph: 'גרף פונקציה', expression: 'ביטוי מתמטי', variable: 'משתנה חופשי',
  tangent: 'משיק', derivative: 'גרף הנגזרת', projection: 'אנך לציר', angles: 'יחידות זווית', probe: 'נקודת מעקב',
  intro: 'הנחיה לגרף עם עריכת פונקציה בהתנסות חופשית',
  preview: 'הצגה בהתנסות חופשית', previewText: 'הנחיה עצמאית להתנסות חופשית במקום נוסח הצעד',
  handle: 'שם נקודה לגרירה על הגרף', quantity: 'גודל להשוואה', format: 'תצוגת מחוון', exponentialFit: 'התאמת מודל מעריכי', samples: 'מדידות',
  intercept: 'סדר הצגת נקודת ההתחלה', until: 'קצה הגרף', readout: 'תצוגת התוצאה', complexPoint: 'נקודה במישור גאוס',
  symbol: 'סימון', difference: 'הפרש וקטורים', geometricBars: 'סדרה הנדסית בעמודות', count: 'מספר איברים',
  ratio: 'מנה', subtract: 'להחסיר', divideBy: 'לחלק במספר', clip: 'גבול גובה', curve: 'גרף לפי נוסחה',
  fn: 'עקומה', area: 'שטח', bar: 'עמודה',
};

// This subset covers the strict objects, discriminated unions, lists and primitives used by guideSchema.
// Derive the entire form, including diagram and answer variants, from the same contract used at publish time.
interface Node {
  type?: string; const?: string | number; enum?: string[]; pattern?: string;
  minimum?: number; maximum?: number; minItems?: number; maxItems?: number;
  properties?: Record<string, Node>; required?: string[]; items?: Node; oneOf?: Node[];
}
function fields(node: Node, skip?: string): Field[] {
  return Object.entries(node.properties!).filter(([name]) => name !== skip)
    .map(([name, n]) => field(name, n, node.required?.includes(name) ?? false));
}
function variants(nodes: Node[]) {
  const typeKey = nodes[0].properties!.m ? 'm' : 'kind';
  const types: VariableFieldType[] = nodes.map(n => {
    const name = String(n.properties![typeKey].const);
    return { name, label: labels[name] ?? name, fields: fields(n, typeKey) };
  });
  return { typeKey, types };
}
const fixedList = { allow_add: false, allow_reorder: false, allow_duplicate: false, allow_remove: false };
const callbacks = new Set(['key', 'set', 'show', 'draw', 'read', 'f', 'g']);
function field(name: string, n: Node, required: boolean): Field {
  const common = { name, label: labels[name] ?? name, required, ...(!required && { on_demand: true }) };
  if (name === 'version') return { name, widget: 'hidden', default: n.const };
  if (n.enum) {
    const choices: Record<string, string> = {
      degrees: 'מעלות', radians: 'רדיאנים', degreesRounded: 'מעלות בעיגול למאיות',
      inFront: 'לפני המדידות', behindSamples: 'מאחורי המדידות', equation: 'משוואה', atSamples: 'ערכים בזמני המדידות',
      value: 'ערך הפונקציה', slope: 'שיפוע המשיק',
      auto: 'בחירה אוטומטית', featured: 'ראשונה בתצוגה', guidedOnly: 'רק בתוך השיעור',
    };
    return { ...common, widget: 'select', options: n.enum.map(value => ({ value, label: choices[value] ?? value })) };
  }
  if (n.oneOf) return { ...common, widget: 'object', ...variants(n.oneOf) };
  switch (n.type) {
    case 'object': return { ...common, widget: 'object', fields: fields(n), collapsed: true };
    case 'array': {
      const list = { ...common, widget: 'list' as const, min: n.minItems, max: n.maxItems, collapsed: true };
      const item = n.items!;
      if (item.oneOf) return { ...list, ...variants(item.oneOf), ...(name === 'steps' && { ...fixedList, summary: '{{title}}' }) };
      if (item.type === 'object') return { ...list, fields: fields(item), ...(name === 'params' && fixedList) };
      return { ...list, field: field('item', item, true), ...(n.minItems === 2 && n.maxItems === 2 && { allow_reorder: false }) };
    }
    case 'integer': return { ...common, widget: 'number', value_type: 'int', min: n.minimum, max: n.maximum, readonly: name === 'slot' };
    case 'number': return { ...common, widget: 'number', value_type: 'float', step: -1, min: n.minimum };
    case 'boolean': return { ...common, widget: 'boolean' };
    case 'string':
      if (name === 'expression') return { ...common, widget: 'string', hint: 'למשל a*x^2+b או sin(x). אפשר להשתמש במזהי המחוונים. ברירת המחדל היא מעלות.' };
      if (callbacks.has(name)) return { ...common, widget: 'string', readonly: true, hint: 'מזהה פעולה בקוד היחידה' };
      if (n.pattern) return { ...common, widget: 'string', readonly: name === 'unit' || name === 'id' };
      return { ...common, widget: 'text' };
    default: throw new Error('Unsupported guided lesson field ' + name);
  }
}

export function guideCollections(_titles: Record<string, string>): Collection[] {
  return [{
    name: 'guides', label: 'שיעורים מודרכים', label_singular: 'שיעור מודרך', icon: 'touch_app',
    folder: 'src/data/guides', extension: 'json', format: 'json', nested: { depth: 3, subfolders: false },
    identifier_field: 'unit', summary: '{{goal}} ({{unit}})', create: false, delete: false, duplicate: false,
    fields: fields(z.toJSONSchema(guideSchema) as Node),
  }];
}

export function guideErrors(collectionName: string, data: unknown): string[] {
  if (collectionName !== 'guides') return [];
  const result = guideSchema.safeParse(data);
  return result.success ? [] : result.error.issues.map(i => i.path.join('.') + ': ' + i.message);
}
