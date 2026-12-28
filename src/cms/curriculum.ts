import type { Field, FileCollection } from '@sveltia/cms';
import { ALL_TOPICS, ALL_LESSONS } from '../data/curriculum.ts';
import { COURSES } from '../data/courses.ts';

type Option = { value: string; label: string };
const version: Field = { name: 'version', widget: 'hidden', default: 1 };
const stableId: Field = { name: 'id', label: 'מזהה קבוע', widget: 'string', readonly: true };
const line = (name: string, label: string, required = true): Field => ({ name, label, widget: 'string', required });
const select = (name: string, label: string, options: Option[]): Field => ({ name, label, widget: 'select', options });
const coordinate = (name: string, label: string, max: number, min = 0): Field =>
  ({ name, label, widget: 'number', value_type: 'int', min, max });

// A list of single selects preserves authored order, including after a drag in the editor.
const ordered = (name: string, label: string, options: Option[], required = true): Field => ({
  name, label, widget: 'list', required, min: required ? 1 : 0,
  field: select('reference', 'בחירה', options),
});

const topics = ALL_TOPICS.map(t => ({ value: t.id, label: t.title }));
const courses = COURSES.map(c => ({ value: c.id, label: c.name }));

const position = [coordinate('x', 'מיקום אופקי', 920), coordinate('y', 'מיקום אנכי', 580)];
const labelPosition = [
  coordinate('lx', 'מיקום הכיתוב בציר האופקי', 920), coordinate('ly', 'מיקום הכיתוב בציר האנכי', 580),
  select('anchor', 'יישור הכיתוב', [
    { value: 'middle', label: 'מרכז' }, { value: 'start', label: 'התחלה' }, { value: 'end', label: 'סוף' },
  ]),
];
const mapFields: Field[] = [
  version, select('course', 'קורס', courses),
  line('title', 'כותרת'), { name: 'description', label: 'תיאור העמוד', widget: 'text' },
  { name: 'intro', label: 'פתיחה', widget: 'text' }, line('ariaLabel', 'תיאור המפה לקורא מסך'),
  {
    name: 'zones', label: 'אזורי המפה', widget: 'list', summary: '{{fields.label}}', collapsed: true,
    fields: [
      line('label', 'כותרת האזור'), ...position, coordinate('width', 'רוחב', 920, 1),
      coordinate('height', 'גובה', 580, 1), ...labelPosition,
    ],
  },
  {
    name: 'nodes', label: 'מיקום הנושאים', widget: 'list', summary: '{{fields.topic}}', collapsed: true,
    hint: 'מקמו כל נושא בקורס שבחרתם פעם אחת.',
    fields: [
      select('topic', 'נושא', topics), ...position,
      { name: 'lines', label: 'כיתוב מתחת לנושא', widget: 'list', min: 1, field: line('line', 'שורה') },
    ],
  },
  {
    name: 'edges', label: 'קשרים במפה', widget: 'list', summary: '{{fields.label}}', collapsed: true,
    hint: 'הקשרים מוצגים במפה. את שיעורי הקדם לתוכנית הלימוד מגדירים בנושא עצמו.',
    fields: [
      { name: 'id', label: 'מזהה קשר', widget: 'string', pattern: ['^[a-z0-9-]+$', 'אותיות אנגליות קטנות, ספרות ומקפים'] },
      select('from', 'מנושא', topics), select('to', 'לנושא', topics),
      { name: 'bidirectional', label: 'קשר דו־כיווני', widget: 'boolean', default: false },
      line('label', 'כיתוב על החץ'),
      coordinate('x1', 'תחילת החץ בציר האופקי', 920), coordinate('y1', 'תחילת החץ בציר האנכי', 580),
      coordinate('x2', 'סוף החץ בציר האופקי', 920), coordinate('y2', 'סוף החץ בציר האנכי', 580),
      ...labelPosition,
    ],
  },
];

