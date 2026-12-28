import { simulations, resolveSimulation } from '../lib/plot/registry';
import { filterNames } from '../lib/plot/simulation-options';
import { simLabels } from './simulations';
import type CMS from '@sveltia/cms';
type Definition = Parameters<typeof CMS.registerEditorComponent>[0];

/** The ~ alias (tsconfig.json) works in lesson and unit files, which sit at different depths. */
const FROM_LESSON = '~/components';

/** The blocks of src/components/lesson/ that an editor can insert. The key is the component name. */
export const BLOCKS: Record<string, { label: string; icon: string }> = {
  Definition: { label: 'הגדרה', icon: 'menu_book' },
  Theorem: { label: 'משפט', icon: 'function' },
  Example: { label: 'דוגמה', icon: 'edit_note' },
  Steps: { label: 'שלבי פתרון', icon: 'format_list_numbered' },
  Mistake: { label: 'טעות נפוצה', icon: 'error' },
  ExamTip: { label: 'טיפ לבחינה', icon: 'school' },
  Callout: { label: 'הערה', icon: 'campaign' },
  Reveal: { label: 'תוכן נפתח (פתרון)', icon: 'expand_content' },
};

export const SIM_LABELS: Record<string, string> = Object.fromEntries(simulations.map((s) => [s.name, s.title]));

export function blockComponents(render: typeof CMS.renderRichText): Definition[] {
  return Object.entries(BLOCKS).map(([name, { label, icon }]) => ({
    id: `block-${name.toLowerCase()}`, label, icon, collapsed: false, summary: '{{title}}',
    jsx: { name, import: `import ${name} from '${FROM_LESSON}/lesson/${name}.astro';` },
    fields: [
      { name: 'title', label: 'כותרת', widget: 'string', required: false },
      { name: 'children', label: 'תוכן', widget: 'richtext', math: true, format: 'mdx' },
    ],
    toPreview: ({ title = '', children = '' }: Record<string, string>) => {
      const box = document.createElement('section');
      box.className = 'cms-block';
      const head = document.createElement('strong');
      head.textContent = title ? `${label}: ${title}` : label;
      const body = document.createElement('div');
      render(body, children, { fieldConfig: { format: 'mdx', math: true } });
      box.append(head, body);
      return box;
    },
  }) as Definition);
}

/** Keep JSX attributes literal. Presets carry nested, typed values such as a polar ratio. */
export function simComponent(names: string[]): Definition {
  const labelOf = (name: string) => SIM_LABELS[name] ?? name;
  const presets = simulations.flatMap((sim) => sim.presets.map((p) => ({
    value: sim.name + '/' + p.id, label: sim.title + ' · ' + p.label,
  })));
  return {
    id: 'sim', label: 'סימולציה', icon: 'animation', summary: '{{name}} {{preset}}',
    jsx: { name: 'Sim', import: `import Sim from '${FROM_LESSON}/Sim.astro';` },
    fields: [
      { name: 'name', label: 'איזו סימולציה', widget: 'select', options: names.map((value) => ({ value, label: labelOf(value) })) },
      { name: 'version', label: 'גרסה', widget: 'select', options: ['1'], default: '1' },
      ...(presets.length ? [{ name: 'preset', label: 'הגדרות שמורות לסימולציה שנבחרה', widget: 'select', options: presets, required: false }] : []),
      ...['ask', 'challenge', 'answer'].map((name) => ({ name, label: simLabels[name], widget: 'string', required: false })),
      ...filterNames.map((name) => ({
        name, label: simLabels[name], widget: 'string', required: false,
        hint: (name === 'lines' || name === 'tasks' ? 'מספרים מ־1' : 'מזהים') + ' מופרדים בפסיקים. כדי להסתיר הכול כתבו none. שדה ריק משאיר את ברירת המחדל.',
      })),
    ],
    toPreview: (data: Record<string, string>) => {
      const p = document.createElement('p');
      p.className = 'cms-sim';
      try {
        const { name, props } = resolveSimulation(data);
        p.textContent = [labelOf(name), props.ask, props.challenge, props.answer].filter(Boolean).join(' · ');
      } catch (error) {
        p.textContent = `בדקו את הגדרות הסימולציה: ${error}`;
      }
      return p;
    },
  } as Definition;
}
