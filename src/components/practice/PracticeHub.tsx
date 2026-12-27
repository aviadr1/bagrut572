import { useEffect, useMemo, useRef, useState } from 'react';
import { topicsOf, type Course } from '../../data/courses';
import type { TopicId } from '../../data/curriculum';
import { decodeIndex } from '../../lib/exercise-index';
import type { Brief } from '../../data/types';
import { filterExercises, forBrowsing, forPractice, groupsOf, NO_FILTERS, parseQuery, progressByTopic, smartSet, statusOf, stepsOf, toQuery, type Filters, type Level, type Query, type StatusFilter } from '../../lib/practice';
import { exportProgress, getResults, importProgress, onProgressChange, resetProgress, type Results } from '../../lib/progress';
import type { SitePage } from '../../lib/site';
import { useCourse } from '../../lib/use-course';
import { plainMath } from '../../lib/plain-math';
import type { Slab, View } from '../../lib/spiral-picker';
import LazyExercise from './LazyExercise';
import SpiralPicker from './SpiralPicker';
import QuickPractice from './QuickPractice';
import './PracticeHub.css';

const PAGE = 10;
const LEVELS: [Level, string][] = [[1, 'קל'], [2, 'רגיל'], [3, 'מאתגר'], [4, 'רמת בגרות']];
const STATUSES: [StatusFilter, string][] = [['new', 'חדש'], ['wrong', 'טעיתי או לא סיימתי'], ['solved', 'נפתר']];
const count = (n: number) => (n === 1 ? 'תרגיל אחד' : `${n} תרגילים`);

interface Props { /** all exercises, without their content: lib/exercise-index.ts */ index: string; /** lesson or unit id to its Hebrew title, from the content collection */ lessonTitles: Record<string, string>; /** other ways to practise, each with the courses that have it */ more: (SitePage & { courses: string[] })[] }
/** Everything here follows the chosen course. */
export default function PracticeHub(props: Props) {
  const course = useCourse();
  return <Hub key={course.id} course={course} {...props} />;
}

