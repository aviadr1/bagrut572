import type { Collection, Field } from '@sveltia/cms';
import type { z } from 'zod';
import { ALL_TOPICS } from '../data/curriculum.ts';
import { solutionSchema } from '../data/bagrut-solutions/types.ts';
import { classTestSchema, mockExamSchema } from '../data/exam-catalog/authored.ts';
import {
  assetSchema, examFactsSchema, fallbackSchema, guidanceSchema, lessonLinks, mockSchema,
  otherPaperSchema, pattern, settingsSchema, sittingSchema,
} from '../data/exam-catalog/schemas.ts';
import { decimalPattern } from '../data/exercises/schema.ts';
import { figureField, partFields } from './exercises.ts';

const optional = { required: false, on_demand: true };
const fixed = { allow_duplicate: false, allow_reorder: false, allow_remove: false };
const str = (name: string, label: string, required = true): Field => ({ name, label, widget: 'string', ...(!required && optional) });
const prose = (name: string, label: string, required = true): Field => ({ name, label, widget: 'text', ...(!required && optional) });
const url = (name: string, label: string, required = true): Field => ({
  name, label, widget: 'string', pattern: ['^https?://', 'כתובת מלאה עם http או https'], ...(!required && optional),
});
const flag = (name: string, label: string, required = false): Field => ({ name, label, widget: 'boolean', ...(!required && optional) });
const int = (name: string, label: string, required = true, min = 1, max?: number): Field => ({
  name, label, widget: 'number', value_type: 'int', min, max, ...(!required && optional),
});
const num = (name: string, label: string, required = true): Field => ({
  name, label, widget: 'number', value_type: 'float', step: -1, ...(!required && optional),
});
const object = (name: string, label: string, fields: Field[], required = true): Field => ({
  name, label, widget: 'object', fields, collapsed: true, ...(!required && optional),
});
const list = (name: string, label: string, fields: Field[], min = 1): Field => ({
  name, label, widget: 'list', fields, collapsed: true, min, ...(!min && optional),
});
const lines = (name: string, label: string, required = true): Field => ({
  name, label, widget: 'list', field: prose('line', 'תוכן'), min: required ? 1 : 0, ...(!required && optional),
});
const id = (label = 'מזהה קבוע'): Field => str('id', label);
const title = () => str('title', 'כותרת');
const topic = (): Field => ({ name: 'topic', label: 'נושא', widget: 'select', options: ALL_TOPICS.map(t => ({ value: t.id, label: t.title })) });
const relation = (name: string, label: string, collection: string, multiple = false, required = true): Field => ({
  name, label, widget: 'relation', collection, multiple, value_field: 'id',
  ...(collection === 'resources' && { filters: [
    { field: 'kind', values: [name === 'resourceId' ? 'matkonet' : name === 'paperId' ? 'exam' : 'solution'] },
  ] }),
  search_fields: ['title', 'id'], display_fields: ['title', 'id'], ...(!required && optional),
});
const file = (name: string, label: string, fields: Field[]) => ({
  name: 'exam-' + name, label, file: 'src/data/exam-catalog/' + name + '.json', fields,
});
const records = (name: string, label: string, fields: Field[], summary = '{{id}}', identifier = 'id'): Collection => ({
  ...file(name, label, fields), identifier_field: identifier, summary, delete: false, duplicate: false,
});

const schemas: Record<string, z.ZodType> = {
  'exam-sittings': sittingSchema, 'exam-other-papers': otherPaperSchema, 'exam-solutions': solutionSchema,
  'exam-mock-exams': mockExamSchema, 'exam-class-tests': classTestSchema, 'exam-g9-tests': classTestSchema, 'exam-linked-mocks': mockSchema,
  'exam-lesson-assets': assetSchema, 'exam-lesson-links': lessonLinks, 'exam-patterns': pattern,
  'exam-guidance': guidanceSchema, 'exam-facts': examFactsSchema, 'exam-fallback': fallbackSchema,
  'exam-class-settings': settingsSchema,
};

