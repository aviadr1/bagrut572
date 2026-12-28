import type { Field, FileCollection } from '@sveltia/cms';
import katex from 'katex';
import { ALL_TOPICS } from '../data/curriculum';
import { formulaFile, motivationFile, optionIds, sheetFile, triageFile } from '../data/aids/schema';

const version: Field = { name: 'version', widget: 'hidden', default: 1 };
const order: Field = { name: 'order', widget: 'hidden' };
const id: Field = { name: 'id', label: 'מזהה קבוע', widget: 'uuid', readonly: true };
const title: Field = { name: 'title', label: 'כותרת', widget: 'string' };
const math = 'אפשר לכתוב נוסחאות בין סימני דולר.';
const text = (name: string, label: string): Field => ({ name, label, widget: 'text', hint: math });

/** One file per topic and family. Preserve the order of groups, formulas, questions and options. */
export function aidCollections(titles: Record<string, string>): FileCollection[] {
  const collection = (name: string, label: string, icon: string, fields: (topic: string) => Field[]): FileCollection => ({
    name: `aids-${name}`, label, icon,
    files: ALL_TOPICS.map(({ id, title }) => ({
      name: `${name}-${id}`, label: title,
      file: `src/data/aids/${name}/${id}.${name === 'triage' ? 'json' : 'yaml'}`,
      fields: [version, ...fields(id)],
    })),
  });
  const targets = (topic: string, unitsOnly = true) => Object.entries(titles)
    .filter(([key]) => key.startsWith(topic + '/') && (!unitsOnly || key.split('/').length === 3))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([value, label]) => ({ value, label: `${label} (${value})` }));
  const unit = (topic: string): Field => ({ name: 'unit', label: 'יחידה', widget: 'select', options: targets(topic) });

  return [
    collection('formulas', 'נוסחאות', 'functions', (topic) => [
      order,
      { name: 'groups', label: 'קבוצות נוסחאות', widget: 'list', min: 1, allow_duplicate: false, summary: '{{fields.title}}', fields: [
        id, title,
        { name: 'items', label: 'נוסחאות', widget: 'list', min: 1, allow_duplicate: false, summary: '{{fields.title}}', fields: [
          id, title,
          { name: 'tex', label: 'נוסחה', widget: 'text', hint: 'כתבו ב־LaTeX ללא סימני דולר. להפרדה בין נוסחאות השתמשו ב־\\qquad.' },
          { name: 'link', label: 'שיעור או יחידה לתרגול', widget: 'select', options: targets(topic, false) },
          { ...text('note', 'הערה'), required: false },
          { name: 'official', label: 'בדף הנוסחאות הרשמי', widget: 'boolean', required: false, default: false },
          { name: 'keys', label: 'מילות חיפוש נוספות', widget: 'string', required: false },
        ] },
      ] },
    ]),
    collection('motivation', 'למה לומדים את זה?', 'lightbulb', (topic) => [
      order,
      { name: 'entries', label: 'פתיחים ליחידות', widget: 'list', summary: '{{fields.unit}}', fields: [
        unit(topic), { ...text('text', 'מה הטכניקה עושה ולמה היא מעניינת?'), maxlength: 420 },
      ] },
    ]),
    collection('triage', 'באיזו טכניקה פותרים?', 'quiz', (topic) => [
      order,
      { name: 'items', label: 'שאלות', widget: 'list', allow_duplicate: false, summary: '{{fields.cue}}', fields: [
        id, unit(topic), text('cue', 'שאלה'),
        { name: 'options', label: 'מהלכים אפשריים', widget: 'list', min: 4, max: 4,
          allow_remove: false, allow_duplicate: false, summary: '{{fields.id}} · {{fields.text}}',
          default: optionIds.map((id) => ({ id, text: '' })),
          fields: [
            { name: 'id', label: 'מזהה התשובה', widget: 'string', readonly: true },
            text('text', 'מהלך'),
          ] },
        { name: 'correct', label: 'מזהה המהלך הנכון', widget: 'select', options: [...optionIds],
          hint: 'בחרו לפי האות שמופיעה ליד המהלך. האות נשמרת גם כשמשנים את הסדר.' },
        text('why', 'הסבר'),
      ] },
    ]),
    collection('sheets', 'דפי סיכום להדפסה', 'print', () => [
      { name: 'triage', label: 'בחירת כלי', widget: 'list', summary: '{{fields.see}}', fields: [
        text('see', 'מה רואים בשאלה?'), text('tool', 'איזה כלי בוחרים?'),
      ] },
      { name: 'mistakes', label: 'טעויות נפוצות', widget: 'list', field: text('mistake', 'טעות') },
    ]),
  ];
}

const schemas = new Map(Object.entries({
  'aids-formulas': formulaFile, 'aids-motivation': motivationFile,
  'aids-triage': triageFile, 'aids-sheets': sheetFile,
}));

/** The shared validator checks inline math. Formula cells are raw TeX without dollar signs. */
export function aidErrors(collection: string, data: unknown): string[] {
  const schema = schemas.get(collection);
  if (!schema) return [];
  const result = schema.safeParse(data);
  if (!result.success) return result.error.issues.map((i) => i.path.join('.') + ': ' + i.message);
  const errors: string[] = [];
  if ('groups' in result.data) {
    for (const group of result.data.groups) for (const formula of group.items) {
      try {
        for (const tex of formula.tex.split('\\qquad')) katex.renderToString(tex, { strict: false, throwOnError: true });
      } catch (error) {
        errors.push(`${formula.title}: ${String(error)}`);
      }
    }
  }
  return errors;
}
