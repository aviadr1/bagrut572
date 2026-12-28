import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { parse } from 'yaml';
import { formulasOf, pageOf, type FormulaPage } from '../src/components/formulas/pages';
import { ALL_LESSONS, ALL_TOPICS } from '../src/data/curriculum';
import { COURSES } from '../src/data/courses';
import { FORMULAS } from '../src/data/formulas';

const pages = readdirSync('src/content/formulas').filter((f) => f.endsWith('.mdx')).map((f) => {
  const raw = readFileSync(`src/content/formulas/${f}`, 'utf8').replace(/\r/g, '');
  const [, front = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const page = { id: f.slice(0, -4), data: parse(front) } as FormulaPage;
  return { ...page, front, body, unit: page.data.unit, order: page.data.order };
});
const math = (t: string) => [...t.replace(/\{`[\s\S]*?`\}/g, '').matchAll(/\$\$([\s\S]+?)\$\$|\$([^$`]+?)\$/g)].map((m) => m[1] ?? m[2]!);

describe('formula pages', () => {
  it.each(COURSES.map((c) => [c.name, c] as const))('explain formulas that exist, each at most once in %s', (_, course) => {
    const mine = (topic: string) => course.groups.some((g) => g.topics.includes(topic as never));
    const groups = FORMULAS.filter((g) => mine(g.topic));
    const titles = groups.flatMap((g) => g.items.map((f) => f.title));
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
    const ids = groups.flatMap((g) => g.items.map((f) => f.id));
    const used = pages.filter((p) => mine(p.unit.split('/')[0]!)).flatMap((p) => formulasOf(p).map((f) => f.id));
    expect(used.filter((id) => !ids.includes(id))).toEqual([]);
    expect(used.filter((t, i) => used.indexOf(t) !== i)).toEqual([]);
    const missing = groups.flatMap((g) => g.items.filter((f) => !used.includes(f.id)).map((f) => f.title));
    if (missing.length) console.warn(`formulas without a page (${missing.length}): ${missing.join(' | ')}`);
  });
  it('round-trips both historical proof references and stable IDs', () => {
    for (const page of pages) {
      const formulas = formulasOf(page);
      const upgraded = { ...page, data: { ...page.data, formulas: formulas.map((f) => f.id) } };
      expect(formulasOf(upgraded)).toEqual(formulas);
      for (const formula of formulas) {
        const topic = FORMULAS.find((g) => g.items.includes(formula))!.topic;
        expect(pageOf(pages, formula.id, topic)?.id).toBe(page.id);
        expect(pageOf([upgraded], formula.id, topic)?.id).toBe(page.id);
      }
    }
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
