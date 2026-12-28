import type { Collection, Field } from '@sveltia/cms';
import { momentSchema } from '../data/moments/schema';

const fixed = { allow_add: false, allow_remove: false, allow_reorder: false, allow_duplicate: false };
const prose = (name: string, label: string): Field => ({
  name, label, widget: 'text', hint: 'אם מופיע {{value}}, השאירו אותו במקום שבו יוצג הערך מהפעילות.',
});

export function momentCollections(_titles: Record<string, string>): Collection[] {
  return [{
    name: 'moments', label: 'התנסויות בדפי הרעיונות', label_singular: 'התנסות', icon: 'touch_app',
    folder: 'src/data/moments', extension: 'json', format: 'json', nested: { depth: 2, subfolders: false },
    create: false, delete: false, duplicate: false, identifier_field: 'id', summary: '{{title}} ({{id}})',
    fields: [
      { name: 'version', widget: 'hidden', default: 1 },
      { name: 'id', label: 'מזהה הפעילות', widget: 'string', readonly: true },
      { name: 'title', label: 'כותרת', widget: 'string' },
      prose('instructions', 'הקדמה והוראות'), prose('question', 'מה לנחש?'),
      { name: 'options', label: 'אפשרויות לניחוש', widget: 'list', ...fixed, min: 2, max: 4, fields: [
        { name: 'id', label: 'מזהה במשוב', widget: 'string', readonly: true },
        { name: 'label', label: 'תוכן האפשרות', widget: 'text' },
      ] },
      { name: 'caption', label: 'כותרת הטבלה', widget: 'string', required: false, on_demand: true },
      { name: 'headers', label: 'כותרות העמודות', widget: 'list', required: false, on_demand: true, ...fixed, field: prose('heading', 'כותרת') },
      { name: 'cases', label: 'מצבים בפעילות', widget: 'list', required: false, on_demand: true, ...fixed, fields: [
        { name: 'id', label: 'מזהה המצב', widget: 'string', readonly: true },
        { name: 'text', label: 'נתון או צעד', widget: 'text' },
        { name: 'summary', label: 'תיאור קצר או תוצאה', widget: 'text' },
        { name: 'explanation', label: 'הסבר לתוצאה', widget: 'text', required: false, on_demand: true },
      ] },
    ],
  }];
}

export function momentErrors(collection: string, data: unknown, _file?: string): string[] {
  if (collection !== 'moments') return [];
  const result = momentSchema.safeParse(data);
  return result.success ? [] : result.error.issues.map(i => i.path.join('.') + ': ' + i.message);
}
