import { useEffect, useMemo, useRef, useState } from 'react';
import { TOPICS, type TopicId } from '../../data/curriculum';
import { EXERCISES as ALL } from '../../data/exercises';
import type { Exercise } from '../../data/types';
import { filterExercises, forBrowsing, forPractice, NO_FILTERS, parseQuery, progressByTopic, smartSet, stepsOf, toQuery, type Filters, type Level, type Query, type StatusFilter } from '../../lib/practice';
import { exportProgress, getResults, importProgress, onProgressChange, resetProgress, type Results } from '../../lib/progress';
import { SECTIONS } from '../../lib/site';
import ExerciseCard from './ExerciseCard';
import QuickPractice from './QuickPractice';
import './PracticeHub.css';

const EXERCISES = forBrowsing(ALL);
const POOL = forPractice(ALL);
const PAGE = 10;
const MORE = SECTIONS.find((s) => s.id === 'practice')!.pages;
const LEVELS: [Level, string][] = [[1, 'חימום'], [2, 'רגיל'], [3, 'מאתגר'], [4, 'רמת בגרות']];
const STATUSES: [StatusFilter, string][] = [['new', 'חדש'], ['wrong', 'טעיתי או לא סיימתי'], ['solved', 'נפתר']];
const count = (n: number) => (n === 1 ? 'תרגיל אחד' : `${n} תרגילים`);
const byId = new Map(POOL.map((e) => [e.id, e]));

