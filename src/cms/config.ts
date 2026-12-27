import type { CmsConfig, Field } from '@sveltia/cms';
import { ALL_TOPICS } from '../data/curriculum';
import { COURSES } from '../data/courses';
import { KINDS, LANGS } from '../data/validate';

export const REPO = 'aviadr1/bagrut572';
export const SITE = 'https://lilmod.onrender.com';

const KIND_LABELS: Record<(typeof KINDS)[number], string> = {
  exam: 'בחינה', solution: 'פתרון', matkonet: 'מתכונת', worksheet: 'דף עבודה', summary: 'סיכום', course: 'קורס', 'formula-sheet': 'דף נוסחאות',
};
const LANG_LABELS: Record<(typeof LANGS)[number], string> = { he: 'עברית', en: 'אנגלית' };
const topics = ALL_TOPICS.map((t) => ({ value: t.id as string, label: t.title }));

/** What a new unit starts from: the order that AGENTS.md asks for. */
const UNIT_TEMPLATE = `import Definition from '~/components/lesson/Definition.astro';
import Example from '~/components/lesson/Example.astro';
import Mistake from '~/components/lesson/Mistake.astro';
import Reveal from '~/components/lesson/Reveal.astro';
import Steps from '~/components/lesson/Steps.astro';

## מתי משתמשים

באילו שאלות זה מופיע, ואיך מזהים.

## הרעיון

הסבר קצר עם איור או סימולציה אחת.

## השיטה

<Steps title="שלבי הפתרון">
1. השלב הראשון.
2. השלב השני.
3. השלב השלישי.
</Steps>

## דוגמאות

<Example title="דוגמה קלה">
השאלה והפתרון.
</Example>

<Example title="דוגמה ברמת בגרות">
השאלה.
</Example>

<Reveal title="הצג פתרון">
הפתרון המלא.
</Reveal>

<Mistake title="טעות נפוצה">
הטעות, ולמה היא שגויה.
</Mistake>
`;

const lessonFields: Field[] = [
  { name: 'title', label: 'כותרת', widget: 'string', hint: 'ביחידה: שם הטכניקה, למשל "מציאת המנה משני איברים"' },
  { name: 'summary', label: 'תקציר', widget: 'text' },
  { name: 'minutes', label: 'משך בדקות', widget: 'number', value_type: 'int', min: 1, default: 8, hint: 'ביחידה: עד 8 דקות' },
  { name: 'level', label: 'רמה (רק ביחידה)', widget: 'number', value_type: 'int', min: 1, max: 4, required: false, hint: '1 קל, 2 רגיל, 3 מאתגר, 4 בגרות. בשיעור הראשי משאירים ריק.' },
  { name: 'technique', label: 'טכניקה (רק ביחידה)', widget: 'string', required: false, hint: 'הטכניקה האחת שנלמדת. בשיעור הראשי משאירים ריק.' },
  { name: 'goals', label: 'מטרות', widget: 'list', required: false, field: { name: 'goal', label: 'מטרה', widget: 'string' } },
  { name: 'body', label: 'תוכן', widget: 'richtext', format: 'mdx', math: true, modes: ['rich_text', 'raw'], default: UNIT_TEMPLATE },
];

/** The first list belongs to the topics of 572. Every later topic has its own (data/videos.ts). */
const VIDEO_FILES = [{ name: 'videos', label: 'סרטונים', file: 'src/data/videos.json' },
  ...ALL_TOPICS.filter((t) => !COURSES[0].groups.some((g) => g.topics.includes(t.id))).map((t) => ({ name: `videos-${t.id}`, label: `סרטונים: ${t.title}`, file: `src/data/topics/${t.id}/videos.json` }))];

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
    output: { omit_empty_optional_fields: true },
    collections: [
      // One collection per topic. Files at the top are lesson overviews; the folder of a lesson holds its units.
      // Topics of one course stand together, with a line between the courses.
      ...COURSES.flatMap((c, i) => [...(i ? [{ divider: true }] : []), ...ALL_TOPICS.filter((t) => COURSES.find((x) => x.groups.some((g) => g.topics.includes(t.id))) === c).map((t) => ({
        name: `lessons-${t.id}`, label: t.title, label_singular: 'יחידה', icon: 'menu_book',
        folder: `src/content/lessons/${t.id}`, extension: 'mdx' as const, format: 'yaml-frontmatter' as const,
        nested: { depth: 2, subfolders: false },
        meta: { path: {} },
        slug: { editable: ['create' as const] },
        delete: false, duplicate: false,
        summary: '{{title}} ({{filename}})',
        preview_path: `lessons/${t.id}/{{slug}}/`,
        fields: lessonFields,
      }))]),
      { divider: true },
      ...VIDEO_FILES.map(({ name, label, file }) => ({
        name, label, label_singular: 'סרטון', icon: 'smart_display',
        file, identifier_field: 'title', summary: '{{title}} ({{channel}})',
        view_groups: [{ label: 'נושא', field: 'topic' }, { label: 'שפה', field: 'lang' }],
        fields: [
          { name: 'youtubeId', label: 'מזהה ביוטיוב', widget: 'string', pattern: ['^[A-Za-z0-9_-]{11}$', 'אחד עשר התווים שאחרי v= בכתובת הסרטון'], hint: 'אחד עשר התווים שאחרי v= בכתובת הסרטון' },
          { name: 'title', label: 'כותרת', widget: 'string', hint: 'בדיוק כמו ביוטיוב' },
          { name: 'channel', label: 'ערוץ', widget: 'string', hint: 'בדיוק כמו ביוטיוב' },
          { name: 'lang', label: 'שפה', widget: 'select', options: LANGS.map((value) => ({ value, label: LANG_LABELS[value] })), default: 'he' },
          { name: 'topic', label: 'נושא', widget: 'select', options: topics },
          { name: 'lessons', label: 'שיעורים', widget: 'select', multiple: true, required: false, options: lessons },
          { name: 'units', label: 'תתי־שיעורים', widget: 'select', multiple: true, required: false, options: units },
          { name: 'minutes', label: 'משך בדקות', widget: 'number', value_type: 'int', min: 1, required: false },
          { name: 'why', label: 'למה כדאי לצפות', widget: 'text', hint: 'משפט אחד. בסרטון באנגלית כותבים "באנגלית".' },
        ],
      })),
      {
        name: 'resources', label: 'מבחנים ודפי עבודה', label_singular: 'קישור', icon: 'link',
        file: 'src/data/resources.json', identifier_field: 'title', summary: '{{title}} ({{source}})',
        view_groups: [{ label: 'סוג', field: 'kind' }, { label: 'נושא', field: 'topic' }, { label: 'שנה', field: 'year' }],
        fields: [
          { name: 'title', label: 'כותרת', widget: 'string' },
          { name: 'url', label: 'כתובת', widget: 'string', pattern: ['^https?://', 'כתובת מלאה שמתחילה ב־https://'] },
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
