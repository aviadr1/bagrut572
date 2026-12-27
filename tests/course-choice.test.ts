import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const code = readFileSync('src/lib/course-head.js', 'utf8').trimEnd();
const KEY = 'bagrut572:course';
type Data = Record<string, string>;
const SETUP = {
  page: [] as string[], visible: ['572', 'g10-4'], fallback: '572',
  topics: { complex: ['572'], 'complex-sequences': ['572'], sequences: ['572', 'g11'], 'g10-trig': ['g10-4'], 'g10-shared': ['g10-4', '572'] } as Record<string, string[]>,
};
/** Runs the head script as a browser would, on one page. */
function open(address: string, { local = {}, tab = {}, ...setup }: Partial<typeof SETUP> & { local?: Data; tab?: Data } = {}) {
  const url = new URL(address, 'https://x'), went: string[] = [];
  const store = (d: Data) => ({ getItem: (k: string) => d[k] ?? null, setItem: (k: string, v: string) => { d[k] = v; } });
  const window: Record<string, any> = { localStorage: store(local), sessionStorage: store(tab) }, root = { dataset: {} as Data };
  const location = { search: url.search, hash: url.hash, pathname: url.pathname, assign: (to: string) => went.push(to), reload: () => went.push('reload') };
  const replaced: string[] = [];
  new Function('window', 'document', 'location', 'history', 'addEventListener', `${code}(${JSON.stringify({ ...SETUP, ...setup })})`)(window, { documentElement: root }, location, { state: null, replaceState: (_: unknown, __: string, to: string) => replaced.push(to) }, () => {});
  return { course: root.dataset.course, local, tab, went, replaced, choose: window.course.choose as (id: string) => void };
}
const PROGRESS = 'bagrut572:progress', solved = (id: string) => ({ [PROGRESS]: JSON.stringify({ version: 1, results: { [id]: { 0: { correct: true } } }, lessons: {}, read: {}, quizzes: {}, days: [] }) });

describe('first visit', () => {
  it('the home page asks, and nothing is saved', () => {
    const p = open('/');
    expect(p.course).toBe('none'); expect(p.local).toEqual({}); expect(p.tab).toEqual({});
  });
  it('other pages show 572', () => expect(open('/practice/').course).toBe('572'));
  it('taking in progress from the old address is not progress by itself', () => expect(open('/', { local: { 'bagrut572:moved': '1', theme: 'light' } }).course).toBe('none'));
  it('a card on the home page is remembered, and the address stays clean', () => {
    const p = open('/?course=g10-4');
    expect(p.course).toBe('g10-4'); expect(p.local[KEY]).toBe('g10-4'); expect(p.replaced).toEqual(['/']);
  });
});

describe('a stored choice', () => {
  const local = { [KEY]: 'g10-4' };
  it('goes straight to the course, on every page that follows it', () => { for (const page of ['/', '/practice/', '/formulas/']) expect(open(page, { local: { ...local } }).course).toBe('g10-4'); });
  it('a page of another course shows its own, for this tab only', () => {
    const p = open('/lessons/complex/01-a/', { page: ['572'], local: { ...local } });
    expect(p.course).toBe('572'); expect(p.local[KEY]).toBe('g10-4');
    expect(open('/practice/', { local: p.local, tab: p.tab }).course).toBe('572');
    expect(open('/', { local: p.local }).course).toBe('g10-4');
  });
  it('a topic of two courses stays in the course of the student', () => {
    expect(open('/topics/g10-shared/', { page: ['g10-4', '572'], local: { [KEY]: '572' } }).course).toBe('572');
    expect(open('/topics/g10-shared/', { page: ['g10-4', '572'] }).course).toBe('g10-4');
  });
  it('a course that is no longer shown, or nonsense, is ignored', () => { for (const id of ['g10-4', '<b>', '']) expect(open('/', { visible: ['572'], local: { [KEY]: id } }).course).toBe('none'); });
});

