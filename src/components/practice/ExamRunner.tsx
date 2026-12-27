import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { ExamPart } from '../../data/mock-exams';
import { parseAnswer, preview } from '../../lib/answers';
import MathText from '../MathText';
import Figure from './Figure';
import { KEYS, shown } from './ExerciseCard';
import { addTime, autoGrade, clock, limit, load, partKey, save, saveScore, score, shareOf, startExam, toReview, whyNot, type Exam, type ExamQuestion, type ExamState, type Rules } from './examState';
import './ExerciseCard.css';
import './ExamSimulator.css';

const LETTERS = 'אבגדהוזחטי';
const label = (p: ExamPart, i: number) => p.label ?? LETTERS[i];
const pts = (n: number) => String(Math.round(n * 10) / 10);
/** Chapters in order; one empty name when the exam has none. */
const chaptersOf = (e: Exam) => [...new Set(e.questions.map((q) => q.chapter))];

export type Links = Record<string, { href: string; title: string }>;
/** The words that differ between a mock exam of a bagrut paper and a class test. */
export interface Words {
  /** 'הבחינה' */ the: string; /** 'בחינה' in "back to the exam" */ to: string; /** end of the results */ done: string; /** end of the solutions */ list: string;
  /** beside the working time */ partial: string; loading: string;
  /** heading and rules of the printed exam */ paper: (e: Exam) => { title: string; rules: ReactNode };
  /** the name of a chapter on paper and in solutions, without 'פרק' */ chapters?: Record<string, string>;
}
interface PickerProps { start: (id: string, extra: boolean, noClock?: boolean) => void; view: (id: string) => void; print: (e: Exam) => void }
export interface Kind { exams: Exam[]; rules: Rules; words: Words; Picker: (p: PickerProps) => ReactNode; /** the student may work without a clock */ clockOff?: boolean; /** a link to the unit under every graded part */ partLinks?: boolean; /** show the list before the saved exam is read */ listFirst?: boolean }
/** One exam at a time: choosing, working with a clock, grading, solutions, and the printed paper. Kinds: ExamSimulator (572), ClassTests (grades). */
export default function ExamRunner({ kind, links }: { kind: Kind; /** lesson or unit id -> the page to review */ links: Links }) {
  const { exams, rules, words, Picker } = kind;
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<ExamState | null>(null);
  const [viewing, setViewing] = useState<string | null>(null);
  const [printing, setPrinting] = useState<Exam | null>(null);
  const [stored, setStored] = useState(true);
  const top = useRef<HTMLDivElement>(null);
  const exam = exams.find((e) => e.id === state?.examId);
  const viewed = exams.find((e) => e.id === viewing);

  useEffect(() => { setState(load(exams, rules)); setReady(true); }, []);
  useEffect(() => { if (ready) setStored(save(state, rules)); }, [state, ready]);
  useEffect(() => {
    const mode = state?.phase ?? (viewed ? 'view' : undefined);
    if (mode) document.body.dataset.exam = mode; else delete document.body.dataset.exam;
    return () => { delete document.body.dataset.exam; };
  }, [state?.phase, !state, !!viewed]);

  const go = (next: ExamState | null) => { setViewing(null); setState(next); requestAnimationFrame(() => { top.current?.scrollIntoView(); top.current?.focus({ preventScroll: true }); }); };
  const openSolutions = (id: string) => { setViewing(id); requestAnimationFrame(() => { top.current?.scrollIntoView(); top.current?.focus({ preventScroll: true }); }); };
  const start = (e: Exam, extra: boolean, noClock = false) => go(startExam(e, extra, rules, noClock));
  const print = (e: Exam) => { flushSync(() => setPrinting(e)); window.print(); };

  return (
    <div className="exam" ref={top} tabIndex={-1}>
      <div className="exam-screen">
        {!stored && state && <p className="card" role="status">הדפדפן חוסם שמירה. אל תרעננו את הדף: התשובות יימחקו.</p>}
        {!ready && !kind.listFirst ? <p className="muted">{words.loading}</p>
          : (!state || !exam) && viewed ? <SolutionsView exam={viewed} words={words} links={links} back={() => setViewing(null)} start={(extra) => start(viewed, extra)} />
          : !state || !exam ? <Picker start={(id, extra, noClock) => start(exams.find((e) => e.id === id)!, extra, noClock)} view={openSolutions} print={print} />
          : state.phase === 'run' ? <Run exam={exam} kind={kind} state={state} set={setState} submit={() => go({ ...state, phase: 'review' })} quit={() => go(null)} print={print} />
          : <Review exam={exam} kind={kind} state={state} set={setState} links={links} quit={() => go(null)} />}
      </div>
      {printing && <Paper exam={printing} words={words} />}
    </div>
  );
}

