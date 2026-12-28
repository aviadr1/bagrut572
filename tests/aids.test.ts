import { existsSync, readFileSync, readdirSync } from 'node:fs';
import type { FieldListItem } from '@sveltia/cms';
import { parse, stringify } from 'yaml';
import { describe, expect, it } from 'vitest';
import { aidCollections, aidErrors } from '../src/cms/aids';
import { formulaErrors } from '../src/cms/body';
import { ALL_TOPICS, type TopicId } from '../src/data/curriculum';
import { formulaFile, motivationFile, sheetFile, triageFile } from '../src/data/aids/schema';
import { readAids } from '../src/data/aids/read';
import { FORMULAS } from '../src/data/formulas';
import { SHEET_EXTRAS } from '../src/data/sheets';
import { TRIAGE_ITEMS } from '../src/data/triage';
import { loadTriage } from '../src/data/triage-load';
import { triageItems } from '../src/data/triage-record';
import { pageOf, resolveFormula, type FormulaPage } from '../src/components/formulas/pages';

/** A nested field that is absent from a form can be lost on the next save. */
function checkFields(fields: FieldListItem[], data: Record<string, unknown>, path: string) {
  for (const [key, value] of Object.entries(data)) {
    const field = fields.find((f) => 'name' in f && f.name === key);
    if (!field || !('widget' in field)) throw new Error(`Missing field ${path}.${key}`);
    if (field.widget === 'select' && 'options' in field && Array.isArray(field.options)) {
      const values = field.options.map((o) => typeof o === 'string' ? o : o.value);
      if (!values.includes(value)) throw new Error(`Missing selection ${path}.${key}: ${value}`);
    }
    if (Array.isArray(value) && 'fields' in field && Array.isArray(field.fields)) {
      for (const child of value) checkFields(field.fields, child, path + '.' + key);
    }
  }
}

describe('teaching aids', () => {
  it('offers every family for every topic with lossless structured storage', () => {
    const lessons = readdirSync('src/content/lessons', { recursive: true, encoding: 'utf8' })
      .filter((p) => p.endsWith('.mdx')).map((p) => p.replaceAll('\\', '/').slice(0, -4));
    const collections = aidCollections(Object.fromEntries(lessons.map((id) => [id, id])));
    expect(collections).toHaveLength(4);
    for (const collection of collections) {
      expect(collection.files).toHaveLength(ALL_TOPICS.length);
      for (const { file, fields } of collection.files) {
        const raw = readFileSync(file, 'utf8');
        const data = file.endsWith('.json') ? JSON.parse(raw) : parse(raw);
        checkFields(fields!, data, file);
        expect(aidErrors(collection.name, data), file).toEqual([]);
        expect(parse(stringify(data)), file).toStrictEqual(data);
        expect(fields?.map((f) => 'name' in f && f.name).sort(), file).toEqual(Object.keys(data).sort());
      }
    }
  });
  it('keeps lesson and unit links resolvable and printable math renderable', () => {
    for (const group of FORMULAS) for (const formula of group.items) {
      expect(existsSync(`src/content/lessons/${formula.link}.mdx`), formula.id).toBe(true);
    }
    for (const { id } of ALL_TOPICS) {
      const sheet = SHEET_EXTRAS[id]!;
      const cells = sheet.triage.flatMap((row) => [row.see, row.tool]);
      expect([...cells, ...sheet.mistakes].flatMap(formulaErrors), id).toEqual([]);
    }
  });
  it('retains old proof URLs after a display title edit and rejects cross-course links', () => {
    const page = { id: 'growth-model', data: { unit: 'growth/01-models/01-model', formulas: ['המודל'] } } as FormulaPage;
    const formula = resolveFormula('f-growth-01', 'growth');
    const original = formula.title;
    try {
      formula.title = 'כותרת חדשה';
      expect(resolveFormula('המודל', 'growth')).toBe(formula);
      expect(pageOf([page], formula.id, 'growth')?.id).toBe(page.id);
      expect(pageOf([page], formula.title, 'growth')?.id).toBe(page.id);
      expect(() => resolveFormula(formula.id, 'g9-geometry')).toThrow(/Unknown formula/);
    } finally {
      formula.title = original;
    }
  });
  it('keeps the eager order and exact question data for mixed, duplicate and empty selections', async () => {
    const topics = ALL_TOPICS.map(({ id }) => id).reverse();
    const selections: TopicId[][] = [topics, [], ['g9-graphs', 'growth', 'g10-trig', 'growth'], ...topics.map((id) => [id])];
    for (const selected of selections) {
      expect(await loadTriage(selected)).toStrictEqual(TRIAGE_ITEMS.filter((q) => selected.includes(q.topic)));
    }
  });
  it('keeps the answer attached to its option after reordering', () => {
    const data = triageFile.parse(JSON.parse(readFileSync('src/data/aids/triage/growth.json', 'utf8')));
    const question = data.items[0]!;
    const answer = question.options.find((o) => o.id === question.correct)!;
    question.options.reverse();
    const result = triageItems({ topic: 'growth', data: triageFile.parse(data) })[0]!;
    expect(result.options[result.correct]).toBe(answer.text);
    question.options[0]!.id = question.options[1]!.id;
    expect(triageFile.safeParse(data).success).toBe(false);
  });
  it('rejects malformed edits without dropping legitimate false and empty values', () => {
    const data = parse(readFileSync('src/data/aids/formulas/growth.yaml', 'utf8'));
    data.groups[0].items[0].official = false;
    expect(formulaFile.parse(data)).toStrictEqual(data);
    const broken = structuredClone(data);
    broken.groups[0].items[0].tex = '\\frac{';
    expect(aidErrors('aids-formulas', broken)).toHaveLength(1);
    data.groups[0].items[0].offical = true;
    expect(formulaFile.safeParse(data).success).toBe(false);
    const empty = { version: 1, triage: [], mistakes: [] };
    expect(sheetFile.parse(empty)).toStrictEqual(empty);
    expect(sheetFile.safeParse({ ...empty, version: 2 }).success).toBe(false);
    expect(sheetFile.safeParse({ ...empty, triage: [{ see: 'x' }] }).success).toBe(false);
    const swapped = { version: 1, order: 1, entries: [{ unit: 'growth/01-models/01-model', text: 'x' }] };
    expect(() => readAids({ 'complex.yaml': stringify(swapped) }, motivationFile, (f) => f.entries.map((e) => e.unit)))
      .toThrow(/unknown lesson/);
  });
});
