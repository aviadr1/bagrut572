import type { Collection, Field, VariableFieldType } from '@sveltia/cms';
import { ALL_TOPICS } from '../data/curriculum.ts';
import { decimalPattern, exerciseSchema } from '../data/exercises/schema.ts';

const optional = { required: false, on_demand: true };
const text = (name: string, label: string, required = false): Field => ({ name, label, widget: 'string', ...(!required && optional) });
const prose = (name: string, label: string): Field => ({ name, label, widget: 'text' });
const decimal = (name: string, label: string): Field => ({
  name, label, widget: 'string', pattern: [decimalPattern.source, 'כתבו מספר עשרוני עם נקודה, למשל 0.75 או ‎-2'],
});
const num = (name: string, label: string, required = false): Field => ({
  name, label, widget: 'number', value_type: 'float', step: -1, ...(!required && optional),
});
const flag = (name: string, label: string): Field => ({ name, label, widget: 'boolean', ...optional });
const lines = (name: string, label: string, min = 1): Field => ({
  name, label, widget: 'list', min, field: prose('line', 'תוכן'), ...(min === 0 && optional),
});
const color = (): Field => ({ name: 'color', label: 'צבע', widget: 'number', min: 1, max: 5, ...optional });
const style = (): Field[] => [color(), flag('dash', 'קו מקווקו')];
const xy = (): Field[] => [decimal('x', 'x'), decimal('y', 'y')];
const coord = (name: string, label: string, required = true): Field => ({ name, label, widget: 'object', fields: xy(), ...(!required && optional) });
const range = (name: string): Field => ({
  name, label: 'גבולות ציר ' + name, widget: 'list', min: 2, max: 2, allow_reorder: false,
  field: num('limit', 'ערך', true), hint: 'תחילה הערך הקטן, אחריו הגדול',
});
const list = (name: string, label: string, fields: Field[], min = 0): Field => ({
  name, label, widget: 'list', fields, collapsed: true, min, ...(min === 0 && optional),
});
const vertex = (name: string, label: string): Field => text(name, label, true);
const caption = (): Field => text('label', 'תווית');
const edge = (): Field[] => [caption(), ...style(), flag('arrow', 'חץ')];
function figureTypes(): VariableFieldType[] {
  return [
    { name: 'plot', label: 'שרטוט במישור', fields: [
      prose('alt', 'תיאור נגיש'), range('x'), range('y'), flag('square', 'קנה מידה אחיד'),
      flag('axes', 'הצגת צירים'), flag('numbers', 'הצגת מספרים'), text('xName', 'שם ציר x'), text('yName', 'שם ציר y'),
      flag('hideXName', 'הסתרת שם ציר x'), flag('hideYName', 'הסתרת שם ציר y'),
      list('curves', 'עקומות', [
        text('f', 'ביטוי עבור y(x) או x(t)', true), text('paramY', 'בעקומה פרמטרית בלבד, y(t)'),
        num('from', 'התחלה'), num('to', 'סוף'), caption(), coord('labelAt', 'מיקום התווית', false), ...style(),
      ]),
      list('asymptotes', 'אסימפטוטות', [num('x', 'אנכית, x'), num('y', 'אופקית, y')]),
      list('areas', 'שטחים', [text('f', 'פונקציה עליונה', true), text('g', 'פונקציה תחתונה'), num('a', 'התחלה', true), num('b', 'סוף', true), color()]),
      list('polygons', 'מצולעים', [list('of', 'קודקודים', xy(), 3), color()]),
      list('circles', 'מעגלים', [coord('at', 'מרכז'), num('r', 'רדיוס', true), ...style()]),
      list('segments', 'קטעים', [coord('from', 'מנקודה'), coord('to', 'לנקודה'), ...edge()]),
      list('points', 'נקודות', [
        coord('at', 'מיקום'), caption(), flag('hollow', 'נקודה ריקה'), color(),
        { name: 'pos', label: 'מיקום התווית', widget: 'select', options: ['ne', 'nw', 'se', 'sw'], ...optional },
      ]),
    ] },
    { name: 'solid', label: 'גוף במרחב', fields: [
      prose('alt', 'תיאור נגיש'), num('az', 'אזימוט'), num('el', 'זווית הגבהה'),
      list('points', 'קודקודים', [vertex('name', 'שם'), num('x', 'x', true), num('y', 'y', true), num('z', 'z', true)], 1),
      list('faces', 'פאות', [lines('of', 'שמות הקודקודים', 3)]),
      list('shade', 'הצללה', [lines('of', 'שמות הקודקודים'), color()]),
      list('segments', 'קטעים', [vertex('from', 'מקודקוד'), vertex('to', 'לקודקוד'), ...edge()]),
      lines('dots', 'נקודות להדגשה', 0),
      list('angles', 'זוויות', [vertex('at', 'קודקוד'), vertex('from', 'מנקודה'), vertex('to', 'לנקודה'), caption(), flag('right', 'ישרה'), color()]),
    ] },
  ];
}
export const figureField = (name: string, label: string): Field => ({
  name, label, widget: 'object', typeKey: 'kind', types: figureTypes(), collapsed: true, ...optional,
});

