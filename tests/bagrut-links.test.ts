import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_LESSONS } from '../src/data/curriculum';
import { EXAM_MAP } from '../src/data/exam-map';
import { BAGRUT_LINKS, ovadPlaylistForSitting } from '../src/lib/bagrut-links';
import { OVAD_QUESTION_VIDEOS, OVAD_SITTING_PLAYLISTS } from '../src/data/ovad-bagrut';

describe('bagrut question links', () => {
  it('maps every question from EXAM_MAP', () => {
    const total = EXAM_MAP.reduce((s, x) => s + x.questions.length, 0);
    expect(BAGRUT_LINKS.length).toBe(total);
    expect(new Set(BAGRUT_LINKS.map((q) => q.id)).size).toBe(total);
  });

  it('every lesson and unit target exists and every URL is https', () => {
    for (const q of BAGRUT_LINKS) {
      expect(q.lessons.length, q.id).toBeGreaterThan(0);
      expect(q.units.length, q.id).toBeGreaterThan(0);
      expect(q.steps.length, q.id).toBeGreaterThan(0);
      expect(q.examUrl, q.id).toMatch(/^https:\/\//);
      expect(q.solutionUrl, q.id).toMatch(/^https:\/\//);
      for (const l of q.lessons) expect(ALL_LESSONS, `${q.id}: ${l}`).toContain(l);
      for (const u of q.units) expect(existsSync(`src/content/lessons/${u}.mdx`), `${q.id}: ${u}`).toBe(true);
      expect(q.ovadVideo?.url, `${q.id}: ovadVideo`).toMatch(/^https:\/\/www\.youtube\.com\/(watch\?v=|playlist\?list=)/);
    }
    for (const s of EXAM_MAP) expect(ovadPlaylistForSitting(s), s.url).toMatch(/^https:\/\/www\.youtube\.com\/playlist\?list=/);
    for (const [k, u] of Object.entries(OVAD_SITTING_PLAYLISTS)) expect(u, k).toMatch(/^https:\/\/www\.youtube\.com\/playlist\?list=/);
    for (const [k, u] of Object.entries(OVAD_QUESTION_VIDEOS)) expect(u, k).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}/);
  });

  it('every solution step has valid KaTeX formulas', () => {
    for (const q of BAGRUT_LINKS) {
      for (const s of q.steps) {
        expect(s.split('$').length % 2, `${q.id}: unbalanced $ in ${s}`).toBe(1);
        for (const m of s.matchAll(/\$([^$]+?)\$/g)) {
          katex.renderToString(m[1]!, { throwOnError: true, strict: false });
        }
      }
    }
  });
});
