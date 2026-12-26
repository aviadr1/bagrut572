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

/** Hebrew names for the insert menu. A simulation without a name here appears under its component name. */
export const SIM_LABELS: Record<string, string> = {
  AreaIntegral: 'שטח ואינטגרל', ComplexMultiply: 'כפל מרוכבים', ComplexSumPath: 'סכום מרוכבים כמסלול', ConicExplorer: 'חתכי חרוט',
  DeMoivre: 'משפט דה־מואבר', DerivativeLink: 'פונקציה ונגזרתה', DotProduct: 'מכפלה סקלרית', ExpLogGraph: 'גרף מעריכי ולוגריתמי',
  GaussPlane: 'מישור גאוס', GeometricBars: 'סדרה הנדסית בעמודות', GeometricSpiral: 'ספירלה הנדסית', GrowthDecay: 'גדילה ודעיכה',
  InfiniteSquares: 'טור אינסופי בריבועים', LociExplorer: 'מקומות גאומטריים במישור גאוס', LocusBuilder: 'בניית מקום גאומטרי',
  PlaneLine3D: 'ישר ומישור במרחב', RootsOfUnity: 'שורשי יחידה', SolidAngles: 'זוויות בגופים', TransformLab: 'טרנספורמציות', VectorAdd3D: 'חיבור וקטורים במרחב',
};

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

/** <Sim name="GaussPlane" />: one component with a list of names. The older form <GaussPlane client:visible /> keeps working. */
export function simComponent(names: string[]): Definition {
  const labelOf = (name: string) => SIM_LABELS[name] ?? name;
  return {
    id: 'sim', label: 'סימולציה', icon: 'animation', summary: '{{name}}',
    jsx: { name: 'Sim', import: `import Sim from '${FROM_LESSON}/Sim.astro';` },
    fields: [{ name: 'name', label: 'איזו סימולציה', widget: 'select', options: names.map((value) => ({ value, label: labelOf(value) })) }],
    toPreview: ({ name = '' }: Record<string, string>) => {
      const p = document.createElement('p');
      p.className = 'cms-sim';
      p.textContent = `סימולציה: ${labelOf(name)}`;
      return p;
    },
  } as Definition;
}
