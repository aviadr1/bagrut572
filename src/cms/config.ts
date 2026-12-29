import { simCopyCollections } from './sim-copy';
import { momentCollections } from './moments';
import type { CmsConfig, Field } from '@sveltia/cms';
import { ALL_TOPICS } from '../data/curriculum';
import { COURSES } from '../data/courses';
import { curriculumCollections } from './curriculum';
import { aidCollections } from './aids';
import { exerciseCollections } from './exercises';
import { guideCollections } from './guides';
import { examCollections } from './exams';
import { simCollections } from './simulations';
import { KINDS, LANGS } from '../data/validate';

export const REPO = 'aviadr1/bagrut572';
export const SITE = 'https://lilmod.onrender.com';

const KIND_LABELS: Record<(typeof KINDS)[number], string> = {
  exam: 'בחינה', solution: 'פתרון', matkonet: 'מתכונת', worksheet: 'דף עבודה', summary: 'סיכום', course: 'קורס', 'formula-sheet': 'דף נוסחאות',
};
const LANG_LABELS: Record<(typeof LANGS)[number], string> = { he: 'עברית', en: 'אנגלית' };
const topics = ALL_TOPICS.map((t) => ({ value: t.id as string, label: t.title }));

const UNIT_TEMPLATE = `import Example from '~/components/lesson/Example.astro';
import Mistake from '~/components/lesson/Mistake.astro';
import Reveal from '~/components/lesson/Reveal.astro';
import Steps from '~/components/lesson/Steps.astro';

פתחו במצב מוכר. מה קורה, מה ידוע לנו ומה נרצה לגלות?

הוסיפו כאן איור או הדגמה. הסבירו על מה להסתכל ולמה זה קורה לפני שמציגים את הנוסחה.

<Steps title="איך מגיעים לתשובה">
1. מה עושים קודם ולמה?
2. מה אפשר להסיק ואיך בודקים?
</Steps>

<Example title="דוגמה פתורה">
הסבירו את הבחירה בכל שלב ובדקו שהתוצאה הגיונית.
</Example>

<Example title="נסו בעצמכם">
מה השתנה לעומת הדוגמה הקודמת?
</Example>

<Reveal title="הצגת הפתרון">
הפתרון המלא, כולל דרך הבדיקה.
</Reveal>

<Mistake title="טעות נפוצה">
למה מפתה לטעות כאן ואיך אפשר לזהות את הטעות?
</Mistake>
`;
const OVERVIEW = 'הציגו בעיה מוחשית מהעולם האמיתי, למשל מהנדסה, ממסחר, מניווט או מצבא, ואת מי שהיא מעסיקה. הוסיפו איור, הסבירו מה מקשה על הפתרון ואיך הרעיון שנלמד יעזור. את רשימת היחידות האתר מוסיף בעצמו.';
const unitOnly = { field: 'documentType', value: 'unit' };
const bodyField = (name: string, initial: string): Field => ({
  name, label: 'תוכן', widget: 'richtext', format: 'mdx', math: true, modes: ['rich_text', 'raw'], default: initial,
});
const urlField: Field = { name: 'url', label: 'כתובת', widget: 'string', pattern: ['^https?://', 'כתובת מלאה עם http או https'] };
const inlineLinks: Field = {
  name: 'inlineLinks', label: 'קישורים בגוף הטקסט', widget: 'list', required: false, allow_add: false,
  hint: 'כדי להוסיף קישור חדש או להסיר קישור, ערכו את הטקסט. לשינוי כתובת קיימת ערכו אותה כאן.',
  fields: [{ name: 'original', widget: 'string', label: 'כתובת נוכחית', readonly: true }, urlField],
};
const lessonFields: Field[] = [
  { name: 'documentType', widget: 'select', label: 'סוג העמוד', default: 'unit', options: [
    { value: 'overview', label: 'פתיחת שיעור' }, { value: 'unit', label: 'יחידה' },
  ] },
  { name: 'title', label: 'כותרת', widget: 'string', hint: 'ביחידה: שם הטכניקה, למשל "מציאת המנה משני איברים"' },
  { name: 'summary', label: 'תקציר', widget: 'text' },
  { name: 'story', label: 'הסיפור מהעולם האמיתי', widget: 'text', maxlength: 200, condition: { field: 'documentType', value: 'overview' },
    hint: 'חובה בפתיחת שיעור. שאלה אחת מהבעיה שפותחת אותו: מי צריך מה, ומה מקשה עליו. היא מופיעה בכל יחידה של השיעור, בעמוד הרעיונות הגדולים ובדף הבית.' },
  { name: 'minutes', label: 'משך בדקות', widget: 'number', value_type: 'int', min: 1, default: 8, hint: 'ביחידה: עד 8 דקות' },
  { name: 'level', label: 'רמה', widget: 'number', value_type: 'int', min: 1, max: 4, condition: unitOnly, hint: '1 קל, 2 רגיל, 3 מאתגר, 4 בגרות. בשיעור הראשי משאירים ריק.' },
  { name: 'technique', label: 'טכניקה', widget: 'string', condition: unitOnly, hint: 'הטכניקה האחת שנלמדת. בשיעור הראשי משאירים ריק.' },
  { name: 'goals', label: 'מטרות', widget: 'list', required: false, field: { name: 'goal', label: 'מטרה', widget: 'string' } },
  { ...bodyField('body', UNIT_TEMPLATE), condition: unitOnly },
  { ...bodyField('overviewBody', OVERVIEW), condition: { field: 'documentType', value: 'overview' } },
  inlineLinks,
];

