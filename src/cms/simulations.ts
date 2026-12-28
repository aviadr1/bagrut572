import type { Collection, Field } from '@sveltia/cms';
import { z } from 'zod';
import { ALL_TOPICS } from '../data/curriculum';
import { simulations } from '../lib/plot/registry';
import { filterNames, SIM_OPTIONS } from '../lib/plot/simulation-options';

export const simLabels: Record<string, string> = {
  ask: 'שאלת פתיחה', challenge: 'אתגר משלכם', answer: 'תשובה לאתגר', controls: 'פקדים', move: 'נקודות לגרירה',
  lines: 'שורות מידע', tasks: 'משימות', show: 'תצוגה', initial: 'מצב התחלתי', kind: 'סוג', names: 'תוויות',
  goal: 'יעד', why: 'הסבר', t: 'שינוי', flip: 'שיקוף', abs: 'ערך מוחלט', r: 'מודול', deg: 'זווית במעלות',
  tex: 'כתיב מתמטי', rTex: 'כתיב המודול', initialRate: 'שיעור שינוי באחוזים', initialAngle: 'זווית התחלתית',
  initialGoal: 'יעד התחלתי', initialView: 'תצוגה התחלתית', initialMode: 'מצב התחלתי', initialCells: 'כמויות בטבלה',
  initialZ1: 'איבר ראשון', initialCentre: 'מרכז', initialWidth: 'רוחב קבוצה', value: 'ערך', unit: 'יחידה',
  from: 'תחילת הציר', to: 'סוף הציר', max: 'ערך מרבי',
};

type Schema = z.core.JSONSchema.JSONSchema;
function subfields(schema: Schema): Field[] {
  return Object.entries(schema.properties ?? {}).flatMap(([name, child]) => {
    if (typeof child === 'boolean') throw new Error(`Unsupported field ${name}`);
    // Renderers without draggable points only allow an empty move list.
    if (typeof child.items === 'object' && 'not' in child.items) return [];
    return [field(name, child, schema.required?.includes(name) ?? false)];
  });
}

/** Generate the form from the same shapes used to validate the JSON and the island props. */
function field(name: string, schema: Schema, required: boolean): Field {
  const label = simLabels[name] ?? name.replace(/^initial/, 'ערך התחלתי ').replace(/^show/, 'הצגת ');
  const base = { name, label, required };
  if (schema.enum) return { ...base, widget: 'select', options: schema.enum.map((value) => ({ label: String(value), value: value as number | string })) };
  switch (schema.type) {
    case 'boolean':
      // An unset flag uses the renderer default, which may depend on another setting.
      return { ...base, widget: 'select', options: [{ label: 'כן', value: true }, { label: 'לא', value: false }] };
    case 'string': return { ...base, widget: 'string' };
    case 'number':
    case 'integer': return { ...base, widget: 'number', value_type: schema.type === 'integer' ? 'int' : 'float', min: schema.minimum, max: schema.maximum };
    case 'object': return { ...base, widget: 'object', fields: subfields(schema), collapsed: true };
    case 'array': {
      // All tuples in the renderer contracts are homogeneous (coordinates, cells, vertices).
      const item = schema.prefixItems?.[0] ?? schema.items;
      if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error(`Unsupported array ${name}`);
      if (item.enum) return { ...base, widget: 'select', multiple: true, options: item.enum.map(String) };
      return { ...base, widget: 'list', min: schema.minItems, max: schema.maxItems, field: field('value', item, true) };
    }
    default: throw new Error(`Unsupported simulation field ${name}`);
  }
}

export function simCollections(_titles: Record<string, string>): Collection[] {
  const topics = ALL_TOPICS.map((t) => ({ label: t.title, value: t.id }));
  return [{
    name: 'simulations', label: 'סימולציות', icon: 'animation',
    files: simulations.map(({ name, title }) => ({
      name, label: `${title} (${name})`, file: `src/data/simulations/${name}.json`, format: 'json',
      fields: [
        { name: 'version', widget: 'hidden', default: 1 },
        { name: 'topic', label: 'נושא', widget: 'select', options: topics },
        { name: 'title', label: 'כותרת בגלריה', widget: 'string' },
        { name: 'tryIt', label: 'מה לנסות', widget: 'text' },
        { name: 'notice', label: 'למה לשים לב', widget: 'text' },
        { name: 'presets', label: 'הגדרות לשילוב בשיעור', widget: 'list', required: false, summary: '{{label}} ({{id}})', fields: [
          { name: 'id', label: 'מזהה קבוע', widget: 'string', pattern: ['^[a-z0-9]+(?:-[a-z0-9]+)*$', 'אותיות קטנות באנגלית, ספרות ומקפים'] },
          { name: 'label', label: 'שם בתפריט', widget: 'string' },
          { name: 'hide', label: 'להסתיר לגמרי', widget: 'select', multiple: true, required: false,
            options: filterNames.map((value) => ({ value, label: simLabels[value]! })) },
          { name: 'props', label: 'הגדרות', widget: 'object', required: false, fields: subfields(z.toJSONSchema(SIM_OPTIONS[name])),
            hint: 'שדה ריק משאיר את ברירת המחדל. כדי להסתיר את כל הפקדים, למשל, בחרו פקדים בשדה ההסתרה.' },
        ] },
      ],
    })),
  }];
}
