import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { BAGRUT_LINKS } from '../src/lib/bagrut-links';
import { BAGRUT_SOLUTIONS } from '../src/data/bagrut-solutions';
import type { BagrutDiagramSpec } from '../src/data/bagrut-solutions/types';
import { renderMath } from '../src/components/MathText';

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

/** Every string of a solution with its key: "math" lines are formulas, the rest is text with inline $...$. */
function strings(v: unknown, key: string, path: string): { key: string; path: string; text: string }[] {
  if (typeof v === 'string') return [{ key, path, text: v }];
  if (Array.isArray(v)) return v.flatMap((x, i) => strings(x, key, `${path}[${i}]`));
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => strings(x, k, `${path}.${k}`));
  return [];
}

/** What a student would see as code: a lost backslash ("15^circ"), or LaTeX outside a formula. Undefined when fine. */
function rawLatex(key: string, text: string): string | undefined {
  if (/[\u0000-\u0009\u000b-\u001f]/.test(text)) return 'control character (a lost backslash)';
  const formulas = key === 'math' ? [text] : [...text.matchAll(/\$([^$]+?)\$/g)].map((m) => m[1]!);
  for (const f of formulas) {
    const bare = f.replace(/\\(?:text|begin|end)\{[^}]*\}/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').match(/[a-z]{3,}/);
    if (bare) return `"${bare[0]}" without a backslash`;
  }
  if (key === 'math') return undefined;
  // spoken descriptions and drawing labels are shown as they are
  const shown = ['alt', 'label', 'text'].includes(key) ? text : renderMath(text).replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
  return shown.match(/[\\^$]|_\w|\*\*/) ? `"${shown.match(/.{0,10}(?:[\\^$]|_\w|\*\*).{0,10}/)![0]}"` : undefined;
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

  it('shows no raw LaTeX', () => {
    expect(rawLatex('title', 'גם $15^circ$')).toBeDefined();
    expect(rawLatex('title', 'גם 15^\\circ')).toBeDefined();
    expect(rawLatex('title', 'גם $15^\\circ$')).toBeUndefined();
    const bad = all.flatMap((s) => strings(s, '', s.id)).flatMap((x) => { const why = rawLatex(x.key, x.text); return why ? [`${x.path}: ${why}`] : []; });
    expect(bad).toEqual([]);
  });
});
