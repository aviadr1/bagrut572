// Checks every link of exam-questions.ts and melumad.ts: status, type, and that the page is about the right sitting.
// Slow on purpose: one request at a time per site, with a pause. Run: node scripts/verify/exam-questions.mjs [part of a host name, to check one site]
import { REAL_QUESTIONS } from '../../src/data/exam-questions.ts';
import { OTHER_QUESTIONS } from '../../src/data/exam-questions-other.ts';
import { MOCKS } from '../../src/data/mocks.ts';
import { GUYAI_SITTINGS, LESSON_LINKS, MELUMAD_SITTINGS } from '../../src/data/melumad.ts';

const HEBREW = { 1: 'חורף', 2: 'חורף', 3: 'חורף', 6: 'קיץ', 8: 'קיץ', 9: 'קיץ' };
const jobs = new Map(); // url -> test on { type, text, pdf }; returns a problem or ''
const add = (url, test) => jobs.set(url.split('#')[0], test);
for (const q of [...REAL_QUESTIONS, ...OTHER_QUESTIONS]) for (const u of [q.paper, q.answers]) if (u) add(u, (r) => (r.pdf ? '' : 'not a PDF'));
const titleOf = (html) => (html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '').trim();
const others = OTHER_QUESTIONS.map((q) => [q.id, q.solution]);
for (const [key, url] of [...Object.entries(MELUMAD_SITTINGS), ...others]) {
  const [exam, year, folder] = key.split('-');
  add(url, ({ text }) => {
    const t = titleOf(text);
    return t.includes(year) && t.includes(HEBREW[folder]) && (t.includes(exam) || t.includes('807')) ? '' : `title: ${t}`;
  });
}
for (const [key, url] of Object.entries(GUYAI_SITTINGS)) {
  const [, year] = key.split('-');
  add(url, ({ text }) => (titleOf(text).includes(year) && [1, 2, 3, 4, 5].every((n) => text.includes(`id="q${n}"`)) ? '' : `title or anchors: ${titleOf(text)}`));
}
for (const l of Object.values(LESSON_LINKS).flat()) if (!jobs.has(l.url)) add(l.url, ({ text }) => (text.length > 3000 && !/404|לא נמצא/.test(titleOf(text)) ? '' : `title: ${titleOf(text)}`));

for (const m of MOCKS) for (const q of m.questions) for (const u of [q.url, q.solution]) add(u, (r) => (u.includes('.pdf') ? (r.pdf ? '' : 'not a PDF') : r.text.includes('572') && (!u.includes('guyai') || r.text.includes(`id="q${q.n}"`)) ? '' : `wrong page: ${titleOf(r.text)}`));

/** guyai.co.il allows links but its terms forbid automated collection, so check those links in a browser. */
const BY_HAND = /(^|\.)guyai\.co\.il$/;
const problems = [];
const sites = Map.groupBy([...jobs].filter(([u]) => new URL(u).host.includes(process.argv[2] ?? '') && !BY_HAND.test(new URL(u).host)), ([u]) => new URL(u).host);
await Promise.all([...sites].map(async ([host, list]) => {
  for (const [url, test] of list) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'link-check/1.0' }, signal: AbortSignal.timeout(60_000) });
      const buf = Buffer.from(await res.arrayBuffer());
      const why = res.status !== 200 ? `status ${res.status}` : test({ pdf: buf.subarray(0, 4).toString() === '%PDF', text: buf.toString('utf8') });
      if (why) problems.push(`${why}  ${decodeURI(url)}`);
    } catch (e) { problems.push(`${e.cause?.code ?? e.message}  ${decodeURI(url)}`); }
    await new Promise((r) => setTimeout(r, host.endsWith('gov.il') ? 300 : 3000));
  }
  console.log(`${host}: ${list.length} links`);
}));
console.log(`${[...sites.values()].flat().length} links, ${problems.length} problems`);
problems.forEach((p) => console.error('  ' + p));
process.exit(problems.length ? 1 : 0);