function essayFields(proof: boolean, units: { value: string; label: string }[]): Field[] {
  const extra: Field[] = proof ? [
    { name: 'formulas', label: 'נוסחאות מוסברות', widget: 'list', field: { name: 'formula', label: 'מזהה הנוסחה', hint: 'העתיקו את המזהה הקבוע מרשימת הנוסחאות. שמות ישנים נשמרים גם אחרי שינוי כותרת.', widget: 'string' }, min: 1 },
    { name: 'unit', label: 'יחידת לימוד', widget: 'select', options: units },
    { name: 'order', label: 'סדר', widget: 'number', value_type: 'int', min: 1 },
  ] : [];
  return [
    { name: 'documentType', widget: 'hidden', default: proof ? 'proof' : 'idea' },
    { name: 'title', label: 'כותרת', widget: 'string' },
    { name: 'question', label: 'השאלה שפותחת את ההסבר', widget: 'text' },
    ...extra,
    { name: 'sources', label: 'מקורות', widget: 'list', required: !proof, min: proof ? 0 : 1,
      fields: [{ name: 'title', label: 'שם המקור', widget: 'string' }, urlField] },
    bodyField('body', proof ? 'הראו בעיה, הסבירו מדוע הנוסחה נכונה והדגימו איך בודקים אותה.' : 'פתחו בשאלה מוחשית. הציעו ניחוש, המחשה ובדיקה.'),
    inlineLinks,
  ];
}

/** The first list belongs to the topics of 572. Every later topic has its own (data/videos.ts). */
const VIDEO_FILES = [{ name: 'videos', label: 'סרטונים', file: 'src/data/videos.json' },
  ...ALL_TOPICS.filter((t) => !COURSES.find(c => c.id === '572')!.groups.some((g) => g.topics.includes(t.id))).map((t) => ({ name: `videos-${t.id}`, label: `סרטונים: ${t.title}`, file: `src/data/topics/${t.id}/videos.json` }))];