export function curriculumCollections(titles: Record<string, string>): FileCollection[] {
  const lessons = [...new Set([...ALL_LESSONS, ...Object.keys(titles).filter(id => id.split('/').length === 2)])]
    .map(value => ({ value, label: titles[value] ? `${titles[value]} (${value})` : value }));

  return [
    {
      name: 'curriculum', label: 'קורסים ותוכנית הלימודים', icon: 'school',
      files: [
        {
          name: 'course-order', label: 'סדר הקורסים וברירת המחדל', file: 'src/data/syllabus/order.json',
          fields: [
            version, select('defaultCourse', 'קורס ברירת המחדל', courses),
            {
              name: 'courses', label: 'סדר הקורסים', widget: 'list', field: select('course', 'קורס', courses),
              allow_add: false, allow_remove: false, allow_duplicate: false,
            },
          ],
        },
        ...COURSES.map(c => ({
          name: `course-${c.id}`, label: c.name, file: `src/data/syllabus/${c.id}.json`,
          fields: [
            version, stableId, select('card', 'נושא לצבע הכרטיס', topics),
            select('kind', 'סוג הקורס', [{ value: 'paper', label: 'שאלון בגרות' }, { value: 'grade', label: 'כיתה' }]),
            line('name', 'שם בתפריט'), line('title', 'כותרת העמוד'), line('units', 'מספר יחידות הלימוד בכרטיס', false),
            { name: 'description', label: 'תיאור הקורס', widget: 'text' },
            {
              name: 'groups', label: 'קבוצות לפי סדר הלימוד', widget: 'list', min: 1, summary: '{{fields.name}}',
              fields: [
                line('name', 'שם הקבוצה'), line('note', 'הערה לצד השם', false),
                line('badge', 'תווית במפה ובסיכום', false), line('fact', 'כיתוב בעמוד הנושא', false),
                ordered('topics', 'סדר הנושאים', topics),
              ],
            },
            {
              name: 'year', label: 'סדר הלימוד השנתי', widget: 'list', required: false, collapsed: true,
              summary: '{{fields.name}}', hint: 'אם מילאתם את הרשימה, כל שיעור בקורס צריך להופיע בה פעם אחת.',
              fields: [line('name', 'שם התקופה'), ordered('lessons', 'סדר השיעורים', lessons)],
            },
            select('exams', 'בחינות', [{ value: 'national', label: 'בגרות' }, { value: 'class', label: 'מבחנים בכיתה' }]),
            {
              name: 'formulaSheet', label: 'דף נוסחאות בבחינה', widget: 'object', required: false,
              fields: [
                { name: 'url', label: 'כתובת הדף', widget: 'string', pattern: ['^https?://', 'כתובת מלאה של דף הנוסחאות'] },
                line('units', 'מספר יחידות הלימוד'),
              ],
            },
          ] satisfies Field[],
        })),
        { name: 'topic-map', label: 'מפת הקשרים', file: 'src/data/syllabus/map.json', preview_path: 'map/', fields: mapFields },
      ],
    },
    {
      name: 'curriculum-topics', label: 'נושאים ושיעורי קדם', icon: 'account_tree',
      files: ALL_TOPICS.map(t => ({
        name: `topic-${t.id}`, label: t.title, file: `src/data/topics/${t.id}/topic.json`, preview_path: `topics/${t.id}/`,
        fields: [
          version, stableId, line('title', 'שם הנושא'), line('short', 'שם קצר לספירלה', false),
          { name: 'blurb', label: 'תיאור ברשימת הנושאים', widget: 'text' },
          { name: 'ready', label: 'מוכן להצגה לתלמידים', widget: 'boolean', default: false },
          {
            name: 'lessons', label: 'שיעורים לפי הסדר', widget: 'list', min: 1, summary: '{{fields.id}}',
            fields: [
              select('id', 'שיעור', lessons.filter(l => l.value.startsWith(t.id + '/'))),
              ordered('needs', 'שיעורי קדם ישירים', lessons, false),
            ],
          },
        ],
      })),
    },
  ];
}
