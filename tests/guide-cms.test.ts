import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { guideCollections, guideErrors } from '../src/cms/guides';
import { guideSchema } from '../src/data/interactive/schema';
import { decodeGuide } from '../src/data/interactive/decode';
import { activities, GUIDED_IDS, hasGuided } from '../src/lib/interactive';
import { initial } from '../src/lib/interactive-logic';
import exampleBehaviors from '../src/data/interactive/sequences/01-basics/03-two-terms';

const read = (unit: string) => JSON.parse(readFileSync('src/data/guides/' + unit + '.json', 'utf8'));
const sample = () => guideSchema.parse(read('sequences/01-basics/03-two-terms'));

// Simulate a structured save by retaining only fields that are reachable through the selected
// Sveltia variants. This catches missing subfields, wrong discriminator keys and lost arrays.
interface Form {
  name: string; widget?: string; typeKey?: string; types?: Form[]; field?: Form; fields?: Form[];
}
function throughForm(field: Form, value: unknown): unknown {
  if (Array.isArray(value)) return value.map(v => throughForm(field.field ?? field, v));
  if (typeof value !== 'object' || !value) return value;
  const obj = value as Record<string, unknown>;
  const key = field.typeKey;
  const selected = key ? field.types!.find(t => t.name === obj[key]) : field;
  if (!selected?.fields) throw new Error('No form for ' + field.name + ' ' + (key ? obj[key] : ''));
  const output: Record<string, unknown> = key ? { [key]: obj[key] } : {};
  for (const f of selected.fields) if (Object.hasOwn(obj, f.name)) output[f.name] = throughForm(f, obj[f.name]);
  return output;
}

describe('guided lesson authoring', () => {
  it('selects previews by stable slot without changing what is taught or graded', () => {
    const record = guideSchema.parse(read('complex/02-gauss-plane/01-points-and-vectors'));
    const [a, b] = record.steps.filter(s => s.kind === 'manipulate');
    const previews = () => activities(decodeGuide(guideSchema.parse(record)));
    expect(previews().first.slot).toBe(1);
    b.preview = 'featured';
    b.previewText = 'גררו את הנקודה.';
    expect(throughForm(guideCollections({})[0] as Form, record)).toEqual(record);
    expect(previews().first.slot).toBe(4);
    expect(previews().first.step.previewText).toBe(b.previewText);
    expect(previews().first.step.text).toBe(b.text);
    a.preview = 'featured';
    expect(guideErrors('guides', record)).not.toEqual([]);
    a.preview = 'guidedOnly';
    expect(previews().items.map(p => p.slot)).toEqual([4]);
    b.preview = 'guidedOnly';
    expect(previews().first).toBeUndefined();
    const guide = decodeGuide(record);
    expect(guide.steps.map(s => s.kind)).toEqual(record.steps.map(s => s.kind));
    for (const s of guide.steps) if (s.kind === 'manipulate') expect(s.goal(s.solution)).toBe(true);
  });

  it('keeps the standalone lab outside saved slots and validates its math', () => {
    const source = guideSchema.parse(read('sequences/01-basics/04-system'));
    const guide = decodeGuide(source);
    const { first } = activities(guide);
    expect(first.slot).toBe('lab');
    expect(guide.steps).toHaveLength(source.steps.length);
    expect(first.step.goal({ t: 3, q: 2 })).toBe(true);
    expect(first.step.goal({ t: 4, q: 2 })).toBe(false);
    expect(first.step.widget.read?.({ t: 3, q: 2 })).toContain('$a_1+a_2 = 9$');
    const readings = first.step.widget.read!({ t: 3, q: 2 });
    expect(readings[0]).toBe('$a_1 = 3$');
    const stats = decodeGuide(guideSchema.parse(read('g10-statistics/01-data/05-combined'))).lab!;
    expect(stats.widget.read!({ t: 6 }).at(-1)).toBe('שכיחות מצטברת עד $80$ · $9$');
    source.lab!.residual = 'missing+1';
    expect(guideSchema.safeParse(source).success).toBe(false);
    source.lab!.residual = '0';
    expect(guideSchema.safeParse(source).success).toBe(false);
  });

  it('retains every authored field and variant in the CMS, including grade 9', () => {
    const form = guideCollections({})[0] as Form;
    expect(GUIDED_IDS.some(id => id.startsWith('g9-'))).toBe(true);
    for (const unit of GUIDED_IDS) {
      const record = read(unit);
      expect(guideErrors(form.name, record), unit).toEqual([]);
      expect(record.unit, unit).toBe(unit);
      expect(throughForm(form, record), unit).toEqual(record);
    }
  }, 30000);

  it('does not leave behaviors detached from their unit', () => {
    const paths = Object.keys(import.meta.glob('../src/data/interactive/*/*/*.ts'));
    expect(paths.filter(path => !hasGuided(path.slice('../src/data/interactive/'.length, -3)))).toEqual([]);
  });

  it('carries author edits through to the player without replacing the live math', () => {
    const record = sample();
    const step = record.steps.find(s => s.kind === 'manipulate')!;
    step.text = 'בדקו מה קרה למנה.';
    step.help.nudge = 'שימו לב לסימן';
    step.widget.params[0].init = 0.5;
    step.goal = { kind: 'all', tests: [{ param: 'q', op: 'gt', value: 2 }] };
    step.widget.params[0].target = 3;
    step.near = [{ say: 'נסו שוב' }];
    const guide = decodeGuide(guideSchema.parse(record), exampleBehaviors);
    const live = guide.steps.find(s => s.kind === 'manipulate')!;
    expect(live.text).toBe(step.text);
    expect(live.help.nudge).toBe(step.help.nudge);
    const state = initial(live.widget.params);
    expect(state).toEqual({ q: 0.5 });
    expect(live.widget.draw(state)).not.toEqual(live.widget.draw(live.solution));
    expect(live.goal(state)).toBe(false);
    expect(live.goal(live.solution)).toBe(true);
    expect(live.near.find(n => n.when(state))?.say).toBe('נסו שוב');
  });

  it('protects progress, validates solution witnesses and refuses unbound or inherited callbacks', () => {
    const record = sample();
    expect(guideErrors('other', {})).toEqual([]);
    const step = record.steps.find(s => s.kind === 'manipulate')!;
    step.slot += 1;
    expect(guideErrors('guides', record)).not.toEqual([]);
    step.slot -= 1;
    const param = step.widget.params[0];
    const target = param.target;
    param.target = param.init;
    expect(guideErrors('guides', record)).not.toEqual([]);
    param.target = target;
    step.widget.draw = 'constructor';
    expect(() => decodeGuide(record, exampleBehaviors)).toThrow('missing draw');
    step.widget.draw = '(s) => []';
    expect(guideErrors('guides', record)).not.toEqual([]);
  });
});
