/** Compares the numbers printed on an idea page with computed ones. */
import { readFileSync } from 'node:fs';
import { expect } from 'vitest';

/** `list` maps a number as printed to its exact value. The number must stand in the text, and be the rounding of the value to the printed digits. */
export function quoted(page: string, list: [printed: string, value: number][]): void {
  const text = readFileSync(`src/content/ideas/${page}.mdx`, 'utf8').replaceAll('{,}', '');
  for (const [t, v] of list) {
    expect(new RegExp(`(?<![\\d.])${t.replace(/[.\\+*-]/g, '\\$&')}(?![\\d]|\\.\\d)`).test(text), `${t} stands in ${page}`).toBe(true);
    const d = t.split('.')[1]?.length ?? 0; expect(Math.abs(v - Number(t)), `${t} against ${v}`).toBeLessThanOrEqual(0.5 * 10 ** -d + 1e-9);
  }
}
