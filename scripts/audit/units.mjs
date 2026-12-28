/** Report on every unit. Run: node scripts/audit/units.mjs   (writes docs/review/status.md and docs/review/techniques.md)
 * Gaps are reported, never a failing exit code. */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
import { TECHNIQUES } from './techniques.mjs';
import { countWords } from './text.mjs';
import { unitPolicy } from '../../src/data/exercises/policy.ts';

const vite = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const load = (p) => vite.ssrLoadModule(p);
const { TOPICS, ALL_LESSONS } = await load('/src/data/curriculum.ts');
const { EXERCISES } = await load('/src/data/exercises/index.ts');
const { VIDEOS } = await load('/src/data/videos.ts');
await vite.close();

const ROOT = 'src/content/lessons';
const unitFiles = (l) => (existsSync(`${ROOT}/${l}`) ? readdirSync(`${ROOT}/${l}`).filter((f) => f.endsWith('.mdx')).sort() : []);
const known = new Set(ALL_LESSONS.flatMap((l) => [l, ...unitFiles(l).map((f) => `${l}/${f.slice(0, -4)}`)]));
const PAGES = /^\/(topics\/[a-z0-9-]+|practice|exam|formulas|videos|simulations|resources)?\/?([#?].*)?$/;

const units = [];
for (const lesson of ALL_LESSONS) for (const f of unitFiles(lesson)) {
  const id = `${lesson}/${f.slice(0, -4)}`;
  const src = readFileSync(`${ROOT}/${id}.mdx`, 'utf8');
  const fm = src.split('---')[1];
  const get = (k) => fm.match(new RegExp(`^${k}: *(.+)$`, 'm'))?.[1] ?? '';
  const own = EXERCISES.filter((e) => e.unit === id);
  const practice = own.filter((e) => e.use !== 'quiz'), quiz = own.filter((e) => e.use === 'quiz');
  const videos = VIDEOS.filter((v) => v.units?.includes(id));
  const sims = [...src.matchAll(/<Sim\b[^>]*\sname\s*=\s*["']([^"']+)["']/g)].map(m => m[1]);
  const figures = [...src.matchAll(/<(FnPlot|Plot|Solid|Terms|TermRow|Figure)\b/g)].length;
  const links = [...src.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
  const broken = links.filter((h) => h.startsWith('/ideas/') ? !existsSync(`src/content/ideas/${h.slice(7).replace(/\/?([#?].*)?$/, '')}.mdx`) : (h.startsWith('/lessons/') ? !known.has(h.slice(9).replace(/\/?([#?].*)?$/, '')) : !PAGES.test(h)));
  units.push({
    id, lesson, title: get('title').replace(/^['"]|['"]$/g, ''), minutes: +get('minutes'), level: +get('level'), words: countWords(src),
    sims, figures, interactive: existsSync(`src/data/guides/${id}.json`), examples: (src.match(/<Example\b/g) ?? []).length,
    practice, quiz, videos, broken, last: f === unitFiles(lesson).at(-1),
    byLevel: [1, 2, 3, 4].map((l) => practice.filter((e) => e.level === l).length),
    noHint: practice.flatMap((e) => e.parts).filter((p) => !p.hints?.length).length,
  });
}

const issues = (x) => [
  x.minutes > 8 && `${x.minutes} דקות`,
  !x.sims.length && !x.figures && !x.interactive && 'אין שום המחשה',
  !x.interactive && 'אין שיעור אינטראקטיבי',
  x.examples < (x.last ? 1 : 2) && `דוגמאות: ${x.examples}`,
  x.practice.length < unitPolicy.minPractice(x.lesson.split('/')[0]) && `תרגול: ${x.practice.length}`,
  !x.last && x.practice.length && Math.max(...x.practice.map((e) => e.level)) === Math.min(...x.practice.map((e) => e.level)) && 'כל התרגול באותה רמה',
  x.last && !x.byLevel[3] && 'אין שאלה ברמה 4 בחלק המסכם',
  (x.quiz.length < unitPolicy.minQuiz || x.quiz.length > unitPolicy.maxQuiz) && `מבחן: ${x.quiz.length}`,
  !x.videos.length && 'אין סרטון',
  x.noHint && `${x.noHint} סעיפים בלי רמז`,
  x.broken.length && `קישור שבור: ${x.broken.join(' ')}`,
].filter(Boolean);

const reportOnly = process.argv.includes('--report-only');
if (!reportOnly) mkdirSync('docs/review', { recursive: true });
const out = ['# מצב החלקים', '', 'נוצר על ידי `node scripts/audit/units.mjs`. לא לערוך ידנית.', '',
  'פערים הם דיווח בלבד, התוכן עדיין נכתב. "המחשה" = סימולציה או ציור בדף הקריאה. "תרגול" = מספר לפי רמות 1/2/3/4.', ''];
const split = ALL_LESSONS.filter((l) => unitFiles(l).length);
out.push(`${split.length} מתוך ${ALL_LESSONS.length} שיעורים פוצלו, ${units.length} חלקים. עם סרטון: ${units.filter((x) => x.videos.length).length}. עם המחשה: ${units.filter((x) => x.sims.length || x.figures).length}. עם שיעור אינטראקטיבי: ${units.filter((x) => x.interactive).length}.`, '');
for (const t of TOPICS) {
  out.push(`## ${t.title}`, '');
  const rows = units.filter((x) => t.lessons.includes(x.lesson));
  const waiting = t.lessons.filter((l) => !split.includes(l));
  if (waiting.length) out.push(`עוד לא פוצלו: ${waiting.map((l) => `\`${l}\`${existsSync(`${ROOT}/${l}.mdx`) ? '' : ' (אין עדיין טקסט)'}`).join(', ')}`, '');
  if (!rows.length) continue;
  out.push('| חלק | רמה | דק׳ | מילים | המחשה | אינטר׳ | דוג׳ | תרגול | מבחן | סרטון | הערות |', '|---|---|---|---|---|---|---|---|---|---|---|');
  for (const x of rows) out.push(`| \`${x.id.split('/').slice(1).join('/')}\` ${x.title} | ${x.level} | ${x.minutes} | ${x.words} | ${[...x.sims, x.figures ? `${x.figures} ציור` : ''].filter(Boolean).join(', ') || '-'} | ${x.interactive ? 'כן' : '-'} | ${x.examples} | ${x.byLevel.join('/')} | ${x.quiz.length} | ${x.videos.length || '-'} | ${issues(x).filter((s) => !['אין סרטון', 'אין שיעור אינטראקטיבי'].includes(s)).join('; ')} |`);
  out.push('');
}
if (!reportOnly) writeFileSync('docs/review/status.md', out.join('\n'));

const WAS = { full: 'היה מלא', part: 'היה חלקי', none: '**לא היה**' };
const tech = ['# מפת הטכניקות לשאלון 572, מיקוד 2027', '',
  'נוצר מ־`scripts/audit/techniques.mjs`. הרשימה נגזרה ממסמך המיקוד של משרד החינוך, מהפירוט של רועי גבע ומ־`EXAM_MAP`, ולא מהשיעורים.',
  '"לפני הפיצול" = האם השיעורים הארוכים והתרגילים הישנים כיסו את הטכניקה. "חלק שמלמד" מתמלא אחרי שקראתי את החלק.',
  'לא במיקוד, ולכן לא ברשימה: נפח גוף סיבוב, אסימפטוטה משופעת, סדרה חשבונית עם מרוכבים, גליל, חרוט, כדור, טריגונומטריה או שורש בתוך חקירה.', ''];
for (const t of TOPICS.filter(t => Object.hasOwn(TECHNIQUES, t.id))) {
  tech.push(`## ${t.title}`, '', '| # | טכניקה | נשאלה ב־ | לפני הפיצול | חלק שמלמד | תרגול | מבחן |', '|---|---|---|---|---|---|---|');
  for (const [id, name, asked, was, where = []] of TECHNIQUES[t.id]) {
    const hit = where.map((w) => units.find((x) => x.id.startsWith(`${w}-`))).filter(Boolean);
    tech.push(`| ${id} | ${name} | ${asked} | ${WAS[was]} | ${hit.map((x) => `\`${x.id.split('/').slice(1).join('/')}\``).join('<br>') || '-'} | ${hit.flatMap((x) => x.practice).length || '-'} | ${hit.flatMap((x) => x.quiz).length || '-'} |`);
  }
  tech.push('');
}
if (!reportOnly) writeFileSync('docs/review/techniques.md', tech.join('\n'));
for (const x of units) if (issues(x).length) console.log(`${x.id}: ${issues(x).join('; ')}`);
