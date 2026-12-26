import { useEffect, useId, useRef, useState } from 'react';
import type { Exercise, Part } from '../../data/types';
import { checkAnswer, parseAnswer, preview, type Check } from '../../lib/answers';
import { getResults, recordResult } from '../../lib/progress';
import MathText from '../MathText';
import Figure from './Figure';
import './ExerciseCard.css';

const LEVELS = { 1: 'קל', 2: 'רגיל', 3: 'מאתגר', 4: 'רמת בגרות' } as const;
export const LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י'];
export const KEYS: { show: string; put: string; name: string; complex?: boolean }[] = [
  { show: '√', put: '√(', name: 'שורש' }, { show: 'π', put: 'π', name: 'פאי' }, { show: 'xⁿ', put: '^', name: 'חזקה' },
  { show: 'i', put: 'i', name: 'i', complex: true }, { show: 'cis', put: 'cis(', name: 'cis', complex: true }, { show: '°', put: '°', name: 'מעלות', complex: true },
];

/** Answers are LaTeX; a display that carries its own $ or is plain Hebrew is shown as text. */
export const shown = (d: string) => (d.includes('$') || (/[א-ת]/.test(d) && !d.includes('\\')) ? d : `$${d}$`);

interface Props { exercise: Exercise; onResult?: (exerciseId: string, partIndex: number, correct: boolean) => void }

export default function ExerciseCard({ exercise, onResult }: Props) {
  const [solved, setSolved] = useState<Record<number, boolean>>({});
  const titleId = useId();
  useEffect(() => {
    const saved = getResults()[exercise.id] ?? {};
    setSolved(Object.fromEntries(Object.entries(saved).map(([i, r]) => [i, r.correct])));
  }, [exercise.id]);
  const report = (i: number, correct: boolean) => {
    recordResult(exercise.id, i, correct, exercise.level);
    onResult?.(exercise.id, i, correct);
    setSolved((s) => ({ ...s, [i]: correct }));
  };
  const done = exercise.parts.filter((_, i) => solved[i]).length;
  return (
    <article className="card exercise" aria-labelledby={titleId}>
      <header className="ex-head">
        <h3 id={titleId}>{exercise.title}</h3>
        <span className="ex-tags">
          <span className="chip" title={`רמה ${exercise.level} מתוך 4`}>רמה {exercise.level}: {LEVELS[exercise.level]}</span>
          {done > 0 && <span className="chip ex-done">{done === exercise.parts.length ? 'נפתר' : `נפתרו ${done} מתוך ${exercise.parts.length}`}</span>}
        </span>
      </header>
      {exercise.stem && <p className="ex-stem"><MathText text={exercise.stem} /></p>}
      {exercise.figure && <Figure figure={exercise.figure} />}
      {exercise.parts.map((p, i) => (
        <PartView key={i} part={p} index={i} multi={exercise.parts.length > 1} solved={!!solved[i]} report={(c) => report(i, c)} />
      ))}
    </article>
  );
}

function PartView({ part, index, multi, solved, report }: { part: Part; index: number; multi: boolean; solved: boolean; report: (correct: boolean) => void }) {
  const id = useId();
  const [hints, setHints] = useState(0);
  const [steps, setSteps] = useState(0);
  const hintBox = useRef<HTMLOListElement>(null);
  const stepBox = useRef<HTMLOListElement>(null);
  const all = part.hints ?? [];
  const total = part.solution.length;
  const label = part.label ?? LETTERS[index] ?? String(index + 1);
  const title = multi ? `סעיף ${label}` : 'התרגיל';
  const reveal = (n: number) => { setSteps(n); requestAnimationFrame(() => (stepBox.current?.children[n === total ? 0 : n - 1] as HTMLElement | undefined)?.focus({ preventScroll: true })); };
  const hint = () => { const n = hints + 1; setHints(n); requestAnimationFrame(() => (hintBox.current?.children[n - 1] as HTMLElement | undefined)?.focus({ preventScroll: true })); };

  return (
    <section className="ex-part" aria-label={title}>
      <div className="ex-prompt" id={`${id}-q`}>
        {multi && <strong className="ex-label">{label}.</strong>}
        <div><MathText text={part.prompt} />{solved && <span className="ex-solved"> (נפתר)</span>}</div>
      </div>
      {part.figure && <Figure figure={part.figure} />}
      {part.answer.kind === 'choice' ? <ChoiceAnswer id={id} answer={part.answer} figures={part.optionFigures} report={report} />
        : part.answer.kind === 'open' ? <OpenAnswer answer={part.answer} report={report} showSolution={() => reveal(total)} />
        : <FieldAnswer id={id} answer={part.answer} report={report} />}

      {hints > 0 && <ol className="ex-hints" ref={hintBox} aria-label="רמזים">
        {all.slice(0, hints).map((h, i) => <li key={i} tabIndex={-1}><span className="ex-tag">רמז {i + 1}</span><MathText className="ex-scroll" text={h} /></li>)}
      </ol>}
      {steps > 0 && <ol className="ex-solution" ref={stepBox} aria-label="פתרון">
        {part.solution.slice(0, steps).map((s, i) => <li key={i} tabIndex={-1}><MathText className="ex-scroll" text={s} /></li>)}
        {steps === total && part.answer.kind !== 'open' && <li className="ex-final"><strong>תשובה: </strong><MathText text={part.answer.kind === 'choice' ? part.answer.options[part.answer.correct] : shown(part.answer.display)} /></li>}
      </ol>}
      {steps === total && part.solutionFigure && <Figure figure={part.solutionFigure} />}
      <div className="ex-actions">
        {hints < all.length && <button type="button" className="btn" onClick={hint}>{hints ? 'עוד רמז' : 'רמז'}{all.length > 1 && ` (${hints + 1} מתוך ${all.length})`}</button>}
        {steps < total && total > 1 && <button type="button" className="btn" onClick={() => reveal(steps + 1)}>{steps ? 'הצעד הבא' : 'צעד ראשון'}</button>}
        {steps < total && <button type="button" className="btn" onClick={() => reveal(total)}>{total > 1 ? 'פתרון מלא' : 'פתרון'}</button>}
        {steps > 0 && <button type="button" className="btn btn-quiet" onClick={() => setSteps(0)}>הסתרת הפתרון</button>}
      </div>
    </section>
  );
}

