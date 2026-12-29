import type { ComponentType } from 'react';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ideaParts, ideaTime } from '../src/lib/idea-time';
import { checkMarkup } from './ideas-story';

const moments = import.meta.glob('../src/components/ideas/*/[A-Z]*.tsx', { eager: true }) as Record<string, { default: ComponentType<Record<string, unknown>> }>;
const pages = (readdirSync('src/content/ideas', { recursive: true }) as string[]).filter((f) => f.endsWith('.mdx')).map((f) => readFileSync(`src/content/ideas/${f}`, 'utf8')).join('\n');
describe('interactive moments of the ideas', () => {
  for (const [path, m] of Object.entries(moments)) {
    const name = path.split('/').pop()!.slice(0, -4);
    it(`${name}: guess, drawing and reply are in the page before any script`, () => checkMarkup(m.default));
    it(`${name}: used in a page, with client:visible`, () => expect(pages).toMatch(new RegExp(`<${name}\\b[^>]*client:visible`)));
  }
  it('time counts the moments', () => {
    expect(ideaParts('import A from "a";\n\nשלום לכם $x$.\n\n<A client:visible />\n')).toEqual({ words: 3, moments: 1 });
    expect(ideaTime('<A client:visible />\n<B client:visible />')).toBe('בערך 3 דקות, כולל 2 התנסויות'); expect(ideaTime('שלום')).toBe('בערך 2 דקות קריאה');
  });
});
