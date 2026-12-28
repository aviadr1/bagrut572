import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { examCollections, examErrors } from '../src/cms/exams';
import { entryErrors } from '../src/cms/entry-errors';
import { REAL_QUESTIONS } from '../src/data/exam-questions';
import { OTHER_QUESTIONS } from '../src/data/exam-questions-other';
import { BAGRUT_LINKS } from '../src/lib/bagrut-links';
import { OVAD_QUESTION_VIDEOS, OVAD_SITTING_PLAYLISTS } from '../src/data/ovad-bagrut';
import { BAGRUT_SOLUTIONS } from '../src/data/bagrut-solutions';
import { LESSON_LINKS } from '../src/data/melumad';
import { MOCKS } from '../src/data/mocks';
import { MOCK_EXAMS } from '../src/data/mock-exams';
import { CLASS_TESTS } from '../src/data/class-tests';
import { partKey } from '../src/components/practice/examState';
import { mockExamSchema } from '../src/data/exam-catalog/authored';
import { archiveAnswer } from '../src/data/exam-catalog/papers';
import { resourceById } from '../src/data/resources';
import mocks from '../src/data/exam-catalog/mock-exams.json';
import papers from '../src/data/exam-catalog/sittings.json';
import before from './exam-identities.json';

type Control = {
  name: string; widget: string; field?: Control; fields?: Control[];
  typeKey?: string; types?: Control[]; options?: (string | { value: string })[];
  multiple?: boolean; required?: boolean;
};
type Row = Record<string, unknown>;

// Check the storage type too. In particular, decimal strings must never pass
// through a number widget, and the exam year/code are identifiers, not scores.
function checkControls(data: Row, fields: Control[], path: string) {
  for (const [key, value] of Object.entries(data)) {
    const control = fields.find(f => f.name === key);
    const at = path + '.' + key;
    if (!control) throw new Error('Missing control for ' + at);
    if (Array.isArray(value) !== (control.widget === 'list' || !!control.multiple)) throw new Error('Wrong arity for ' + at);
    const field = control.field ?? control;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item && typeof item === 'object') {
        const { [field.typeKey ?? 'type']: variant, ...rest } = item;
        const children = field.types ? field.types.find(t => t.name === variant)?.fields : field.fields;
        if (!children) throw new Error('Unknown variant for ' + at);
        checkControls(field.types ? rest : item, children, at);
      } else {
        const expected = ['number', 'boolean'].includes(field.widget) ? field.widget : 'string';
        if (typeof item !== expected) throw new Error(at + ' should use ' + typeof item);
        if (field.options && !field.options.some(o => (typeof o === 'string' ? o : o.value) === item)) throw new Error('Missing option for ' + at + ': ' + item);
      }
    }
  }
}

describe('typed exam editor', () => {
  it('maps every file and nested property to a compatible CMS control and validates all entries', () => {
    const ids = readdirSync('src/content/lessons', { recursive: true, encoding: 'utf8' })
      .filter(name => name.endsWith('.mdx')).map(name => name.replaceAll('\\', '/').slice(0, -4));
    const files = new Set<string>();
    for (const collection of examCollections(Object.fromEntries(ids.map(id => [id, id])))) {
      for (const form of 'files' in collection ? collection.files : [collection]) {
        if (!('file' in form && form.file && form.fields)) throw new Error('Missing file form');
        files.add(form.file);
        const data = JSON.parse(readFileSync(form.file, 'utf8'));
        for (const row of Array.isArray(data) ? data : [data]) {
          expect(entryErrors(row, collection.name, row.id ?? '', form.name), form.file).toEqual({});
          checkControls(row, form.fields as Control[], form.file);
        }
      }
    }
    const dir = 'src/data/exam-catalog/';
    expect([...files].sort()).toEqual(readdirSync(dir).filter(f => f.endsWith('.json')).map(f => dir + f).sort());
  });

  it('rejects invalid URLs, missing answer pages, extra properties and shifted progress slots', () => {
    const paper = papers[0]!;
    for (const invalid of [{ solution: 'javascript:alert(1)' }, { answerId: undefined }, { answerId: 'answers-572-2023-1' }, { oldUrl: true }, { paperId: 'wrong' }])
      expect(examErrors('exam-sittings', { ...paper, ...invalid }).length).toBeGreaterThan(0);
    const changed = structuredClone(mocks[0]!);
    changed.questions[0]!.parts[0]!.points = '99';
    expect(examErrors('exam-mock-exams', changed).join()).toContain('100 points');
    changed.questions[0]!.parts.reverse();
    expect(examErrors('exam-mock-exams', changed).join()).toContain('slots');
  });

  it('keeps all scoring, feedback and graph data when a title changes', () => {
    for (const [i, raw] of mocks.entries()) {
      const title = raw.title + ' (עדכון)';
      expect(mockExamSchema.parse(JSON.parse(JSON.stringify({ ...raw, title })))).toEqual({ ...MOCK_EXAMS[i], title });
    }
  });
});

// Captured from the published adapters before migration. New records may be added.
describe('exam identifiers and saved progress', () => {
  it('retains all 46 archive papers and their answer links, including the shared July 2023 solution', () => {
    for (const [key, answer] of Object.entries(before.archive)) {
      expect(resourceById('paper-' + key, 'exam')).toBeDefined();
      if (answer) expect(archiveAnswer(key)?.id).toBe(answer);
    }
  });
  it('resolves every original question, video, full solution and lesson placement', () => {
    const legacy = new Set([...REAL_QUESTIONS, ...OTHER_QUESTIONS].map(q => q.id));
    const links = new Set(BAGRUT_LINKS.map(q => q.id));
    for (const [sitting, numbers] of Object.entries(before.questions)) for (const n of numbers) {
      expect(legacy.has(sitting + '-' + n)).toBe(true);
      if (/^(572|582)-/.test(sitting)) expect(links.has(sitting + '-q' + n)).toBe(true);
    }
    for (const key of before.videos) expect(OVAD_QUESTION_VIDEOS[key]).toBeTruthy();
    for (const key of before.playlists) expect(OVAD_SITTING_PLAYLISTS[key]).toBeTruthy();
    for (const key of before.solutions) expect(BAGRUT_SOLUTIONS[key]?.id).toBe(key);
    for (const [lesson, count] of Object.entries(before.lessons)) expect(LESSON_LINKS[lesson]?.length).toBeGreaterThanOrEqual(count);
    for (const [id, numbers] of Object.entries(before.external))
      expect(MOCKS.find(m => m.id === id)?.questions.map(q => q.n)).toEqual(expect.arrayContaining(numbers));
  });

  it('retains saved exam IDs and every zero-based answer key', () => {
    const exams = [...MOCK_EXAMS, ...CLASS_TESTS];
    for (const [id, counts] of Object.entries(before.scores)) {
      const test = exams.find(e => e.id === id)!;
      counts.forEach((count, i) => {
        const q = test.questions[i]!;
        expect(q.id).toBe(id + '-q' + (i + 1));
        expect(q.parts.map((_, j) => partKey(q, j))).toEqual(Array.from({ length: count }, (_, j) => (i + 1) + '-' + j));
      });
    }
  });
});