/** lessonTitles: lesson or unit id to its Hebrew title, from the content collection. */
export default function PracticeHub({ lessonTitles }: { lessonTitles: Record<string, string> }) {
  const [query, setQuery] = useState<Query>({ ...NO_FILTERS, set: null });
  // The list is fixed when the filters change, so a card does not disappear the moment it is solved.
  const [list, setList] = useState<Exercise[]>(EXERCISES);
  const [shown, setShown] = useState(PAGE);
  const [results, setResults] = useState<Results>({});
  const [size, setSize] = useState(6);
  const listHead = useRef<HTMLHeadingElement>(null);
  const cards = useRef<HTMLDivElement>(null);

  const show = (q: Query) => {
    setQuery(q);
    setList(q.set ? q.set.map((id) => byId.get(id)!) : filterExercises(EXERCISES, q, getResults()));
    setShown(q.set ? q.set.length : PAGE);
  };
  useEffect(() => {
    const fromUrl = () => show(parseQuery(location.search, POOL));
    const refresh = () => setResults(getResults());
    fromUrl(); refresh();
    addEventListener('popstate', fromUrl);
    const off = onProgressChange(refresh);
    return () => { removeEventListener('popstate', fromUrl); off(); };
  }, []);

  const go = (q: Query) => { show(q); history.pushState(null, '', location.pathname + toQuery(q)); };
  const setFilter = (change: Partial<Filters>) => go({ ...query, ...change, set: null, quick: false });
  const pick = (topic: TopicId | null) => {
    setFilter({ topic, lesson: null, unit: null });
    if (topic) requestAnimationFrame(() => { listHead.current?.scrollIntoView({ block: 'start' }); listHead.current?.focus({ preventScroll: true }); });
  };
  const build = () => {
    const pool = query.topic ? POOL.filter((e) => e.topic === query.topic) : POOL;
    go({ ...NO_FILTERS, topic: query.topic, set: smartSet(pool, getResults(), size, Math.random, ALL).map((e) => e.id) });
    requestAnimationFrame(() => listHead.current?.focus());
  };
  const openSet = (set: string[]) => { go({ ...NO_FILTERS, topic: query.topic, set }); requestAnimationFrame(() => listHead.current?.focus()); };
  const more = () => {
    const from = shown;
    setShown(from + PAGE);
    requestAnimationFrame(() => (cards.current?.children[from]?.querySelector('h3') as HTMLElement | null)?.scrollIntoView({ block: 'center' }));
  };

  const topics = useMemo(() => progressByTopic(EXERCISES, results), [results]);
  const total = EXERCISES.length, solved = topics.reduce((s, t) => s + t.solved, 0);
  const topic = TOPICS.find((t) => t.id === query.topic);
  const units = useMemo(() => (query.lesson ? [...new Set(EXERCISES.filter((e) => e.lesson === query.lesson && e.unit).map((e) => e.unit!))].sort() : []), [query.lesson]);
  const filtered = query.topic || query.level || query.status;
  const inSet = query.set ? list.filter((e) => filterExercises([e], { ...NO_FILTERS, status: 'solved' }, results).length).length : 0;

  if (query.quick) return (
    <QuickPractice all={POOL} topic={query.topic} onExit={() => go({ ...NO_FILTERS, topic: query.topic, set: null })}
      onTopic={(t) => { const q = { ...NO_FILTERS, topic: t, set: null, quick: true }; setQuery(q); history.replaceState(null, '', location.pathname + toQuery(q)); }} />
  );
  return (
    <div className="hub">
      <section aria-labelledby="hub-progress">
        <h2 id="hub-progress">תרגול לפי נושא</h2>
        <p>{solved === 0 ? `באתר ${count(total)}. כאן יסומן כמה פתרתם בכל נושא.` : <>פתרתם <strong>{solved}</strong> מתוך {total}.</>}</p>
        <ul className="hub-topics">
          {topics.filter((t) => t.total > 0).map((t) => (
            <li key={t.id}>
              <button type="button" className="hub-topic" data-topic={t.id} aria-pressed={query.topic === t.id} onClick={() => pick(query.topic === t.id ? null : t.id)}>
                <span className="hub-topic-name">{t.title}</span>
                <span className="num hub-topic-count">{t.solved} מתוך {t.total}{t.open > 0 && <span className="hub-open">{t.open} להשלמה</span>}</span>
                <span className="hub-bar" aria-hidden="true"><span className="hub-bar-solved" style={{ inlineSize: `${(100 * t.solved) / t.total}%` }} /><span className="hub-bar-open" style={{ inlineSize: `${(100 * t.open) / t.total}%` }} /></span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {(filtered || query.set) && <section aria-labelledby="hub-list">
        <h2 id="hub-list" ref={listHead} tabIndex={-1}>{query.set ? 'הסט שלכם' : topic ? topic.title : 'תרגילים'}</h2>
        {query.set ? (
          <p className="hub-row">
            <span role="status">נפתרו {inSet} מתוך {list.length}.</span>
            <button type="button" className="btn btn-quiet" onClick={() => go({ ...NO_FILTERS, topic: query.topic, set: null })}>חזרה לכל התרגילים</button>
          </p>
        ) : (
          <div className="hub-filters">
            <div className="hub-row">
              <label className="field"><span>נושא</span>
                <select value={query.topic ?? ''} onChange={(e) => setFilter({ topic: (e.target.value || null) as TopicId | null, lesson: null, unit: null })}>
                  <option value="">כל הנושאים</option>{TOPICS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
                </select>
              </label>
              {units.length > 0 && <label className="field"><span>יחידה</span>
                <select value={query.unit ?? ''} onChange={(e) => setFilter({ unit: e.target.value || null })}>
                  <option value="">כל היחידות</option>{units.map((u) => <option key={u} value={u}>{lessonTitles[u] ?? u}</option>)}
                </select>
              </label>}
            </div>
            {topic && topic.lessons.length > 1 && <Chips label="שיעור" options={topic.lessons.map((l): [string, string] => [l, (lessonTitles[l] ?? l).replace(/\$/g, '')])} value={query.lesson} onPick={(lesson) => setFilter({ lesson, unit: null })} />}
            <Chips label="רמה" options={LEVELS} value={query.level} onPick={(level) => setFilter({ level })} />
            <Chips label="מצב" options={STATUSES} value={query.status} onPick={(status) => setFilter({ status })} />
            <p className="hub-row"><span role="status">{list.length ? `נמצאו ${count(list.length)}.` : 'אין תרגילים שמתאימים לבחירה.'}</span>
              {filtered && <button type="button" className="btn btn-quiet" onClick={() => go({ ...NO_FILTERS, set: null })}>ניקוי הסינון</button>}</p>
          </div>
        )}
        <div ref={cards}>{list.slice(0, shown).map((e) => {
          const steps = stepsOf(POOL, e.id);
          return (
            <div key={e.id} className="hub-item">
              <ExerciseCard exercise={e} />
              {steps.length > 0 && <button type="button" className="btn btn-quiet" onClick={() => openSet(steps.map((s) => s.id))}>קשה מדי? לפרק ל־{steps.length} צעדים</button>}
              {e.from && byId.has(e.from) && <button type="button" className="btn btn-quiet" onClick={() => openSet([e.from!])}>חזרה לשאלה המלאה</button>}
            </div>
          );
        })}</div>
        {shown < list.length && <p className="hub-more"><button type="button" className="btn" onClick={more}>עוד {Math.min(PAGE, list.length - shown)} תרגילים</button><span className="muted num">מוצגים {shown} מתוך {list.length}</span></p>}
      </section>}

      <section className="hub-links" aria-labelledby="hub-more">
        <h2 id="hub-more">עוד דרכים לתרגל</h2>
        <ul>{MORE.map((p) => <li key={p.href}><a href={p.href}><strong>{p.name}</strong><span>{p.text}</span></a></li>)}</ul>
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