function SolutionsView({ exam, words, links, back, start }: { exam: Exam; words: Words; links: Links; back: () => void; start: (extra: boolean) => void }) {
  return (
    <section aria-label={`פתרונות ${exam.title}`}>
      <div className="exam-bar">
        <strong className="exam-name">{exam.title} — פתרונות מלאים</strong>
        <button type="button" className="btn" onClick={back}>חזרה לרשימה</button>
        <button type="button" className="btn btn-primary" onClick={() => start(false)}>פתרון עם שעון</button>
      </div>
      <p>{exam.blurb}</p>
      <ul className="exam-sums">{exam.questions.map((q) => <li key={q.number}><a href={`#sol-q${q.number}`}>שאלה {q.number}</a></li>)}</ul>
      {exam.questions.map((q) => (
        <article key={q.number} className="exam-q" id={`sol-q${q.number}`}>
          <h2>שאלה {q.number}: {q.title}{q.chapter && <> <span className="muted exam-pts">(פרק {q.chapter})</span></>}</h2>
          {q.stem && <p><MathText text={q.stem} /></p>}
          {q.figure && <Figure figure={q.figure} />}
          {q.parts.map((p, i) => {
            const a = p.answer, target = links[p.review ?? q.unit ?? q.lesson];
            return (
              <section key={i} className="ex-part" aria-label={`סעיף ${label(p, i)}`}>
                <div className="ex-prompt"><strong>{label(p, i)}.</strong><div><MathText text={p.prompt} /> <span className="muted exam-pts">({pts(p.points)} נק')</span></div></div>
                {p.figure && <Figure figure={p.figure} />}
                <p className="ex-scroll"><strong>התשובה: </strong><MathText text={a.kind === 'choice' ? a.options[a.correct] : shown(a.display)} /></p>
                <ol className="ex-solution">{p.solution.map((s, k) => <li key={k}><MathText className="ex-scroll" text={s} /></li>)}</ol>
                {p.solutionFigure && <Figure figure={p.solutionFigure} />}
                {target && <p className="muted"><a href={target.href}>חזרה לנושא: <MathText text={target.title} /></a></p>}
              </section>
            );
          })}
        </article>
      ))}
      <div className="ex-actions">
        <button type="button" className="btn btn-primary" onClick={back}>{words.list}</button>
      </div>
    </section>
  );
}

type Set = (f: (s: ExamState | null) => ExamState | null) => void;

function Run({ exam, kind, state, set, submit, quit, print }: { exam: Exam; kind: Kind; state: ExamState; set: Set; submit: () => void; quit: () => void; print: (e: Exam) => void }) {
  const { rules, words } = kind, picks = rules.picks(exam), untimed = !!state.noClock;
  const [asking, setAsking] = useState<'submit' | 'quit' | null>(null);
  const [note, setNote] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const update = (patch: Partial<ExamState>) => set((s) => s && { ...s, ...patch });
  const { paused } = state;
  useEffect(() => {
    if (paused || untimed) return;
    let last = Date.now();
    const tick = () => { const now = Date.now(), gap = now - last; last = now; set((s) => s && { ...s, elapsed: addTime(s.elapsed, gap) }); };
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [paused, untimed]);
  useEffect(() => { if (asking) dialog.current?.focus(); }, [asking]);

  const q = exam.questions.find((x) => x.number === state.current)!;
  const left = limit(state, rules.duration(exam)) - state.elapsed;
  const isPicked = state.picked.includes(q.number);
  const toggle = () => {
    if (isPicked) { setNote(''); return update({ picked: state.picked.filter((n) => n !== q.number) }); }
    const why = whyNot(exam.questions, state.picked, q.number, picks ?? undefined);
    setNote(why ?? '');
    if (!why) update({ picked: [...state.picked, q.number] });
  };
  const show = (n: number) => { setNote(''); update({ current: n }); requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); heading.current?.scrollIntoView({ block: 'nearest' }); }); };
  // Only what the student can still act on: parts of the chosen questions that need an answer on the page.
  const blanks = exam.questions.filter((x) => state.picked.includes(x.number)).flatMap((x) => x.parts.filter((p, i) => p.answer.kind !== 'open' && !state.answers[partKey(x, i)]?.trim())).length;

  return (
    <section aria-label={exam.title}>
      <div className="exam-bar">
        <strong className="exam-name">{exam.title}</strong>
        {untimed ? <span className="exam-clock is-off">בלי שעון</span> : <span className={`exam-clock num${left < 0 ? ' is-over' : ''}`} role="timer" dir="ltr">{left < 0 && '+'}{clock(left)}</span>}
        {!untimed && <button type="button" className="btn" onClick={() => update({ paused: !paused })}>{paused ? 'המשך' : 'השהיה'}</button>}
        <button type="button" className="btn btn-primary" onClick={() => setAsking('submit')}>הגשה</button>
      </div>
      <p className="visually-hidden" role="status">{untimed ? '' : left < 0 ? 'הזמן נגמר.' : left < 15 * 60_000 ? 'נשארו פחות מ־15 דקות.' : ''}</p>
      {!untimed && left < 0 && <p className="card exam-warn">הזמן נגמר. אפשר להגיש עכשיו, או להמשיך ולראות כמה זמן חסר.</p>}

      {asking && (
        <div className="card exam-ask" role="group" aria-label={asking === 'submit' ? 'אישור הגשה' : 'אישור יציאה'} tabIndex={-1} ref={dialog}>
          {asking === 'submit' ? <>
            {picks !== null && state.picked.length < picks && <p><strong>נבחרו {state.picked.length} שאלות מתוך {picks}.</strong> שאלה שלא נבחרה לא תיבדק, והציון המרבי יקטן.</p>}
            {state.picked.length > 0 && <p>{blanks ? (picks === null ? `יש ${blanks} סעיפים בלי תשובה.` : `בשאלות שנבחרו יש ${blanks} סעיפים בלי תשובה.`) : 'כל הסעיפים שדורשים תשובה בדף מולאו.'} אחרי ההגשה אי אפשר לשנות תשובות.</p>}
          </> : <p>יציאה מוחקת את התשובות של {words.the} {words.the === 'המבחן' ? 'הזה' : 'הזאת'}.</p>}
          <div className="ex-actions">
            {asking === 'submit'
              ? <button type="button" className="btn btn-primary" disabled={!state.picked.length} onClick={submit}>להגיש ולבדוק</button>
              : <button type="button" className="btn btn-primary" onClick={quit}>לצאת ולמחוק</button>}
            <button type="button" className="btn" onClick={() => setAsking(null)}>חזרה {words.to}</button>
          </div>
        </div>
      )}

      {paused ? <div className="card"><h2>{words.the} {words.the === 'המבחן' ? 'מושהה' : 'מושהית'}</h2><p>השאלות מוסתרות והשעון עומד. התשובות שמורות.</p><button type="button" className="btn btn-primary" onClick={() => update({ paused: false })}>המשך {words.the}</button></div> : <>
        <nav className="exam-tabs" aria-label="שאלות">
          {chaptersOf(exam).map((c) => (
            <div key={c} role="group" aria-label={c ? `פרק ${c}` : undefined}>{c && <span className="muted">פרק {c}</span>}
              {exam.questions.filter((x) => x.chapter === c).map((x) => {
                const on = picks !== null && state.picked.includes(x.number);
                return <button key={x.number} type="button" className={`exam-tab${on ? ' is-picked' : ''}`} aria-current={x.number === q.number ? 'step' : undefined} aria-label={`שאלה ${x.number}${on ? ', נבחרה' : ''}`} onClick={() => show(x.number)}>{x.number}{on && <span aria-hidden="true"> ✓</span>}</button>;
              })}
            </div>
          ))}
          {picks !== null && <span className="muted">נבחרו {state.picked.length} מתוך {picks}</span>}
        </nav>
        <article className="exam-q">
          <h2 ref={heading} tabIndex={-1}>שאלה {q.number}: {q.title}</h2>
          {picks !== null && <div className="exam-choose">
            <button type="button" className={isPicked ? 'btn' : 'btn btn-primary'} aria-pressed={isPicked} onClick={toggle}>{isPicked ? 'השאלה נבחרה. להסיר?' : 'לבחור בשאלה הזאת'}</button>
            <span role="status" className="exam-note">{note}</span>
          </div>}
          {q.stem && <p><MathText text={q.stem} /></p>}
          {q.figure && <Figure figure={q.figure} />}
          {q.parts.map((p, i) => {
            const key = partKey(q, i);
            return <PartEntry key={key} id={`p${key}`} part={p} name={label(p, i)} value={state.answers[key] ?? ''} change={(v) => set((s) => s && { ...s, answers: { ...s.answers, [key]: v } })} />;
          })}
          <div className="ex-actions">
            {q.number > 1 && <button type="button" className="btn" onClick={() => show(q.number - 1)}>השאלה הקודמת</button>}
            {q.number < exam.questions.length && <button type="button" className="btn" onClick={() => show(q.number + 1)}>השאלה הבאה</button>}
          </div>
        </article>
      </>}
      <div className="exam-foot">
        <button type="button" className="btn btn-quiet" onClick={() => print(exam)}>הדפסת השאלון</button>
        {kind.clockOff && <button type="button" className="btn btn-quiet" onClick={() => update({ noClock: untimed ? undefined : true, paused: false })}>{untimed ? 'הפעלת השעון' : 'כיבוי השעון'}</button>}
        <button type="button" className="btn btn-quiet" onClick={() => setAsking('quit')}>יציאה בלי הגשה</button>
      </div>
    </section>
  );
}

