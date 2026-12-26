import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { BAGRUT_LINKS } from '../src/lib/bagrut-links';
import { BAGRUT_SOLUTIONS } from '../src/data/bagrut-solutions';
import type { BagrutDiagramSpec } from '../src/data/bagrut-solutions/types';

function checkInline(text: string, where: string) {
  expect(text.split('$').length % 2, `${where}: unbalanced $ in ${text}`).toBe(1);
  for (const m of text.matchAll(/\$([^$]+?)\$/g)) {
    katex.renderToString(m[1]!, { throwOnError: true, strict: false });
  }
}

function checkDiagram(d: BagrutDiagramSpec, where: string) {
  expect(d.alt.trim().length, where).toBeGreaterThan(0);
  expect(d.x[0], where).toBeLessThan(d.x[1]);
  expect(d.y[0], where).toBeLessThan(d.y[1]);
  for (const p of d.polys ?? []) {
    for (const [x, y] of p.pts) {
      expect(Number.isFinite(x) && Number.isFinite(y), where).toBe(true);
    }
  }
}

describe('full graphical bagrut solutions', () => {
  const linkIds = new Set(BAGRUT_LINKS.map((l) => l.id));
  const all = Object.values(BAGRUT_SOLUTIONS);

  it('every solution id matches an entry in BAGRUT_LINKS', () => {
    expect(all.length).toBeGreaterThanOrEqual(7);
    for (const s of all) expect(linkIds.has(s.id), s.id).toBe(true);
  });

  it('every formula, step, and diagram is valid', () => {
    for (const s of all) {
      checkInline(s.setup, `${s.id} setup`);
      if (s.diagram) checkDiagram(s.diagram, `${s.id} diagram`);
      expect(s.parts.length, s.id).toBeGreaterThan(0);
      for (const p of s.parts) {
        checkInline(p.ask, `${s.id} ${p.label} ask`);
        checkInline(p.answer, `${s.id} ${p.label} answer`);
        if (p.diagram) checkDiagram(p.diagram, `${s.id} ${p.label} diagram`);
        for (const st of p.steps) {
          checkInline(st.title, `${s.id} ${p.label} title`);
          checkInline(st.explain, `${s.id} ${p.label} explain`);
          if (st.reason) checkInline(st.reason, `${s.id} ${p.label} reason`);
          for (const m of st.math ?? []) {
            katex.renderToString(m, { displayMode: true, throwOnError: true, strict: false });
          }
        }
      }
      for (const m of s.mistakes ?? []) checkInline(m, `${s.id} mistake`);
    }
  });
});