export function examErrors(collectionName: string, data: unknown, fileName?: string): string[] {
  if (!collectionName.startsWith('exam-')) return [];
  const key = collectionName === 'exam-settings' ? fileName : collectionName;
  const schema = key && schemas[key];
  if (!schema) return ['לא נמצא טופס לנתוני הבחינה'];
  const result = schema.safeParse(data);
  return result.success ? [] : result.error.issues.map(i => i.path.join('.') + ': ' + i.message);
}

/** The step-by-step solution renderer supports arcs, vectors and labeled coordinates. */
function diagram(): Field {
  const xy = () => [num('x', 'x'), num('y', 'y')];
  const range = (axis: string) => object(axis, 'תחום ציר ' + axis, [num('x', 'מינימום'), num('y', 'מקסימום')]);
  const base = () => [num('cx', 'מרכז x'), num('cy', 'מרכז y'), num('r', 'רדיוס')];
  const color = () => int('color', 'צבע', false, 1, 5);
  const line = () => [color(), flag('dash', 'קו מקווקו')];
  const at = () => object('at', 'מיקום', xy());
  return object('diagram', 'שרטוט', [
    prose('alt', 'תיאור נגיש'), str('caption', 'כיתוב', false), range('x'), range('y'),
    flag('axes', 'הצגת צירים'), str('xName', 'שם ציר x', false), str('yName', 'שם ציר y', false), flag('grid', 'רשת'),
    list('circles', 'מעגלים', [...base(), ...line(), flag('fill', 'מילוי')], 0),
    list('polys', 'מצולעים', [list('pts', 'קודקודים', xy(), 2), ...line(), flag('close', 'סגירה'), flag('fill', 'מילוי')], 0),
    list('segments', 'קטעים', [object('from', 'מנקודה', xy()), object('to', 'לנקודה', xy()), ...line(), flag('arrow', 'חץ')], 0),
    list('arcs', 'קשתות', [...base(), num('startDeg', 'זווית התחלה במעלות'), num('endDeg', 'זווית סיום במעלות'), color(), str('label', 'תווית', false)], 0),
    list('dots', 'נקודות', [at(), num('dx', 'הזזה אופקית', false), num('dy', 'הזזה אנכית', false), str('label', 'תווית', false), color(), flag('hollow', 'נקודה ריקה')], 0),
    list('texts', 'תוויות', [at(), str('text', 'כיתוב'), color()], 0),
  ], false);
}

function facts(): Field[] {
  const source = () => [url('source', 'מקור'), flag('official', 'מקור רשמי', true), str('asOf', 'תאריך עדכון, שנה וחודש או תאריך מלא', false), prose('note', 'הערה', false)];
  const value = () => [prose('value', 'נוסח לתצוגה'), ...source()];
  const date = (key: string, label: string) => object(key, label, [
    str('label', 'שם המועד'), flag('draft', 'טיוטה', true),
    object('slot', 'לוח זמנים', [str('date', 'תאריך YYYY-MM-DD'), str('start', 'שעת התחלה HH:MM', false), str('end', 'שעת סיום HH:MM', false)]),
    ...value(),
  ]);
  return [
    str('code', 'קוד השאלון'), url('schedule', 'לוח משרד החינוך'),
    object('policy', 'כללי הסימולציה', [
      int('durationMinutes', 'משך בדקות'), int('picks', 'מספר השאלות לבחירה', true, 2, 5), num('extraMultiplier', 'מקדם תוספת זמן'),
    ]),
    ...Object.entries({
      duration: 'משך', structure: 'מבנה', chapters: 'פרקים', points: 'ניקוד', adapted: 'שאלון מותאם',
      weight: 'משקל בציון', aids: 'חומרי עזר', formulaSheet: 'דף נוסחאות',
    }).map(([key, label]) => object(key, label, value())),
    object('removed', 'מחוץ למיקוד', [
      str('prefix', 'פתיח לרשימה'), str('heading', 'כותרת'), prose('warning', 'הודעה במאגר הבחינות'), lines('items', 'נושאים'), ...source(),
    ]),
    date('winter', 'חורף'), date('summerA', 'קיץ א'), date('summerB', 'קיץ ב'),
  ];
}

