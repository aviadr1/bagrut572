import type { Collection, Field } from '@sveltia/cms';
import { copyContract, simCopySchema, slots } from '../data/sim-copy/schema';
import { simulations } from '../lib/plot/registry';

/** Only the admin bundles the set of forms. Each student island imports its own
 * JSON and uses statically checked property accesses for its exact variants. */
const files = import.meta.glob('../data/sim-copy/*.json', { eager: true, import: 'default' });
const records = [...simulations, { name: 'shared', title: 'משוב ופקדים משותפים' }].map(({ name, title }) => {
  const file = 'src/data/sim-copy/' + name + '.json';
  const data = simCopySchema.parse(files['../data/sim-copy/' + name + '.json']);
  return { name, title, file, data, contract: copyContract(data) };
});
if (records.length !== Object.keys(files).length) throw new Error('Unexpected simulation text file');

const labels: Record<string, string> = {
  opening: 'פתיחה', title: 'כותרת', ask: 'שאלה', why: 'הסבר', text: 'טענה', chip: 'תיאור קצר',
  def: 'נתונים', hint: 'רמז', tasks: 'משימות', goals: 'יעדים', quiz: 'שאלת בחירה', readouts: 'הסברים ותוצאות',
  diagram: 'תיאורי השרטוט', controls: 'פקדים', plot: 'גרף', scene: 'תיאור התמונה', handle: 'נקודת גרירה',
  slider: 'מחוון', pick: 'בחירה', button: 'כפתור', row: 'קבוצת כפתורים', check: 'סימון', presets: 'דוגמה',
  shows: 'מצב תצוגה', options: 'אפשרות', line: 'שורה', kind: 'סוג', item: 'פריט', list: 'רשימה',
  answers: 'תוויות תשובות', scenes: 'תרחישים', loci: 'מקומות גאומטריים', note: 'הסבר', q: 'גודל נמדד',
  what: 'תיאור המחוון', read: 'תוצאה', frame: 'תיאור השרטוט', label: 'תווית', name: 'שם', draw: 'כיתוב בשרטוט',
};
function field(name: string, value: string | object): Field {
  const label = name.replace(/^[a-zA-Z]+/, key => labels[key] ?? key).replace(/_/g, ' ').replace(/(\d+)$/, ' $1');
  if (typeof value === 'string') {
    const tokens = slots(value);
    return {
      name, label, widget: 'text',
      ...(tokens.length && { hint: 'במקום הסימונים יוצגו נתונים חיים. השאירו כל סימון פעם אחת בלבד. ' + tokens.join(' ') }),
    };
  }
  const summary = Object.entries(value).find(([key]) => ['ask', 'def', 'text', 'chip', 'title', 'why'].includes(key))?.[1];
  const caption = typeof summary === 'string' ? summary.slice(0, 55) + (summary.length > 55 ? '…' : '') : '';
  return { name, label: caption ? label + ' · ' + caption : label, widget: 'object', collapsed: true,
    fields: Object.entries(value).map(([key, child]) => field(key, child)) };
}

export function simCopyCollections(_titles: Record<string, string>): Collection[] {
  return [{
    name: 'sim-copy', label: 'משימות והסברים בסימולציות', icon: 'quiz',
    files: records.map(({ name, title, file, data }) => ({
      name, label: title + ' (' + name + ')', file, format: 'json',
      fields: Object.entries(data).map(([key, group]) => field(key, group)),
    })),
  }];
}

export function simCopyErrors(collection: string, data: unknown, file?: string): string[] {
  if (collection !== 'sim-copy') return [];
  const renderer = records.find(r => r.name === file);
  if (!renderer) return ['סימולציה לא מוכרת'];
  const result = renderer.contract.safeParse(data);
  return result.success ? [] : result.error.issues.map(i => i.path.join('.') + ': ' + i.message);
}