function PartEntry({ id, part, name, value, change }: { id: string; part: ExamPart; name: string; value: string; change: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const a = part.answer;
  const parsed = a.kind !== 'open' && a.kind !== 'choice' && value.trim() ? parseAnswer(value) : null;
  const put = (s: string) => {
    const el = input.current!, from = el.selectionStart ?? value.length, to = el.selectionEnd ?? from;
    change(value.slice(0, from) + s + value.slice(to));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(from + s.length, from + s.length); });
  };
  return (
    <section className="ex-part" aria-label={`סעיף ${name}`}>
      <div className="ex-prompt" id={`${id}-q`}><strong>{name}.</strong><div><MathText text={part.prompt} /> <span className="muted exam-pts">({pts(part.points)} נק')</span></div></div>
      {part.figure && <Figure figure={part.figure} />}
      {a.kind === 'open' ? <p className="muted">פתרו במחברת. את הסעיף הזה תבדקו בעצמכם מול הפתרון, אחרי ההגשה.</p>
        : a.kind === 'choice' ? (
          <fieldset className={`ex-options${part.optionFigures ? ' has-figures' : ''}`} aria-labelledby={`${id}-q`}>
            {a.options.map((o, i) => <label key={i} className={value === String(i) ? 'is-picked' : undefined}><input type="radio" name={id} checked={value === String(i)} onChange={() => change(String(i))} /> <MathText text={o} />{part.optionFigures?.[i] && <Figure figure={part.optionFigures[i]} small />}</label>)}
          </fieldset>
        ) : (
          <div className="ex-form">
            <div className="field ex-row">
              <label htmlFor={`${id}-in`}>תשובה סופית</label>
              <input ref={input} id={`${id}-in`} dir="ltr" type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} maxLength={200}
                placeholder={a.kind === 'complex' ? '3+2i  /  2cis(30)' : '3/4  /  2√3'} value={value} aria-describedby={`${id}-q ${id}-pv`} onChange={(e) => change(e.target.value)} />
            </div>
            <div className="ex-keys" role="group" aria-label="סימנים מתמטיים" dir="ltr">
              {KEYS.filter((k) => !k.complex || a.kind === 'complex').map((k) => <button key={k.show} type="button" className="btn ex-key" aria-label={`הוספת ${k.name}`} onClick={() => put(k.put)}>{k.show}</button>)}
            </div>
            <p className="ex-preview" id={`${id}-pv`}>{parsed && (parsed.ok ? <>הבנו: <MathText text={`$${preview(parsed)}$`} /></> : <span className="ex-muted">{parsed.error}</span>)}</p>
          </div>
        )}
    </section>
  );
}

