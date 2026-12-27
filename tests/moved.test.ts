import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const incoming = readFileSync('src/lib/moved-import.js', 'utf8');
const outgoing = /<script>([\s\S]*?)<\/script>/.exec(readFileSync('old-address/index.html', 'utf8'))![1];
const P = 'bagrut572:progress';

function storage(init: Record<string, string>) {
  const m = new Map(Object.entries(init));
  return { get length() { return m.size; }, key: (i: number) => [...m.keys()][i], getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), all: () => Object.fromEntries(m) };
}
/** Opens the old address, follows it to the new one, and returns what the new one holds. */
function move(old: Record<string, string>, here: Record<string, string> = {}, path = '/topics/vectors/', search = '', hash = '') {
  let sent = '';
  new Function('location', 'localStorage', outgoing)({ pathname: path, search, hash, replace: (u: string) => { sent = u; } }, storage(old));
  const url = new URL(sent), box = storage(here), seen = { hash: '', path: '' };
  new Function('location', 'localStorage', 'history', incoming)({ hash: url.hash, pathname: url.pathname, search: url.search, replace: (h: string) => { seen.hash = h; } }, box, { replaceState: (_: unknown, __: string, p: string) => { seen.path = p; } });
  return { url, box: box.all(), seen };
}

describe('moving from bagrut572.onrender.com to lilmod.onrender.com', () => {
  it('keeps the page, the query and the place in the page', () => {
    const { url, seen } = move({ theme: 'light' }, {}, '/lessons/x/', '?a=1', '#סוף');
    expect(url.origin + url.pathname + url.search).toBe('https://lilmod.onrender.com/lessons/x/?a=1');
    expect(seen).toEqual({ hash: '#סוף', path: '/lessons/x/?a=1' });
  });
  it('adds nothing to the link when nothing was saved', () => expect(move({}).url.href).toBe('https://lilmod.onrender.com/topics/vectors/'));
  it('brings everything over, Hebrew and % included, but not the keys of other tools', () => {
    const old = { [P]: '{"version":1,"lessons":{"a":5}}', 'bagrut572:guided:v1': '{"u":{"at":2,"notes":{"1":"50% & עוד"}}}', theme: 'light', 'sveltia-cms.user': 'token' };
    const { box } = move(old);
    const { 'sveltia-cms.user': _, ...mine } = old;
    expect(box).toEqual({ ...mine, 'bagrut572:moved': '1' });
  });
  it('joins with progress already made at the new address', () => {
    const { box } = move(
      { [P]: JSON.stringify({ version: 1, lessons: { a: 1, b: 2 }, quizzes: { q: { best: 90, last: 90 } }, days: ['2026-12-26'] }), 'bagrut572:exam': '{"id":"old"}' },
      { [P]: JSON.stringify({ version: 1, lessons: { b: 9 }, quizzes: { q: { best: 60, last: 60 } }, days: ['2026-12-27'] }), 'bagrut572:exam': '{"id":"here"}' });
    expect(JSON.parse(box[P])).toEqual({ version: 1, lessons: { a: 1, b: 9 }, quizzes: { q: { best: 90, last: 60 } }, days: ['2026-12-27', '2026-12-26'] });
    expect(box['bagrut572:exam']).toBe('{"id":"here"}');
  });
  it('leaves the route of the editor alone', () => expect(move({ theme: 'light' }, {}, '/admin/', '', '#/collections/ideas').url.hash).toBe('#/collections/ideas'));
  it('takes the old progress in only once', () => {
    expect(move({ [P]: '{"lessons":{"a":1}}' }, { 'bagrut572:moved': '1' }).box).toEqual({ 'bagrut572:moved': '1' });
  });
});