function Hub({ course, index, lessonTitles, more: ways }: Props & { course: Course }) {
  const [{ TOPICS, MINE, POOL, EXERCISES, ANY, byId }] = useState(() => {
    const ALL = decodeIndex(index), ANY = forPractice(ALL); // ANY: of every course, so that a shared set always opens
    const TOPICS = topicsOf(course), ids = new Set(TOPICS.map((t) => t.id)), MINE = ALL.filter((e) => ids.has(e.topic));
    return { TOPICS, MINE, POOL: forPractice(MINE), EXERCISES: forBrowsing(MINE), ANY, byId: new Map(ANY.map((e) => [e.id, e])) };
  });
  const [query, setQuery] = useState<Query>({ ...NO_FILTERS, set: null });
  // The list is fixed when the filters change, so a card does not disappear the moment it is solved.
  const [list, setList] = useState<Brief[]>(EXERCISES);
  const [listOpen, setListOpen] = useState(false);
  const [chosen, setChosen] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const [results, setResults] = useState<Results>({});
  const [size, setSize] = useState(6);
  const top = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLDivElement>(null);

  const show = (q: Query) => {
    setQuery(q);
    setList(q.set ? q.set.map((id) => byId.get(id)!) : filterExercises(EXERCISES, q, getResults()));
    setShown(PAGE);
    setChosen(null);
    if (q.level || q.status) setListOpen(true);
  };
  useEffect(() => {
    const fromUrl = () => show(parseQuery(location.search, ANY));
    const refresh = () => setResults(getResults());
    fromUrl(); refresh();
    addEventListener('popstate', fromUrl);
    const off = onProgressChange(refresh);
    return () => { removeEventListener('popstate', fromUrl); off(); };
  }, []);

  const go = (q: Query) => { show(q); history.pushState(null, '', location.pathname + toQuery(q)); };
  const setFilter = (change: Partial<Filters>) => go({ ...query, ...change, set: null, quick: false });
  const toTop = () => requestAnimationFrame(() => { if (top.current!.getBoundingClientRect().top < 0) top.current!.scrollIntoView({ block: 'start' }); });
  const pick = (topic: TopicId | null) => { setListOpen(false); go({ ...NO_FILTERS, topic, set: null }); toTop(); };
  const openSet = (set: string[]) => { go({ ...NO_FILTERS, topic: query.topic, set }); toTop(); };
  const build = () => {
    const pool = query.topic ? POOL.filter((e) => e.topic === query.topic) : POOL;
    openSet(smartSet(pool, getResults(), size, Math.random, MINE).map((e) => e.id));
  };
  const more = () => {
    const from = shown;
    setShown(from + PAGE);
    requestAnimationFrame(() => { const next = cards.current?.children[from]; (next?.querySelector('h3') ?? next)?.scrollIntoView({ block: 'center' }); });
  };

  const topics = useMemo(() => progressByTopic(EXERCISES, results, TOPICS), [results]);
  const total = EXERCISES.length, solved = topics.reduce((s, t) => s + t.solved, 0);
  const topic = TOPICS.find((t) => t.id === query.topic);
  const units = useMemo(() => (query.lesson ? [...new Set(EXERCISES.filter((e) => e.lesson === query.lesson && e.unit).map((e) => e.unit!))].sort() : []), [query.lesson]);
  const filtered = query.topic || query.level || query.status;

  // The spiral: topics, then the units of a topic, then the exercises of a unit or of a set.
  const groups = useMemo(() => (query.topic ? groupsOf(EXERCISES, query.topic) : []), [query.topic]);
  const group = query.set ? undefined : groups.find((g) => g.id === query.unit) ?? (groups.filter((g) => g.lesson === query.lesson).length === 1 ? groups.find((g) => g.lesson === query.lesson) : undefined);
  const current = query.set ? query.set.map((id) => byId.get(id)!) : group?.list;
  const isSolved = (e: Brief) => statusOf(e, results) === 'solved';
  const name = (id: string) => plainMath(lessonTitles[id] ?? id);
  // Without a choice: the first exercise that was not solved when the list was opened.
  const place = query.set ? `set:${query.set.join()}` : group?.id ?? query.topic ?? '';
  const initial = useMemo(() => current?.find((e) => statusOf(e, getResults()) !== 'solved')?.id ?? current?.[0]?.id, [place]);
  const at = current ? Math.max(0, current.findIndex((e) => e.id === (chosen ?? initial))) : 0;
  const exercise = current?.[at];
  const groupAfter = group && groups[groups.indexOf(group) + 1];
  const showCard = () => requestAnimationFrame(() => card.current?.scrollIntoView({ block: 'start' }));
  const view = useMemo((): View => {
    if (current) return {
      at, tapActs: true, onChoose: (i) => setChosen(current[i].id), onAction: showCard,
      back: { label: query.set ? 'כל התרגילים' : 'כל היחידות', run: () => pick(query.topic) },
      context: query.set ? `הסט שלכם, נפתרו ${current.filter(isSolved).length} מתוך ${current.length}` : `להסבר: ${name(group!.id)}`, contextHref: group && `/lessons/${group.id}/`,
      slabs: current.map((e, i): Slab => {
        const s = statusOf(e, results);
        return { topic: e.topic, label: String(i + 1), done: s === 'solved', tag: LEVELS[e.level - 1][1], title: plainMath(e.title), action: 'לתרגיל',
          meta: `תרגיל ${i + 1} מתוך ${current.length}${s === 'solved' ? ', נפתר' : s === 'new' ? '' : ', עוד לא נפתר'}` };
      }),
    };
    if (topic) {
      const total = groups.reduce((s, g) => s + g.list.length, 0), done = groups.reduce((s, g) => s + g.list.filter(isSolved).length, 0);
      const left = (g: (typeof groups)[number]) => !g.list.every(isSolved), started = groups.findLastIndex((g) => g.list.some(isSolved));
      const from = query.lesson ? groups.findIndex((g) => g.lesson === query.lesson) : Math.max(0, started);
      const next = groups.findIndex((g, i) => i >= from && left(g));
      return {
        at: next < 0 ? Math.max(0, from) : next, onAction: (i) => { go({ ...NO_FILTERS, topic: topic.id, lesson: groups[i].lesson, unit: groups[i].id === groups[i].lesson ? null : groups[i].id, set: null }); },
        back: { label: 'כל הנושאים', run: () => pick(null) }, context: `${topic.title}, ${count(total)}${done ? `, נפתרו ${done}` : ''}`,
        slabs: groups.map((g): Slab => {
          const n = g.list.filter(isSolved).length;
          return { topic: topic.id, label: String(g.n), group: g.lesson, done: n === g.list.length, tag: `שיעור ${g.lessonNo}: ${name(g.lesson)}`, title: name(g.id), action: n && n < g.list.length ? 'להמשיך לתרגל' : 'לתרגל',
            meta: `יחידה ${g.n} מתוך ${g.of}, ${count(g.list.length)}${n ? `, נפתרו ${n}` : ''}` };
        }),
      };
    }
    return {
      at: null, tapActs: true, prompt: { title: 'מה מתרגלים היום?', meta: 'נוגעים בנושא ובוחרים יחידה.' }, onAction: (i) => pick(TOPICS[i].id),
      slabs: topics.map((t): Slab => ({ topic: t.id, label: TOPICS.find((x) => x.id === t.id)!.short ?? t.title, word: true, done: t.total > 0 && t.solved === t.total, title: t.title, action: 'לפתוח', meta: `${count(t.total)}${t.solved ? `, נפתרו ${t.solved}` : ''}` })),
    };
  }, [place, results, at, query.lesson]);
  const cardOf = (e: Brief) => {
    const steps = stepsOf(ANY, e.id);
    return (
      <div key={e.id} className="hub-item">
        <LazyExercise brief={e} />
        {steps.length > 0 && <button type="button" className="btn btn-quiet" onClick={() => openSet(steps.map((s) => s.id))}>קשה מדי? לפרק ל־{steps.length} צעדים</button>}
        {e.from && byId.has(e.from) && <button type="button" className="btn btn-quiet" onClick={() => openSet([e.from!])}>חזרה לשאלה המלאה</button>}
      </div>
    );
  };

  if (query.quick) return (
    <QuickPractice all={POOL} topic={query.topic} onExit={() => go({ ...NO_FILTERS, topic: query.topic, set: null })}
      onTopic={(t) => { const q = { ...NO_FILTERS, topic: t, set: null, quick: true }; setQuery(q); history.replaceState(null, '', location.pathname + toQuery(q)); }} />
  );
  return (
    <div className="hub">
      <div className="hub-pick" ref={top}><SpiralPicker view={view} place={place} depth={current ? 2 : topic ? 1 : 0} label="בחירת תרגיל" /></div>

      {exercise && <section className="hub-now" ref={card} aria-label="התרגיל שבחרתם">
        {cardOf(exercise)}
        <p className="hub-row">
          {current![at + 1] ? <button type="button" className="btn btn-primary" onClick={() => { setChosen(current![at + 1].id); showCard(); }}>התרגיל הבא</button>
            : groupAfter ? <button type="button" className="btn btn-primary" onClick={() => { go({ ...NO_FILTERS, topic: query.topic, lesson: groupAfter.lesson, unit: groupAfter.id === groupAfter.lesson ? null : groupAfter.id, set: null }); toTop(); }}>ליחידה הבאה: {name(groupAfter.id)}</button>
              : <button type="button" className="btn btn-primary" onClick={() => pick(query.topic)}>{query.set ? 'חזרה לכל התרגילים' : 'חזרה ליחידות'}</button>}
        </p>
      </section>}

      {!topic && !query.set && <section aria-labelledby="hub-progress">
        <h2 id="hub-progress">כל הנושאים</h2>
        <p>{solved === 0 ? `יש כאן ${total} תרגילים${POOL.length > total ? `, ועוד ${POOL.length - total} צעדים קצרים שמפרקים את השאלות הארוכות` : ''}. כאן יסומן כמה פתרתם.` : <>פתרתם <strong>{solved}</strong> מתוך {total}.</>}</p>
        <ul className="hub-topics">
          {topics.filter((t) => t.total > 0).map((t) => (
            <li key={t.id}>
              <button type="button" className="hub-topic" data-topic={t.id} onClick={() => pick(t.id)}>
                <span className="hub-topic-name">{t.title}</span>
                <span className="hub-topic-count">{t.solved ? `נפתרו ${t.solved} מתוך ${t.total}` : count(t.total)}{t.open > 0 && `, ${t.open} להשלמה`}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4l-9 8 9 8z" /></svg>
                <span className="hub-bar" aria-hidden="true"><span className="hub-bar-solved" style={{ inlineSize: `${(100 * t.solved) / t.total}%` }} /><span className="hub-bar-open" style={{ inlineSize: `${(100 * t.open) / t.total}%` }} /></span>
              </button>
            </li>
          ))}
        </ul>
      </section>}

      {!query.set && <details className="hub-list" open={listOpen} onToggle={(e) => setListOpen(e.currentTarget.open)}>
        <summary>{topic ? `כל התרגילים ב${topic.title}, ברשימה` : 'כל התרגילים ברשימה, לפי רמה ומצב'}</summary>
        {listOpen && <>
          <div className="hub-filters">
            <div className="hub-row">
              <label className="field"><span>נושא</span>
                <select value={query.topic ?? ''} onChange={(e) => setFilter({ topic: (e.target.value || null) as TopicId | null, lesson: null, unit: null })}>
                  <option value="">כל הנושאים</option>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
                </select>
              </label>
              {units.length > 0 && <label className="field"><span>יחידה</span>
                <select value={query.unit ?? ''} onChange={(e) => setFilter({ unit: e.target.value || null })}>
                  <option value="">כל היחידות</option>{units.map((u) => <option key={u} value={u}>{name(u)}</option>)}
                </select>
              </label>}
            </div>
            {topic && topic.lessons.length > 1 && <Chips label="שיעור" options={topic.lessons.map((l): [string, string] => [l, name(l)])} value={query.lesson} onPick={(lesson) => setFilter({ lesson, unit: null })} />}
            <Chips label="רמה" options={LEVELS} value={query.level} onPick={(level) => setFilter({ level })} />
            <Chips label="מצב" options={STATUSES} value={query.status} onPick={(status) => setFilter({ status })} />
            <p className="hub-row"><span role="status">{list.length ? `נמצאו ${count(list.length)}.` : 'אין תרגילים שמתאימים לבחירה.'}</span>
              {filtered && <button type="button" className="btn btn-quiet" onClick={() => go({ ...NO_FILTERS, set: null })}>ניקוי הסינון</button>}</p>
          </div>
          <div ref={cards}>{list.slice(0, shown).map(cardOf)}</div>
          {shown < list.length && <p className="hub-more"><button type="button" className="btn" onClick={more}>עוד {Math.min(PAGE, list.length - shown)} תרגילים</button><span className="muted num">מוצגים {shown} מתוך {list.length}</span></p>}
        </>}
      </details>}

      <section className="hub-links" aria-labelledby="hub-more">
        <h2 id="hub-more">עוד דרכים לתרגל</h2>
        <ul>{ways.filter((p) => p.courses.includes(course.id)).map((p) => <li key={p.href}><a href={p.href}><strong>{p.name}</strong><span>{p.text}</span></a></li>)}</ul>
      </section>

      <section className="hub-smart" aria-labelledby="hub-smart">
        <h2 id="hub-smart">סט לפי הטעויות שלכם</h2>
        <p>נרכיב לכם סט קצר: קודם תרגילים שטעיתם בהם, אחר כך חדשים מהשיעורים שבהם היו טעויות.</p>
        <div className="hub-row">
          <label className="field"><span>מספר תרגילים</span>
            <select value={size} onChange={(e) => setSize(Number(e.target.value))}>{[5, 6, 7, 8, 9, 10].map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <button type="button" className="btn btn-primary" onClick={build}>{query.set ? 'סט חדש' : 'הרכבת סט'}{topic ? ` ב${topic.title}` : ''}</button>
        </div>
      </section>

      <section>
        <Backup hasProgress={Object.keys(results).length > 0} onReset={() => show(query)} />
      </section>
    </div>
  );
}

function Chips<T extends string | number>({ label, options, value, onPick }: { label: string; options: [T, string][]; value: T | null; onPick: (v: T | null) => void }) {
  return (
    <div className="hub-chips" role="group" aria-label={label}>
      <span className="hub-chips-label" aria-hidden="true">{label}</span>
      {options.map(([v, text]) => <button key={v} type="button" className="chip" aria-pressed={value === v} onClick={() => onPick(value === v ? null : v)}>{text}</button>)}
    </div>
  );
}

function Backup({ hasProgress, onReset }: { hasProgress: boolean; onReset: () => void }) {
  const [message, setMessage] = useState('');
  const [asking, setAsking] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const save = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'bagrut572-progress.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('הקובץ נשמר במכשיר.');
  };
  const load = async (f: File | undefined) => {
    if (!f) return;
    const ok = await f.text().then(importProgress, () => false);
    setMessage(ok ? 'ההתקדמות נטענה ומוזגה עם מה שכבר היה כאן.' : 'זה לא קובץ התקדמות של האתר. שום דבר לא השתנה.');
    if (ok) onReset();
  };
  return (
    <details className="hub-backup">
      <summary>גיבוי, העברה למכשיר אחר ואיפוס</summary>
      <p>ההתקדמות נשמרת רק בדפדפן הזה. כדי להמשיך במכשיר אחר, שמרו קובץ וטענו אותו שם.</p>
      <div className="hub-row">
        <button type="button" className="btn" disabled={!hasProgress} onClick={save}>שמירה לקובץ</button>
        <button type="button" className="btn" onClick={() => file.current?.click()}>טעינה מקובץ</button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => { void load(e.target.files?.[0]); e.target.value = ''; }} />
        {asking ? <>
          <button type="button" className="btn hub-danger" onClick={() => { resetProgress(); setAsking(false); setMessage('ההתקדמות אופסה.'); onReset(); }}>כן, למחוק הכול</button>
          <button type="button" className="btn btn-quiet" onClick={() => setAsking(false)}>ביטול</button>
        </> : <button type="button" className="btn btn-quiet" onClick={() => setAsking(true)}>איפוס</button>}
      </div>
      <p role="status">{asking ? 'האיפוס מוחק את כל התוצאות ואת סימוני השיעורים. אין דרך לשחזר בלי קובץ גיבוי.' : message}</p>
    </details>
  );
}