const VERDICT = { correct: 'נכון', near: 'כמעט: התוצאה קרובה, אבל לא מדויקת', wrong: 'לא נכון', empty: 'אין תשובה', open: 'בדיקה עצמית' } as const;
const SHARES: [number, string][] = [[0, 'בלי נקודות'], [.5, 'חצי'], [1, 'מלא']];

function Review({ exam, kind, state, set, links, quit }: { exam: Exam; kind: Kind; state: ExamState; set: Set; links: Links; quit: () => void }) {
  const result = score(exam, state);
  const review = toReview(exam, state);
  const [again, setAgain] = useState(false);
  useEffect(() => { if (!result.ungraded) saveScore(exam.id, result.total, kind.rules); }, [exam.id, result.total, result.ungraded]);
  const chosen = exam.questions.filter((q) => state.picked.includes(q.number));
  return (
    <section aria-label="תוצאות">
      <h2>{exam.title}: תוצאות</h2>
      <div className="exam-score">
        <p className="exam-total"><span className="num" data-score>{result.total}</span> מתוך 100</p>
        <div>
          <p role="status">{result.ungraded ? `זה ציון חלקי: נשארו ${result.ungraded} סעיפים לבדיקה עצמית. סמנו כל אחד מהם למטה.` : 'כל הסעיפים נבדקו.'}</p>
          <p className="muted">{!state.noClock && <>זמן עבודה: <span className="num">{clock(state.elapsed)}</span>. </>}{kind.words.partial}</p>
        </div>
      </div>
      <ul className="exam-sums">{chosen.map((q) => <li key={q.number}><a href={`#exam-q${q.number}`}>שאלה {q.number}</a>: <span className="num">{pts(result.byQuestion[q.number].got)}</span> מתוך <span className="num">{pts(result.byQuestion[q.number].of)}</span></li>)}</ul>
      {review.length > 0 && <>
        <h3>על מה לחזור</h3>
        <ul className="exam-review">{review.map((r) => <li key={r.id}><a href={links[r.id]?.href ?? '/topics/'}>{links[r.id] ? <MathText text={links[r.id]!.title} /> : 'שיעורים'}</a> <span className="muted">(ירדו {pts(r.lost)} נק')</span></li>)}</ul>
      </>}
      {chosen.map((q) => <Graded key={q.number} q={q} state={state} set={set} links={kind.partLinks ? links : undefined} />)}
      <div className="ex-actions">
        {!again ? <button type="button" className="btn btn-primary" onClick={() => setAgain(true)}>{kind.words.done}</button>
          : <><span>הפתרונות והתשובות ייסגרו.</span><button type="button" className="btn btn-primary" onClick={quit}>לסגור</button><button type="button" className="btn" onClick={() => setAgain(false)}>להישאר</button></>}
      </div>
    </section>
  );
}

function Graded({ q, state, set, links }: { q: ExamQuestion; state: ExamState; set: Set; links?: Links }) {
  return (
    <article className="exam-q" id={`exam-q${q.number}`}>
      <h3>שאלה {q.number}: {q.title}</h3>
      {q.stem && <p><MathText text={q.stem} /></p>}
          {q.figure && <Figure figure={q.figure} />}
      {q.parts.map((p, i) => {
        const key = partKey(q, i), a = p.answer, raw = state.answers[key] ?? '';
        const auto = autoGrade(p, raw), share = shareOf(state, key, p);
        const mine = a.kind === 'choice' ? a.options[Number(raw)] : null;
        const target = links?.[p.review ?? q.unit ?? q.lesson];
        const tone = auto === 'correct' ? 'correct' : auto === 'near' ? 'near' : auto === 'open' ? 'open' : 'wrong';
        return (
          <section key={key} className="ex-part" aria-label={`סעיף ${label(p, i)}`}>
            <div className="ex-prompt"><strong>{label(p, i)}.</strong><div><MathText text={p.prompt} /> <span className="muted exam-pts">({pts(p.points)} נק')</span></div></div>
            {p.figure && <Figure figure={p.figure} />}
            <p className={`ex-feedback is-${tone}`}>{VERDICT[auto]}{raw.trim() !== '' && auto !== 'open' && <span className="exam-mine">. כתבתם: {mine ? <MathText text={mine} /> : <bdi dir="ltr">{raw}</bdi>}</span>}</p>
            <p className="ex-scroll"><strong>התשובה: </strong><MathText text={a.kind === 'choice' ? a.options[a.correct] : shown(a.display)} /></p>
            <details><summary>פתרון מלא</summary><ol className="ex-solution">{p.solution.map((s, k) => <li key={k}><MathText className="ex-scroll" text={s} /></li>)}</ol>{p.solutionFigure && <Figure figure={p.solutionFigure} />}</details>
            {auto !== 'correct' && (
              <fieldset className="exam-self">
                <legend>{auto === 'open' ? 'כמה מגיע לכם?' : 'נקודות על הדרך'}</legend>
                {SHARES.map(([v, t]) => (
                  <label key={v} className="chip"><input className="visually-hidden" type="radio" name={`self-${key}`} checked={share === v} onChange={() => set((s) => s && { ...s, self: { ...s.self, [key]: v } })} />{t} <span className="num">({pts(p.points * v)})</span></label>
                ))}
              </fieldset>
            )}
            {target && <p className="exam-unit">איפה לומדים את זה: <a href={target.href}><MathText text={target.title} /></a></p>}
          </section>
        );
      })}
    </article>
  );
}

/** The printed exam: questions only. Hidden on screen. */
function Paper({ exam, words }: { exam: Exam; words: Words }) {
  const { title, rules } = words.paper(exam);
  return (
    <div className="exam-paper">
      <h1>{title}</h1>
      <p>{rules}</p>
      {chaptersOf(exam).map((c) => (
        <section key={c}>{c && <h2>פרק {c}{words.chapters?.[c] && `: ${words.chapters[c]}`}</h2>}
          {exam.questions.filter((q) => q.chapter === c).map((q) => (
            <article key={q.number}>
              <h3>שאלה {q.number}</h3>
              {q.stem && <p><MathText text={q.stem} /></p>}
          {q.figure && <Figure figure={q.figure} />}
              <ol>{q.parts.map((p, i) => (
                <li key={i}><strong>{label(p, i)}.</strong> <div><MathText text={p.prompt} /> ({pts(p.points)} נק')
                  {p.figure && <Figure figure={p.figure} />}
                  {p.answer.kind === 'choice' && <ul>{p.answer.options.map((o, k) => <li key={k}>{k + 1}) <MathText text={o} />{p.optionFigures?.[k] && <Figure figure={p.optionFigures[k]} small />}</li>)}</ul>}
                </div></li>
              ))}</ol>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
