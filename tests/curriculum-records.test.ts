import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { curriculumCollections } from '../src/cms/curriculum';
import { ALL_TOPICS, ALL_LESSONS } from '../src/data/curriculum';
import { COURSES } from '../src/data/courses';
import { LESSON_NEEDS } from '../src/data/lesson-needs';
import { files } from '../src/data/syllabus/files';
import { resolveCurriculum } from '../src/data/syllabus/catalog';
import { curriculumSchema } from '../src/data/syllabus/schema';
import { mapSchema, topicMap } from '../src/data/syllabus/map';

describe('curriculum records', () => {
  it('preserves the public shapes, the lesson catalog and each topic entry point', async () => {
    const overviews = (readdirSync('src/content/lessons', { recursive: true }) as string[])
      .map(p => p.replaceAll('\\', '/')).filter(p => /^[^/]+\/[^/]+\.mdx$/.test(p)).map(p => p.slice(0, -4));
    expect([...ALL_LESSONS].sort()).toEqual(overviews.sort());
    expect(COURSES.map(c => c.id)).toEqual(files.order.courses);
    expect(COURSES.map(c => c.groups.flatMap(g => g.topics))).toEqual(COURSES.map(c => files.courses[c.id].groups.flatMap(g => g.topics)));
    for (const t of ALL_TOPICS) {
      const { version, lessons, ...meta } = files.topics[t.id];
      const expected = { ...meta, lessons: lessons.map(l => l.id) };
      const adapter = await import(`../src/data/topics/${t.id}/topic.ts`);
      expect(adapter.default).toStrictEqual(expected);
      for (const l of lessons) expect(LESSON_NEEDS[l.id]).toEqual('needs' in l ? l.needs : undefined);
    }
  });

  it('resolves edited order, false and nested prerequisites without modifying source records', () => {
    const original = structuredClone(files);
    const edit = curriculumSchema.parse(files);
    edit.order.courses.reverse();
    edit.topics.growth.ready = false;
    edit.topics.growth.lessons[0].needs = ['analytic/01-line-and-circle'];
    const result = resolveCurriculum(edit);
    expect(result.courses.map(c => c.id)).toEqual(edit.order.courses);
    expect(result.topics.find(t => t.id === 'growth')?.ready).toBe(false);
    expect(result.needs['growth/01-models']).toEqual(['analytic/01-line-and-circle']);
    expect(files).toStrictEqual(original);
  });

  it('rejects invalid identity, nested keys, unsafe links, broken year lists and cyclic or dangling prerequisites', () => {
    const invalid: ((f: typeof files) => void)[] = [
      f => { f.order.courses[0] = f.order.courses[1]; },
      f => { f.topics.growth.id = 'complex'; },
      f => { f.topics.growth.lessons[0].id = 'complex/01-algebraic-form'; },
      f => { f.courses['572'].formulaSheet.url = 'javascript:alert(1)'; },
      f => { Object.assign(f.courses['572'].groups[0], { extra: 1 }); },
      f => { f.courses['572'].groups[0].topics.push('growth'); },
      f => { f.courses['g9-a'].year[0].lessons.pop(); },
      f => { f.topics.growth.lessons[0].needs = ['growth/02-missing']; },
      f => { Object.assign(f.topics.analytic.lessons[0], { needs: ['analytic/02-parabola'] }); },
    ];
    for (const change of invalid) {
      const edit = structuredClone(files);
      change(edit);
      expect(curriculumSchema.safeParse(edit).success, String(change)).toBe(false);
    }
  });

  it('keeps the map independent from prerequisites and checks its geometry and endpoints', () => {
    const edit = structuredClone(topicMap);
    edit.edges[0].lx = 0;
    expect(mapSchema.parse(edit)).toStrictEqual(edit);
    edit.edges[0].to = 'g9-graphs';
    expect(mapSchema.safeParse(edit).success).toBe(false);
    expect(mapSchema.safeParse({ ...topicMap, nodes: topicMap.nodes.slice(1) }).success).toBe(false);
    expect(mapSchema.safeParse({ ...topicMap, edges: [...topicMap.edges, topicMap.edges[0]] }).success).toBe(false);
    expect(mapSchema.safeParse({ ...topicMap, zones: [{ ...topicMap.zones[0], width: 921 }] }).success).toBe(false);
  });
});

type Form = { name: string; fields?: Form[]; field?: Form; options?: { value: string }[] };
function checkForm(value: unknown, field: Form, path: string) {
  if (Array.isArray(value)) {
    for (const item of value) checkForm(item, field.field ?? { name: field.name, fields: field.fields }, path + '[]');
  } else if (value && typeof value === 'object') {
    for (const [key, v] of Object.entries(value)) {
      const child = field.fields?.find(f => f.name === key);
      expect(child, path + '.' + key).toBeDefined();
      checkForm(v, child!, path + '.' + key);
    }
  } else if (field.options) {
    expect(field.options.map(o => o.value), path).toContain(value);
  }
}

it('each curriculum file has one Sveltia form covering every nested value and selected ID', () => {
  const forms = curriculumCollections({}).flatMap(c => c.files);
  const expected = [
    'src/data/syllabus/order.json', 'src/data/syllabus/map.json',
    ...COURSES.map(c => `src/data/syllabus/${c.id}.json`),
    ...ALL_TOPICS.map(t => `src/data/topics/${t.id}/topic.json`),
  ];
  expect(forms.map(f => f.file).sort()).toEqual(expected.sort());
  for (const form of forms) checkForm(JSON.parse(readFileSync(form.file, 'utf8')), form as Form, form.file);
});
