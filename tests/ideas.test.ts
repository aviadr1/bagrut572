import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LESSONS, ALL_TOPICS } from '../src/data/curriculum';
import { WHY } from '../src/data/why';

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
    const missing = [...topics, ...ALL_LESSONS].filter((id) => !have.has(id));
    if (missing.length) console.warn(`ideas still to write (${missing.length}): ${missing.join(', ')}`);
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
  it('reports units without an entry', () => {
    const missing = units.filter((id) => !WHY[id]);
    if (missing.length) console.warn(`units without why (${missing.length}): ${missing.join(', ')}`);
  });
});
