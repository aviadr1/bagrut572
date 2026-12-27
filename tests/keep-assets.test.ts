import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain script without types
import { keep, toKeep } from '../scripts/keep-assets.mjs';

const H = 3600e3, T = 1e12;
describe('scripts of earlier builds stay for pages that are still open', () => {
  it('keeps what just left the site and what left in the last two days', () => {
    const before = { current: ['a.1.js', 'b.1.js', '../x.js', 'c.png'], kept: { 'a.0.js': T - 10 * H, 'old.js': T - 49 * H, 'b.2.js': T - H } };
    expect(toKeep(before, ['b.1.js', 'b.2.js'], T)).toEqual([['a.1.js', T], ['a.0.js', T - 10 * H]]);
    expect(toKeep(null, ['a.js'], T)).toEqual([]);
  });
  it('copies them, survives a missing file, and writes the next list', async () => {
    const dist = mkdtempSync(join(tmpdir(), 'keep-')); mkdirSync(join(dist, '_astro')); writeFileSync(join(dist, '_astro/n.js'), 'new');
    const get = async (u: string) => u.includes('kept-assets') ? Response.json({ current: ['o.js', 'gone.js', 'n.js'], kept: {} }) : u.endsWith('/o.js') ? new Response('old', { headers: { 'content-type': 'text/javascript' } }) : new Response('no', { status: 404 });
    expect(await keep({ site: 'https://x', dist, time: T, get })).toEqual({ current: 1, kept: 1, bytes: 3 });
    expect(readFileSync(join(dist, '_astro/o.js'), 'utf8')).toBe('old');
    expect(JSON.parse(readFileSync(join(dist, 'kept-assets.json'), 'utf8'))).toEqual({ current: ['n.js'], kept: { 'o.js': T } });
  });
});

function page(stored: Record<string, string> = {}, onLine = true) {
  const on: Record<string, (e: unknown) => void> = {}, s = new Map(Object.entries(stored)), n = { reloads: 0 };
  new Function('location', 'navigator', 'sessionStorage', 'addEventListener', readFileSync('src/lib/recover.js', 'utf8'))(
    { pathname: '/p/', reload: () => n.reloads++ }, { onLine }, { getItem: (k: string) => s.get(k) ?? null, setItem: (k: string, v: string) => s.set(k, v) }, (t: string, f: (e: unknown) => void) => { on[t] = f; });
  return { on, n };
}
describe('a page whose script is gone loads again', () => {
  it('once, however many activities fail', () => { const { on, n } = page(); on['astro:hydration-error']({}); on['astro:hydration-error']({}); expect(n.reloads).toBe(1); });
  it('not again within ten minutes, and not without a network', () => {
    const a = page({ 'recover:/p/': String(Date.now() - 1000) }); a.on['astro:hydration-error']({}); expect(a.n.reloads).toBe(0);
    const b = page({}, false); b.on['astro:hydration-error']({}); expect(b.n.reloads).toBe(0);
  });
  it('for a script file of the site, not for a picture or a script of another site', () => {
    const { on, n } = page();
    on.error({ target: { tagName: 'IMG', src: 'https://x/_astro/a.png' } }); on.error({ target: { tagName: 'SCRIPT', src: 'https://other/a.js' } }); expect(n.reloads).toBe(0);
    on.error({ target: { tagName: 'SCRIPT', src: 'https://x/_astro/a.js' } }); expect(n.reloads).toBe(1);
  });
});
