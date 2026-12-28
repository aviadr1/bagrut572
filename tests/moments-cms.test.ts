import { describe, expect, it } from 'vitest';
import { momentCollections, momentErrors } from '../src/cms/moments';
import { formulaErrors } from '../src/cms/body';
import { bindMoment } from '../src/data/moments/read';
import { momentSchema } from '../src/data/moments/schema';
import activity from '../src/data/moments/complex-sequences/SortFacts.json';

const records = import.meta.glob('../src/data/moments/*/*.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('../src/components/ideas/*/[A-Z]*.tsx', { eager: true, query: '?raw', import: 'default' });

describe('interactive idea content', () => {
  it('every activity has one binding to a local record, including alternate modes', () => {
    const imports = Object.entries(sources).flatMap(([path, src]) => {
      const ids = [...src.matchAll(/import \w+ from '\.\.\/\.\.\/\.\.\/data\/moments\/([^']+)\.json'/g)].map(m => m[1]);
      expect(ids.length, path).toBeGreaterThan(0);
      return ids;
    });
    const ids = Object.entries(records).map(([path, raw]) => {
      const row = momentSchema.parse(raw);
      expect(path).toBe('../src/data/moments/' + row.id + '.json');
      expect(row).toEqual(raw);
      expect(momentErrors('moments', row), row.id).toEqual([]);
      const prose = [row.title, row.instructions, row.question, ...row.options.map(o => o.label),
        row.caption ?? '', ...row.headers ?? [], ...(row.cases ?? []).flatMap(c => [c.text, c.summary, c.explanation ?? ''])];
      for (const t of prose) if (t.includes('$')) expect(formulaErrors(t), row.id + ' ' + t).toEqual([]);
      return row.id;
    });
    expect(ids.sort()).toEqual(imports.sort());
    expect(momentCollections({})[0]).toMatchObject({ name: 'moments', create: false, delete: false });
  });

  it('keeps published guess IDs and table columns paired with their own labels', () => {
    const read = (v: typeof activity) => bindMoment(v, activity.id, ['size', 'turn', 'both'], 3);
    const changed = structuredClone(activity);
    changed.options[0]!.label = 'עריכה של האפשרות הראשונה';
    expect(read(changed).options[0]).toEqual(['size', changed.options[0]!.label]);
    expect(() => read({ ...changed, options: [...changed.options].reverse() })).toThrow(/guess/);
    expect(() => read({ ...changed, headers: ['a'] })).toThrow(/interactive/);
    for (const diff of [
      { question: 'Missing placeholder' }, { instructions: '{{value}}' }, { title: ' ' },
      { options: [changed.options[0], changed.options[0]] }, { version: 2 }, { unknown: true },
      { cases: [...changed.cases].reverse() }, { cases: [] }, { caption: undefined },
    ]) expect(momentErrors('moments', { ...changed, ...diff }).length).toBeGreaterThan(0);
  });
});