describe('links into the tools', () => {
  const local = { [KEY]: 'g10-4' };
  it.each([['/practice/?topic=complex'], ['/practice/?unit=complex-sequences/01-a/02-b'], ['/practice/?set=complex-07,complex-08'], ['/formulas/#complex'], ['/triage/?seed=abc123'], ['/practice/?course=572']])('%s shows 572', (url) => {
    const p = open(url, { local: { ...local } });
    expect(p.course).toBe('572'); expect(p.local[KEY]).toBe('g10-4');
  });
  it('and the other way round', () => { for (const url of ['/practice/?topic=g10-trig', '/practice/?set=g10-trig-03', '/formulas/#g10-trig-area']) expect(open(url).course).toBe('g10-4'); });
});

describe('progress from before there were courses', () => {
  it.each([
    ['a solved exercise', solved('complex-07')], ['an exercise with an unknown id', solved('old-drill-3')],
    ['the last unit', { 'bagrut572:last-unit': '{"id":"complex/01-a/01-b","step":"read"}' }],
    ['a guided lesson', { 'bagrut572:guided:v1': '{"complex/01-a/01-b":{"at":2}}' }],
    ['a watched video', { 'bagrut572:watched': '["complex/01-a/01-b"]' }],
    ['an open mock exam', { 'bagrut572:exam': '{}' }], ['a study plan', { 'bagrut572:plan:v1': '{}' }],
  ] as [string, Data][])('%s leads straight to 572, and keeps every record', (_, data) => {
    const p = open('/', { local: { ...data } });
    expect(p.course).toBe('572'); expect(p.local).toEqual({ ...data, [KEY]: '572' });
  });
  it('an empty or damaged record is not progress', () => { for (const text of ['{"version":1,"results":{},"lessons":{},"read":{},"quizzes":{},"days":[]}', '{oops', 'null']) expect(open('/', { local: { [PROGRESS]: text } }).course).toBe('none'); });
  it('someone who opened a grade 10 page from a search goes back to grade 10', () => expect(open('/', { local: solved('g10-trig-01') }).course).toBe('g10-4'));
});

describe('switching', () => {
  it.each([
    ['/practice/', [], 'reload'], ['/', [], 'reload'], ['/practice/?topic=complex', [], '/practice/'], ['/formulas/#complex', [], '/formulas/'],
    ['/lessons/complex/01-a/', ['572'], '/'], ['/topics/g10-shared/', ['g10-4', '572'], 'reload'],
  ] as [string, string[], string][])('from %s', (url, page, to) => {
    const p = open(url, { page, local: { [KEY]: '572' } });
    p.choose('g10-4');
    expect(p.went).toEqual([to]); expect(p.local[KEY]).toBe('g10-4');
    expect(open('/', { local: p.local, tab: p.tab }).course).toBe('g10-4');
  });
  it('to a course that is not shown does nothing', () => { const p = open('/', { visible: ['572'] }); p.choose('g10-4'); expect(p.went).toEqual([]); expect(p.local).toEqual({}); });
});

describe('a hidden course', () => {
  const hidden = { visible: ['572'] };
  it('is shown on its own pages, and nowhere after them', () => {
    const p = open('/topics/g10-trig/', { ...hidden, page: ['g10-4'] });
    expect(p.course).toBe('g10-4'); expect(p.tab).toEqual({}); expect(p.local).toEqual({});
    expect(open('/practice/', { ...hidden, tab: { [KEY]: 'g10-4' } }).course).toBe('572');
  });
  it('cannot be chosen by address', () => { expect(open('/?course=g10-4', hidden).course).toBe('none'); });
});

it('blocked storage: the page still opens', () => {
  const root = { dataset: {} as Data };
  new Function('window', 'document', 'location', 'history', 'addEventListener', `${code}(${JSON.stringify(SETUP)})`)({ get localStorage() { throw new Error('blocked'); }, get sessionStorage() { throw new Error('blocked'); } }, { documentElement: root }, { search: '', hash: '', pathname: '/practice/' }, {}, () => {});
  expect(root.dataset.course).toBe('572');
});
