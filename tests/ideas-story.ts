/** Checks shared by the tests of the interactive idea pages. See docs/ideas-interactive.md. */
import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { expect } from 'vitest';
import katex from 'katex';
import type { Said } from '../src/components/ideas/Story';

/** `replies` maps a question to every reply the page can give. `free` marks finished replies that need not name a guess ("show me"). */
export function checkReplies(replies: Record<string, Said[]>, free: (text: string) => boolean = () => false): void {
  for (const [name, list] of Object.entries(replies)) {
    for (const { text, done } of list) {
      expect(text, name).not.toMatch(/undefined|NaN|Infinity|\*\*|!/); expect(text.replace(/^\s*(נכון|לא נכון|טעות)\.?\s*/, ''), `${name}: more than a verdict`).toBe(text);
      if (done && !free(text)) expect(text, `${name}: names the guess`).toContain('ניחשתם');
      expect(text.split('$').length % 2, `${name}: unpaired $ in ${text}`).toBe(1);
      for (const m of text.matchAll(/\$([^$]+)\$/g)) expect(() => katex.renderToString(m[1]!, { strict: false }), text).not.toThrow();
    }
    const done = list.filter((r) => r.done).map((r) => r.text);
    expect(done.length, `${name}: has a finished reply`).toBeGreaterThan(0); expect(new Set(done).size, `${name}: every guess has its own reply`).toBe(done.length);
  }
}
/** What a reader without JavaScript gets. */
export function checkMarkup(C: ComponentType<Record<string, unknown>>, props: Record<string, unknown> = {}): void {
  const h = renderToString(createElement(C, props));
  expect(h).toContain('st-guess'); expect(h).toContain('st-reply'); expect(h).toContain('<svg'); expect(h).not.toMatch(/NaN|undefined|Infinity|katex-error|\*\*/); expect(h.replace(/<[^>]+>/g, '')).not.toContain('$');
}
