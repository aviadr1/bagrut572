// Checks every URL in src/data/resources.ts, exam-info.ts and exam-map.ts.
// Run: node scripts/verify/resources.mjs   (Node >= 22.18, which strips TS types)
import { RESOURCES } from '../../src/data/resources.ts';
import { EXAM_INFO, EXAM_SCHEDULE_PAGE } from '../../src/data/exam-info.ts';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
/** Hosts that answer scripts with a bot check. Allowed only for URLs seen in a search result: url -> title shown there. */
const SEEN_IN_SEARCH = {};
const XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

let maps = [];
try { maps = (await import('../../src/data/exam-map.ts')).EXAM_MAP; } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }

const problems = [];
const seen = new Map();
for (const r of RESOURCES) {
  if (seen.has(r.url)) problems.push(`duplicate URL: ${r.url} (${r.title} / ${seen.get(r.url)})`);
  seen.set(r.url, r.title);
}
for (const f of Object.values(EXAM_INFO)) if (typeof f === 'object') seen.set(f.source, seen.get(f.source) ?? 'exam-info');
for (const m of maps) seen.set(m.url, seen.get(m.url) ?? 'exam-map');
seen.set(EXAM_SCHEDULE_PAGE, 'schedule page');

async function check(url) {
  if (url in SEEN_IN_SEARCH) return { ok: true, via: `search result: ${SEEN_IN_SEARCH[url]}` };
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'he,en;q=0.8' }, signal: AbortSignal.timeout(60_000) });
      const type = (res.headers.get('content-type') ?? '').split(';')[0];
      const buf = Buffer.from(await res.arrayBuffer());
      const wantPdf = /\.pdf$/i.test(new URL(url).pathname);
      if (res.status !== 200) return { ok: false, why: `status ${res.status}` };
      if (wantPdf) return { ok: buf.subarray(0, 5).toString() === '%PDF-', why: 'not a PDF', via: `pdf ${buf.length}b` };
      if (url.endsWith('.xlsx')) return { ok: type === XLSX, why: type, via: 'xlsx' };
      if (type === 'application/pdf') return { ok: true, via: 'pdf' };
      const html = buf.toString('utf8');
      const title = (html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '').trim();
      if (type !== 'text/html' || html.length < 1500) return { ok: false, why: `${type} ${html.length}b` };
      if (/404|לא נמצא|not found|client challenge|just a moment/i.test(title)) return { ok: false, why: `soft error page: ${title}` };
      return { ok: true, via: title.slice(0, 90) };
    } catch (e) { if (attempt >= 2) return { ok: false, why: String(e.cause?.code ?? e.message) }; }
  }
}
const urls = [...seen.keys()];
const verbose = process.argv.includes('-v');
let i = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (i < urls.length) {
    const url = urls[i++]; const r = await check(url);
    if (!r.ok) problems.push(`${r.why}: ${seen.get(url)} ${url}`);
    else if (verbose) console.log(`ok  ${seen.get(url)}  |  ${r.via}`);
  }
}));
console.log(`${RESOURCES.length} resources, ${urls.length} URLs checked, ${problems.length} problems`);
problems.forEach((p) => console.error('  ' + p));
process.exit(problems.length ? 1 : 0);
