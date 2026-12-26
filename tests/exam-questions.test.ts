import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { bagrutForUnit } from '../src/lib/bagrut-links';
import { ALL_LESSONS } from '../src/data/curriculum';
import { EXAM_MAP } from '../src/data/exam-map';
import { REAL_QUESTIONS } from '../src/data/exam-questions';
import { GUYAI_SITTINGS, LESSON_LINKS, MELUMAD_SITTINGS } from '../src/data/melumad';

const sittings = new Set(REAL_QUESTIONS.map((q) => q.id.split('-').slice(0, 3).join('-')));

describe('real exam questions', () => {
  it('cover the five questions of every sitting in the exam map, with the same topics', () => {
    for (const s of EXAM_MAP) for (const q of s.questions) {
      const r = REAL_QUESTIONS.filter((x) => x.paper.startsWith(`${s.url}#`) && x.n === q.n);
      expect(r.map((x) => x.topic), `${s.url} ${q.n}`).toEqual([q.topic]);
    }
  });
  it('have unique ids and point to units that exist', () => {
    expect(new Set(REAL_QUESTIONS.map((q) => q.id)).size).toBe(REAL_QUESTIONS.length);
    const units = REAL_QUESTIONS.flatMap((q) => q.parts.flatMap((p) => p.units));
    expect(units.filter((u) => !existsSync(`src/content/lessons/${u}.mdx`))).toEqual([]);
  });
  it('have formulas that parse', () => {
    const bad: string[] = [];
    for (const q of REAL_QUESTIONS) for (const t of [q.asks, ...q.parts.map((p) => p.technique)]) {
      if ((t.match(/\$/g) ?? []).length % 2) bad.push(t);
      for (const m of t.matchAll(/\$([^$]+)\$/g)) try { katex.renderToString(m[1]!); } catch { bad.push(t); }
    }
    expect(bad).toEqual([]);
  });
  it('put the newest first and questions outside the focus last', () => {
    const list = bagrutForUnit('vectors/05-distances/06-volume');
    const inside = list.filter((q) => !q.outside);
    expect(list.slice(0, inside.length)).toEqual(inside);
    expect(inside.map((q) => q.year)).toEqual([...inside.map((q) => q.year)].sort((a, b) => b - a));
  });
  it('links to other sites belong to real sittings and lessons', () => {
    expect([...sittings].filter((s) => !MELUMAD_SITTINGS[s])).toEqual([]);
    expect(Object.keys({ ...MELUMAD_SITTINGS, ...GUYAI_SITTINGS }).filter((s) => !sittings.has(s))).toEqual([]);
    expect(Object.keys(LESSON_LINKS).filter((l) => !ALL_LESSONS.includes(l))).toEqual([]);
  });
});