/** titles: lesson id -> title, for the lesson picker of the videos. */
export function cmsConfig(titles: Record<string, string>): CmsConfig {
  const lessons = ALL_TOPICS.flatMap((t) => t.lessons.map((id) => ({ value: id, label: `${t.title}: ${titles[id] ?? id}` })));
  const units = Object.keys(titles).filter((id) => id.split('/').length === 3).sort().map((id) => ({ value: id, label: `${titles[id]} (${id})` }));
  return {
    // Signing in with the editor's own GitHub token needs no server of ours.
    backend: { name: 'github', repo: REPO, branch: 'main', auth_methods: ['token'] },
    site_url: SITE,
    load_config_file: false,
    app_title: 'עריכת התוכן',
    media_folder: 'public/uploads',
    public_folder: '/uploads',
    output: { omit_empty_optional_fields: true, unset_optional_fields: true },
    collections: [
      // One collection per topic. Files at the top are lesson overviews; the folder of a lesson holds its units.
      // Topics of one course stand together, with a line between the courses.
      ...COURSES.flatMap((c, i) => [...(i ? [{ divider: true }] : []), ...ALL_TOPICS.filter((t) => COURSES.find((x) => x.groups.some((g) => g.topics.includes(t.id))) === c).map((t) => ({
        name: `lessons-${t.id}`, label: t.title, label_singular: 'יחידה', icon: 'menu_book',
        folder: `src/content/lessons/${t.id}`, extension: 'mdx' as const, format: 'teaching-mdx',
        nested: { depth: 2, subfolders: false },
        meta: { path: {} },
        slug: { editable: ['create' as const] },
        delete: false, duplicate: false,
        summary: '{{title}} ({{filename}})',
        preview_path: `lessons/${t.id}/{{slug}}/`,
        fields: lessonFields,
      }))]),
      { divider: true },
      { name: 'ideas', label: 'הרעיון הגדול', folder: 'src/content/ideas', format: 'teaching-mdx', extension: 'mdx',
        nested: { depth: 2, subfolders: false }, meta: { path: {} }, delete: false, duplicate: false, fields: essayFields(false, units) },
      { name: 'proofs', label: 'הסברים לנוסחאות', folder: 'src/content/formulas', format: 'teaching-mdx', extension: 'mdx',
        delete: false, duplicate: false, fields: essayFields(true, units) },
      ...curriculumCollections(titles),
      ...exerciseCollections(titles),
      ...guideCollections(titles),
      ...aidCollections(titles),
      ...momentCollections(titles),
      ...simCollections(titles),
      ...simCopyCollections(titles),
      ...examCollections(titles),
      { divider: true },
      { name: 'site-links', label: 'קישורי האתר', files: [
        { name: 'destinations', label: 'משוב ושיתוף', file: 'src/data/site-links.json', fields: [
          { ...urlField, name: 'feedback', label: 'דיווח על טעות' },
          { ...urlField, name: 'share', label: 'שיתוף', hint: 'הטקסט מתווסף בסוף הקישור, אחרי סימן השוויון' },
        ] },
      ] },
      ...VIDEO_FILES.map(({ name, label, file }) => ({
        name, label, label_singular: 'סרטון', icon: 'smart_display',
        file, identifier_field: 'url', summary: '{{title}} ({{channel}})',
        view_groups: [{ label: 'נושא', field: 'topic' }, { label: 'שפה', field: 'lang' }],
        fields: [
          { ...urlField, label: 'כתובת הסרטון ביוטיוב', hint: 'קישור מלא לסרטון או קישור מקוצר של youtu.be. אם יש זמן התחלה בקישור השאירו את שדה הזמן ריק.' },
          { name: 'title', label: 'כותרת', widget: 'string', hint: 'בדיוק כמו ביוטיוב' },
          { name: 'channel', label: 'ערוץ', widget: 'string', hint: 'בדיוק כמו ביוטיוב' },
          { name: 'lang', label: 'שפה', widget: 'select', options: LANGS.map((value) => ({ value, label: LANG_LABELS[value] })), default: 'he' },
          { name: 'topic', label: 'נושא', widget: 'select', options: topics },
          { name: 'lessons', label: 'שיעורים', widget: 'select', multiple: true, required: false, options: lessons },
          { name: 'units', label: 'יחידות', widget: 'select', multiple: true, required: false, options: units },
          { name: 'minutes', label: 'משך בדקות', widget: 'number', value_type: 'int', min: 1, required: false },
          { name: 'start', label: 'תחילת הצפייה בשניות', widget: 'number', value_type: 'int', min: 1, required: false },
          { name: 'why', label: 'למה כדאי לצפות', widget: 'text', hint: 'משפט אחד. בסרטון באנגלית כותבים "באנגלית".' },
        ],
      })),
      {
        name: 'resources', label: 'מבחנים ודפי עבודה', label_singular: 'קישור', icon: 'link',
        file: 'src/data/resources.json', identifier_field: 'title', summary: '{{title}} ({{source}})',
        view_groups: [{ label: 'סוג', field: 'kind' }, { label: 'נושא', field: 'topic' }, { label: 'שנה', field: 'year' }],
        fields: [
          { name: 'title', label: 'כותרת', widget: 'string' },
          { name: 'id', label: 'מזהה קבוע', widget: 'string', required: false, pattern: ['^[a-z0-9-]+$', 'אותיות קטנות באנגלית, ספרות ומקפים'] },
          urlField,
          { name: 'source', label: 'מקור', widget: 'string' },
          { name: 'topic', label: 'נושא', widget: 'select', options: [{ value: 'exam', label: 'כל החומר' }, ...topics] },
          { name: 'kind', label: 'סוג', widget: 'select', options: KINDS.map((value) => ({ value, label: KIND_LABELS[value] })) },
          { name: 'year', label: 'שנה', widget: 'string', required: false, pattern: ['^\\d{4}$', 'שנה בארבע ספרות'] },
          { name: 'note', label: 'הערה', widget: 'text', required: false },
          { name: 'solved', label: 'כולל פתרון', widget: 'boolean', required: false, default: false },
        ],
      },
    ],
  };
}
