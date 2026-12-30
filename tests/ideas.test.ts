import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LESSONS, ALL_TOPICS } from '../src/data/curriculum';
import { WHY } from '../src/data/why';
import { cmsConfig } from '../src/cms/config';
import { documentErrors, readDocument } from '../src/cms/documents';

const mdx = (dir: string) => (readdirSync(dir, { recursive: true }) as string[]).map((f) => f.replace(/\\/g, '/')).filter((f) => f.endsWith('.mdx')).map((f) => f.slice(0, -4));
const ideas = mdx('src/content/ideas').map((id) => {
  const raw = readFileSync(`src/content/ideas/${id}.mdx`, 'utf8').replace(/\r/g, '');
  const [, front = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  return { id, front, body };
});
const units = mdx('src/content/lessons').filter((id) => id.split('/').length === 3);
const formulas = (t: string) => [...t.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$`]+?)\$/g)].map((m) => m[1] ?? m[2]!);
const broken = (t: string) => formulas(t).filter((f) => { try { katex.renderToString(f, { strict: false }); return false; } catch { return true; } });
/** Hebrew prose only: no imports, tags, props or formulas. */
const words = (body: string) => body.replace(/^(import|export) .*$/gm, '').replace(/^<(?!Try|Ponder)[A-Z][\s\S]*?\/>$/gm, '').replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, ' ').match(/[א-ת][א-ת״׳־"']*/g)?.length ?? 0;

describe('big ideas', () => {
  const topics = ALL_TOPICS.map((t) => t.id as string);
  it('every piece belongs to a lesson or a topic', () => expect(ideas.map((i) => i.id).filter((id) => !ALL_LESSONS.includes(id) && !topics.includes(id))).toEqual([]));
  it('every lesson and topic has a piece', () => {
    const have = new Set(ideas.map((i) => i.id));
    expect([...topics, ...ALL_LESSONS].filter((id) => !have.has(id))).toEqual([]);
  });
  it('reports pieces outside the word-count guideline without failing good writing', () => {
    const off = ideas.map((i) => [i.id, words(i.body)] as const).filter(([id, n]) => (topics.includes(id) ? n < 230 || n > 520 : n < 300 || n > 820));
    if (off.length) console.warn(`ideas outside word-count guideline (${off.length}): ${off.map(([id, n]) => `${id} (${n})`).join(', ')}`);
    expect(ideas.filter((i) => words(i.body) < 80).map((i) => i.id)).toEqual([]);
  });
  it('has an experiment and an open question', () => expect(ideas.filter((i) => i.id.includes('/') && !(i.body.includes('<Try') && i.body.includes('<Ponder'))).map((i) => i.id)).toEqual([]));
  it('formulas parse', () => expect(ideas.flatMap((i) => broken(`${i.front}\n${i.body}`).map((f) => `${i.id}: ${f}`))).toEqual([]));
  it('internal links lead somewhere', () => {
    const bad = ideas.flatMap((i) => [...i.body.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]!).filter((href) => {
      const [, kind, id] = href.match(/^\/(ideas|lessons|topics)\/(.+)\/$/) ?? [];
      if (kind === 'topics') return !topics.includes(id!);
      return !kind || !(kind === 'ideas' ? [...topics, ...ALL_LESSONS].includes(id!) : existsSync(`src/content/lessons/${id}.mdx`));
    }).map((href) => `${i.id}: ${href}`));
    expect(bad).toEqual([]);
  });
});

describe('why', () => {
  it('entries point to units', () => expect(Object.keys(WHY).filter((id) => !units.includes(id))).toEqual([]));
  it('texts are short and parse', () => expect(Object.entries(WHY).filter(([, t]) => t.length > 420 || broken(t).length).map(([id]) => id)).toEqual([]));
  it('every unit has an entry', () => expect(units.filter((id) => !WHY[id])).toEqual([]));
});

describe('lesson stories', () => {
  const doc = (id: string) => readDocument(readFileSync(`src/content/lessons/${id}.mdx`, 'utf8')) as Record<string, unknown>;
  const stories = ALL_LESSONS.map((id) => ({ id, story: doc(id).story as string }));
  it('every lesson asks which real problem it solves', () => expect(stories.filter(({ story }) => !story?.includes('?')).map(({ id }) => id)).toEqual([]));
  it('formulas parse and no two lessons share a story', () => {
    expect(stories.flatMap(({ id, story }) => broken(story).map((f) => `${id}: ${f}`))).toEqual([]);
    expect(new Set(stories.map(({ story }) => story)).size).toBe(stories.length);
  });
  it('the editor refuses an overview without a story and a unit with one', () => {
    const overview = doc('g10-geometry/02-midsegment'), unit = doc('g10-geometry/02-midsegment/01-in-triangle');
    expect(documentErrors(overview, '02-midsegment', 'lessons-g10-geometry')).toEqual([]);
    expect(documentErrors({ ...overview, story: undefined }, '02-midsegment', 'lessons-g10-geometry')).toHaveLength(1);
    expect(documentErrors({ ...unit, story: 'למה?' }, '02-midsegment/01-in-triangle', 'lessons-g10-geometry')).toHaveLength(1);
  });
  it('the editor has a field for it', () => {
    const lessons = cmsConfig({}).collections!.filter((c) => 'name' in c && c.name?.startsWith('lessons-'));
    expect(lessons.length).toBeGreaterThan(0);
    for (const c of lessons) expect('fields' in c && c.fields!.some((f) => 'name' in f && f.name === 'story')).toBe(true);
  });
});
