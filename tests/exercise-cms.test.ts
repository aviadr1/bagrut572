import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { describe, expect, it } from 'vitest';
import { exerciseCollections, exerciseErrors } from '../src/cms/exercises';
import { EXERCISES } from '../src/data/exercises';
import { exerciseSchema, parseBank } from '../src/data/exercises/schema';
import { decodeExercise, encodeExercise, isDrill, type StoredExercise } from '../src/data/exercises/wire';

// A valid JSON property with no corresponding form control is at risk on the next CMS save.
type Control = { name: string; typeKey?: string; types?: Control[]; fields?: Control[] };
function missingFields(record: Record<string, unknown>, fields: Control[], path: string, missing: Set<string>) {
  for (const [key, value] of Object.entries(record)) {
    const field = fields.find(f => f.name === key);
    if (!field) { missing.add(path + '.' + key); continue; }
    for (const row of Array.isArray(value) ? value : [value]) {
      if (!row || typeof row !== 'object') continue;
      const { [field.typeKey ?? 'type']: variant, ...rest } = row;
      const children = field.types ? field.types.find(t => t.name === variant)?.fields : field.fields;
      missingFields(field.types ? rest : row, children ?? [], path + '.' + key, missing);
    }
  }
}

describe('exercise authoring', () => {
  it('covers every authored field, variant and unit, and round-trips all bank data in order', () => {
    const titles = Object.fromEntries(EXERCISES.map(e => [e.unit!, e.unit!]));
    const collections = exerciseCollections(titles);
    const missing = new Set<string>();
    expect(collections).toHaveLength(new Set(EXERCISES.map(e => e.topic)).size);
    for (const collection of collections) {
      if (!('file' in collection && collection.file && collection.fields)) throw new Error('Missing bank');
      const records: StoredExercise[] = JSON.parse(readFileSync(collection.file, 'utf8'));
      const selector = collection.fields.find(f => 'name' in f && f.name === 'unit');
      if (!selector || !('widget' in selector) || selector.widget !== 'select') throw new Error('Missing unit selector');
      const units = new Set(selector.options.map((o: { value: string }) => o.value));
      for (const e of records) {
        if (!units.has(e.unit)) missing.add(e.unit);
        missingFields(e, collection.fields as Control[], collection.name, missing);
        if (!isDeepStrictEqual(encodeExercise(decodeExercise(e)), e)) throw new Error('Round-trip failed for ' + e.id);
      }
    }
    expect([...missing]).toEqual([]);
  });

  const original = encodeExercise(EXERCISES.find(e => !isDrill(e) && e.parts.length === 2 && !e.from)!);
  const collection = 'exercises-' + original.unit.split('/')[0];
  it('preserves full-precision answers, signed zero, hints, plots and solution-only figures after edits', () => {
    const changed = structuredClone(original);
    const p = changed.parts[0];
    p.answer = { kind: 'complex', re: '1.0000000000000002', im: '-0', display: '1' };
    p.hints = ['שינוי של רמז'];
    p.solutionFigure = { kind: 'plot', alt: 'נקודה', x: [-1, 1], y: [-1, 1], points: [{ at: { x: '-0', y: '0' } }] };
    expect(exerciseErrors(collection, changed)).toEqual([]);
    const published = exerciseSchema.parse(JSON.parse(JSON.stringify(changed)));
    expect(published.parts[0].answer).toMatchObject({ re: 1.0000000000000002, im: -0 });
    expect(published.parts[0].solutionFigure).toMatchObject({ points: [{ at: [-0, 0] }] });
    expect(published.parts[0].hints).toEqual(p.hints);
    expect(encodeExercise(published)).toStrictEqual(changed);
  });

  it('rejects invalid identity, slot order, mismatched answers, broken figures and missing solutions', () => {
    const p = original.parts[0];
    for (const changes of [
      { extra: true }, { parts: [...original.parts].reverse() }, { use: 'quiz' },
      { parts: [{ ...p, answer: { kind: 'number', display: '1', value: '1e900' } }] },
      { parts: [{ ...p, answer: { kind: 'choice', options: ['1', '2'], correct: 2 } }] },
      { parts: [{ ...p, solution: [] }] },
      { figure: { kind: 'solid', alt: 'line', points: [{ name: 'A', x: 1, y: 0, z: 0 }], segments: [{ from: 'A', to: 'B' }] } },
    ]) expect(exerciseErrors(collection, { ...original, ...changes }).length).toBeGreaterThan(0);
    expect(exerciseErrors('exercises-wrong-topic', original).length).toBeGreaterThan(0);
    const topic = original.unit.split('/')[0];
    expect(() => parseBank(topic, [original, original])).toThrow(/Duplicate/);
    expect(() => parseBank(topic, [{ ...original, from: 'missing' }])).toThrow(/source/);
  });
});
