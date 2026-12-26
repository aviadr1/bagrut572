import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { TRIAGE_ITEMS } from '../src/data/triage';

function checkMath(text: string) {
  expect(text.split('$').length % 2, `unbalanced $ in: ${text}`).toBe(1);
  for (const m of text.matchAll(/\$([^$]+?)\$/g)) {
    katex.renderToString(m[1]!, { throwOnError: true, strict: false });
  }
}

describe('triage drill items', () => {
  it('ids are unique and units exist', () => {
    expect(TRIAGE_ITEMS.length).toBeGreaterThanOrEqual(30);
    expect(new Set(TRIAGE_ITEMS.map((x) => x.id)).size).toBe(TRIAGE_ITEMS.length);
    for (const item of TRIAGE_ITEMS) {
      expect(existsSync(`src/content/lessons/${item.unit}.mdx`), `${item.id}: ${item.unit}`).toBe(true);
      expect(item.options.length).toBe(4);
      expect(new Set(item.options).size).toBe(4);
      expect(item.correct).toBeGreaterThanOrEqual(0);
      expect(item.correct).toBeLessThan(4);
    }
  });

  it('all formulas parse cleanly in KaTeX', () => {
    for (const item of TRIAGE_ITEMS) {
      checkMath(item.cue);
      item.options.forEach(checkMath);
      checkMath(item.why);
    }
  });
});