export function examCollections(titles: Record<string, string>): Collection[] {
  const options = Object.entries(titles).map(([value, text]) => ({ value, label: text + ' (' + value + ')' }));
  const lessonOptions = ALL_TOPICS.flatMap(t => t.lessons.map(value => ({ value, label: t.title + ' · ' + (titles[value] ?? value) })));
  const unitOptions = options.filter(o => o.value.split('/').length === 3);
  const lesson = (): Field => ({ name: 'lesson', label: 'שיעור', widget: 'select', options: lessonOptions });
  const units = (required = true): Field => ({
    name: 'units', label: 'יחידות לימוד', widget: 'select', options: unitOptions, multiple: true, required,
  });
  const pair = () => [topic(), { name: 'unit', label: 'יחידת לימוד', widget: 'select' as const, options: unitOptions }];
  const question = () => [int('n', 'מספר השאלה'), prose('asks', 'מה נשאל')];
  function paper(main: boolean): Field[] {
    return [
      id('מזהה שאלון-שנה-מועד, למשל 572-2026-8'),
      ...(main ? [
        relation('paperId', 'השאלון במאגר הקישורים', 'resources'),
        relation('answerId', 'התשובות במאגר הקישורים', 'resources', false, false),
        relation('solutionId', 'פתרון מלומד קיים במאגר הקישורים', 'resources', false, false),
        url('guyai', 'פתרונות GuyAI', false),
      ] : [url('paper', 'שאלון'), url('answers', 'תשובות רשמיות', false)]),
      url('solution', 'פתרון מלא במלומד אם אינו במאגר', !main), url('playlist', 'רשימת השמעה של עובד לב ארי', false),
      { name: 'questions', label: 'שאלות', widget: 'list', summary: '{{n}} · {{asks}}', min: main ? 5 : 1,
        ...(main && { max: 5, ...fixed }), fields: [
          ...question(), topic(), int('level', 'רמה', true, 1, 3), flag('outside', 'מחוץ למיקוד', true),
          int('page', 'עמוד השאלה'), int('answerPage', 'עמוד התשובה', false), url('video', 'פתרון מצולם של עובד לב ארי', false),
          ...(main ? [
            lines('skills', 'מיומנויות'), relation('extraId', 'פתרון נוסף במאגר הקישורים', 'resources', false, false),
            str('extraLabel', 'כותרת הקישור הנוסף', false),
          ] : []),
          list('parts', 'סעיפים', [str('parts', 'סימון סעיפים'), prose('technique', 'דרך הפתרון'), units(false)]),
        ],
      },
    ];
  }
  function authored(school: boolean): Field[] {
    return [
      id(), title(), prose('blurb', 'תיאור'),
      ...(school ? [int('minutes', 'משך בדקות'), int('choose', 'מספר שאלות לבחירה, ריק אם עונים על הכול', false)] : []),
      { name: 'questions', label: 'שאלות', widget: 'list', min: school ? 1 : 5, ...(!school && { max: 5 }), ...fixed,
        summary: '{{number}} · {{title}}', fields: [
          id('מזהה המבחן ואחריו ‎-q ומספר השאלה'), int('number', 'מספר השאלה'), str('chapter', 'פרק', !school),
          lesson(), { name: 'unit', label: 'יחידת לימוד', widget: 'select', options: unitOptions, ...optional },
          title(), prose('stem', 'נתונים משותפים', false), figureField('figure', 'שרטוט לכל השאלה'),
          { name: 'parts', label: 'סעיפים', widget: 'list', min: 1, ...fixed, summary: '{{prompt}}', fields: [
            int('slot', 'מקום שמור בהתקדמות, החל מ 0', true, 0),
            { name: 'points', label: 'ניקוד מדויק', widget: 'string', pattern: [decimalPattern.source, 'מספר עשרוני עם נקודה'] },
            { name: 'review', label: 'לחזרה', widget: 'select', options: school ? unitOptions : [...lessonOptions, ...unitOptions], required: school },
            ...partFields(),
          ] },
        ],
      },
    ];
  }
  return [
    records('sittings', 'בגרויות 572 ו 582', paper(true)),
    records('other-papers', 'בגרויות בשאלונים אחרים', paper(false)),
    records('solutions', 'פתרונות מלאים לבגרויות', [
      id('מזהה שאלה, למשל 572-2026-8-q3'), prose('setup', 'נתוני השאלה'), diagram(),
      list('parts', 'סעיפים', [
        str('label', 'סימון הסעיף'), prose('ask', 'מה נשאל'), diagram(),
        list('steps', 'שלבי הפתרון', [title(), prose('explain', 'הסבר'), lines('math', 'נוסחאות', false), prose('reason', 'נימוק', false)]),
        prose('answer', 'תשובה'),
      ]), lines('mistakes', 'טעויות נפוצות', false),
    ]),
    records('mock-exams', 'מתכונות עם שעון', authored(false), '{{title}} ({{id}})'),
    records('class-tests', 'מבחני כיתה', authored(true), '{{title}} ({{id}})'),
    records('g9-tests', 'דפי עבודה ומבחנים (כיתה ט׳)', authored(true), '{{title}} ({{id}})'),
    records('linked-mocks', 'מתכונות באתרים אחרים', [
      id(), title(), str('source', 'מקור'), str('site', 'אתר'), str('year', 'שנה', false), prose('note', 'הערה'),
      relation('resourceId', 'שאלון במאגר הקישורים', 'resources', false, false),
      url('paper', 'כתובת אם השאלון אינו במאגר', false), url('solution', 'כתובת נפרדת לפתרון', false),
      list('questions', 'שאלות', [...question(), units(), str('fragment', 'עוגן בשאלון, למשל page=3', false), str('solutionFragment', 'עוגן שונה בפתרון', false)]),
    ], '{{title}} ({{source}})'),
    records('guidance', 'צעדי פתרון לפי יחידה', [id(), units(), prose('step', 'הסבר')], '{{id}} · {{step}}'),
    records('patterns', 'דפוסי שאלות במרוכבים וסדרות', [
      id(), prose('pattern', 'דפוס'), prose('how', 'דרך הפתרון'),
      { name: 'exams', label: 'דוגמאות', widget: 'relation', collection: 'exam-sittings', multiple: true,
        value_field: 'id', search_fields: ['id'], display_fields: ['id'] },
    ], '{{pattern}}'),
    records('lesson-assets', 'חומרי עזר לשיעורים', [
      id(), title(), str('source', 'מקור'), url('url', 'קישור'),
      { name: 'access', label: 'גישה', widget: 'select', options: [
        { value: 'free', label: 'פתוח' }, { value: 'register', label: 'בהרשמה' },
        { value: 'unknown', label: 'לא ידוע' }, { value: 'counts', label: 'ספירת תכנים לפי סוג' },
      ] },
      int('free', 'כמה פתוחים', false, 0), int('members', 'כמה אחרי הרשמה', false, 0), int('paid', 'כמה בתשלום', false, 0),
    ], '{{title}} ({{source}})'),
    records('lesson-links', 'שיבוץ חומרי עזר בשיעורים', [
      lesson(), relation('assets', 'חומרי עזר לפי סדר הצגה', 'exam-lesson-assets', true),
    ], '{{lesson}}', 'lesson'),
    { name: 'exam-settings', label: 'הגדרות בחינות', files: [
      file('facts', 'נהלים ומועדי בחינה', facts()),
      file('fallback', 'קישור שאלות ליחידות', [
        prose('step', 'הסבר לשאלה ללא הנחיה'), list('units', 'יחידה לשאלה ללא שיוך', pair()), list('wholeTopics', 'יחידות המציגות נושא שלם', pair()),
      ]),
      file('class-settings', 'קבוצות מבחני כיתה', [
        url('sheet', 'דף הנוסחאות'), str('heading', 'כותרת להדפסה'), prose('instructions', 'הנחיות להדפסה'),
        list('formats', 'מבני מבחנים', [
          int('minutes', 'משך בדקות'), int('questions', 'מספר שאלות'), int('choose', 'כמה לבחור אם יש בחירה', false),
          prose('description', 'משך, מבנה וניקוד לתצוגה'),
        ]),
        list('chapters', 'פרקים', [id('אות הפרק'), str('name', 'שם הפרק')]),
        list('groups', 'קבוצות מבחנים', [
          id(), title(), prose('about', 'תיאור'), relation('tests', 'מבחנים', 'exam-class-tests', true),
          { name: 'lessons', label: 'שיעורי הכנה', widget: 'select', options: lessonOptions, multiple: true, required: false },
        ]),
      ]),
    ] },
  ];
}