function Feedback({ check }: { check: Check | null }) {
  return <p className={`ex-feedback${check ? ` is-${check.status}` : ''}`} role="status" aria-live="polite">{check?.message}</p>;
}

function FieldAnswer({ id, answer, report }: { id: string; answer: Extract<Part['answer'], { kind: 'number' | 'complex' }>; report: (c: boolean) => void }) {
  const [text, setText] = useState('');
  const [check, setCheck] = useState<Check | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const parsed = text.trim() ? parseAnswer(text) : null;
  const submit = () => {
    const r = checkAnswer(text, answer);
    setCheck(r);
    if (r.status !== 'unparseable') report(r.status === 'correct');
    if (r.status !== 'correct') input.current?.focus();
  };
  const put = (s: string) => {
    const el = input.current!;
    const a = el.selectionStart ?? text.length, b = el.selectionEnd ?? a;
    setText(text.slice(0, a) + s + text.slice(b));
    setCheck(null);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + s.length, a + s.length); });
  };
  return (
    <form className="ex-form" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div className="field ex-row">
        <label htmlFor={`${id}-in`}>התשובה שלכם</label>
        <input ref={input} id={`${id}-in`} dir="ltr" type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
          placeholder={answer.kind === 'complex' ? '3+2i  /  2cis(30)' : '3/4  /  2√3'} value={text} aria-describedby={`${id}-q ${id}-pv`}
          onChange={(e) => { setText(e.target.value); setCheck(null); }} />
        <button type="submit" className="btn btn-primary">בדיקה</button>
      </div>
      <div className="ex-keys" role="group" aria-label="סימנים מתמטיים" dir="ltr">
        {KEYS.filter((k) => !k.complex || answer.kind === 'complex').map((k) => <button key={k.show} type="button" className="btn ex-key" aria-label={`הוספת ${k.name}`} onClick={() => put(k.put)}>{k.show}</button>)}
      </div>
      <p className="ex-preview" id={`${id}-pv`}>
        {parsed && (parsed.ok ? <>הבנו: <MathText text={`$${preview(parsed)}$`} /></> : <span className="ex-muted">{parsed.error}</span>)}
      </p>
      <Feedback check={check} />
    </form>
  );
}

function ChoiceAnswer({ id, answer, figures, report }: { id: string; answer: Extract<Part['answer'], { kind: 'choice' }>; figures?: Part['optionFigures']; report: (c: boolean) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const [check, setCheck] = useState<Check | null>(null);
  const submit = () => {
    if (pick === null) return setCheck({ status: 'unparseable', message: 'בחרו תשובה.' });
    const good = pick === answer.correct;
    setCheck(good ? { status: 'correct', message: 'נכון!' } : { status: 'wrong', message: 'לא. נסו שוב, או פתחו רמז.' });
    report(good);
  };
  return (
    <form className="ex-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <fieldset className={`ex-options${figures ? ' has-figures' : ''}`} aria-labelledby={`${id}-q`}>
        {answer.options.map((o, i) => (
          <label key={i} className={pick === i ? 'is-picked' : undefined}>
            <input type="radio" name={id} checked={pick === i} onChange={() => { setPick(i); setCheck(null); }} /> <MathText text={o} />
            {figures?.[i] && <Figure figure={figures[i]} small />}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="btn btn-primary">בדיקה</button>
      <Feedback check={check} />
    </form>
  );
}

function OpenAnswer({ answer, report, showSolution }: { answer: Extract<Part['answer'], { kind: 'open' }>; report: (c: boolean) => void; showSolution: () => void }) {
  const [open, setOpen] = useState(false);
  const [check, setCheck] = useState<Check | null>(null);
  const mark = (good: boolean) => {
    report(good);
    setCheck(good ? { status: 'correct', message: 'סומן כפתור.' } : { status: 'wrong', message: 'סומן לחזרה. עברו על הפתרון ונסו שוב מההתחלה.' });
  };
  return (
    <div className="ex-form">
      <p className="ex-muted">פתרו במחברת, ואז השוו לפתרון.</p>
      {!open ? <button type="button" className="btn btn-primary" onClick={() => { setOpen(true); showSolution(); }}>השוואה לפתרון</button> : (
        <div role="group" aria-label="בדיקה עצמית">
          <p><strong>מה צריך להתקבל: </strong><MathText text={shown(answer.display)} /></p>
          <div className="ex-actions">
            <button type="button" className="btn" onClick={() => mark(true)}>הגעתי לזה, עם נימוק מלא</button>
            <button type="button" className="btn" onClick={() => mark(false)}>עוד לא</button>
          </div>
        </div>
      )}
      <Feedback check={check} />
    </div>
  );
}
