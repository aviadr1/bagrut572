import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LESSONS, ALL_TOPICS } from '../src/data/curriculum';
import { COURSES } from '../src/data/courses';
import { FORMULAS } from '../src/data/formulas';

const pages = readdirSync('src/content/formulas').filter((f) => f.endsWith('.mdx')).map((f) => {
  const raw = readFileSync(`src/content/formulas/${f}`, 'utf8').replace(/\r/g, '');
  const [, front = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const field = (k: string) => front.match(new RegExp(`^${k}: (.*)$`, 'm'))?.[1] ?? '';
  return { id: f.slice(0, -4), front, body, unit: field('unit'), order: field('order'), formulas: field('formulas').slice(1, -1).split(/, (?![^"]*",?)/).map((s) => s.replace(/^"|"$/g, '')) };
});
const math = (t: string) => [...t.replace(/\{`[\s\S]*?`\}/g, '').matchAll(/\$\$([\s\S]+?)\$\$|\$([^$`]+?)\$/g)].map((m) => m[1] ?? m[2]!);

describe('formula pages', () => {
  it.each(COURSES.map((c) => [c.name, c] as const))('explain formulas that exist, each at most once in %s', (_, course) => {
    const mine = (topic: string) => course.groups.some((g) => g.topics.includes(topic as never));
    const titles = FORMULAS.filter((g) => mine(g.topic)).flatMap((g) => g.items.map((f) => f.title));
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
    const used = pages.filter((p) => mine(p.unit.split('/')[0]!)).flatMap((p) => p.formulas);
    expect(used.filter((t) => !titles.includes(t))).toEqual([]);
    expect(used.filter((t, i) => used.indexOf(t) !== i)).toEqual([]);
    const missing = titles.filter((t) => !used.includes(t));
    if (missing.length) console.warn(`formulas without a page (${missing.length}): ${missing.join(' | ')}`);
  });
  it('have different places in the order of their topic', () => expect(new Set(pages.map((p) => `${p.unit.split('/')[0]}-${p.order}`)).size).toBe(pages.length));
  it.each(pages.map((p) => [p.id, p] as const))('%s', (_, p) => {
    expect(existsSync(`src/content/lessons/${p.unit}.mdx`), `unit ${p.unit}`).toBe(true);
    for (const m of math(`${p.front}\n${p.body}`)) katex.renderToString(m, { throwOnError: true, strict: false });
    expect(p.body).toMatch(/<Reveal/);
    expect(p.body).toMatch(/<Mistake/);
    expect(p.body).toMatch(/<ExamTip/);
    for (const [, href] of p.body.matchAll(/\]\((\/[^)#]*)[^)]*\)/g)) {
      const [, kind, id] = href!.match(/^\/(ideas|lessons|topics|formulas)\/(.*?)\/?$/) ?? [];
      const ok = kind === 'topics' ? ALL_TOPICS.some((t) => t.id === id) : kind === 'ideas' ? [...ALL_TOPICS.map((t) => t.id as string), ...ALL_LESSONS].includes(id!) : kind === 'lessons' ? existsSync(`src/content/lessons/${id}.mdx`) : kind === 'formulas' && pages.some((q) => q.id === id);
      expect(ok, href).toBe(true);
    }
  });
});