export function partFields(): Field[] {
  const display = () => prose('display', 'תשובה להצגה');
  const tol = () => num('tol', 'סטייה מותרת');
  return [
    text('label', 'סימון הסעיף'), prose('prompt', 'שאלה'), figureField('figure', 'שרטוט בשאלה'),
    { name: 'answer', label: 'תשובה', widget: 'object', typeKey: 'kind', types: [
      { name: 'number', label: 'מספר', fields: [decimal('value', 'ערך מדויק לבדיקה'), display(), tol()] },
      { name: 'complex', label: 'מספר מרוכב', fields: [decimal('re', 'חלק ממשי'), decimal('im', 'חלק מדומה'), display(), tol()] },
      { name: 'open', label: 'תשובה פתוחה', fields: [display()] },
      { name: 'choice', label: 'בחירה', fields: [
        { name: 'options', label: 'אפשרויות', widget: 'list', min: 2, field: prose('option', 'אפשרות'), allow_reorder: false },
        { name: 'correct', label: 'מספר התשובה הנכונה, החל מ 0', widget: 'number', min: 0 },
      ] },
    ] },
    { name: 'optionFigures', label: 'שרטוטים לפי סדר האפשרויות', widget: 'list', typeKey: 'kind', types: figureTypes(), collapsed: true, ...optional },
    lines('hints', 'רמזים', 0), lines('solution', 'שלבי הפתרון'), figureField('solutionFigure', 'שרטוט שנחשף רק בסוף הפתרון'),
  ];
}

const prefix = 'exercises-';
export function exerciseCollections(titles: Record<string, string>): Collection[] {
  return ALL_TOPICS.map(t => ({
    name: prefix + t.id, label: 'תרגילים: ' + t.title, label_singular: 'תרגיל', icon: 'calculate',
    file: 'src/data/exercises/banks/' + t.id + '.json', identifier_field: 'id', delete: false, duplicate: false,
    summary: '{{title}} ({{id}})', view_groups: [{ label: 'יחידה', field: 'unit' }],
    fields: [
      { name: 'id', label: 'מזהה קבוע', widget: 'uuid', prefix: t.id + '-' },
      { name: 'unit', label: 'יחידה', widget: 'select', options: Object.entries(titles)
        .filter(([id]) => id.startsWith(t.id + '/') && id.split('/').length === 3)
        .map(([value, label]) => ({ value, label: label + ' (' + value + ')' })) },
      text('title', 'כותרת', true),
      { name: 'level', label: 'רמת קושי', widget: 'number', min: 1, max: 4, value_type: 'int' },
      { name: 'use', label: 'שימוש', widget: 'select', required: false, hint: 'השאירו ריק לתרגול רגיל',
        options: [{ value: 'practice', label: 'תרגול' }, { value: 'quiz', label: 'מבחן קצר' }] },
      text('from', 'מזהה תרגיל המקור עבור תרגיל מקוצר'), { name: 'stem', label: 'פתיחה משותפת', widget: 'text', ...optional },
      figureField('figure', 'שרטוט לכל התרגיל'),
      { name: 'parts', label: 'סעיפים', widget: 'list', min: 1, allow_reorder: false, allow_duplicate: false,
        allow_remove: false, summary: '{{prompt}}', fields: [
          { name: 'slot', label: 'מספר הסעיף בהתקדמות, החל מ 0', widget: 'number', min: 0, default: 0,
            hint: 'השאירו מספרים קיימים ללא שינוי. בסעיף חדש כתבו את המספר הבא.' },
          ...partFields(),
        ] },
    ],
  }));
}

export function exerciseErrors(collectionName: string, data: unknown): string[] {
  if (!collectionName.startsWith(prefix)) return [];
  const result = exerciseSchema.safeParse(data);
  if (!result.success) return result.error.issues.map(i => i.path.join('.') + ': ' + i.message);
  return result.data.topic === collectionName.slice(prefix.length) ? [] : ['התרגיל משויך לנושא אחר'];
}
