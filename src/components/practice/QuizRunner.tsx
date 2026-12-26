import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { Exercise } from '../../data/types';
import { checkAnswer, parseAnswer, preview } from '../../lib/answers';
import { getQuiz, onProgressChange, allowedMistakes, passMark, saveTest } from '../../lib/progress';
import { percent, ruleText } from '../../lib/quiz';
import MathText from '../MathText';
import { KEYS, shown } from './ExerciseCard';
import Figure from './Figure';
import './ExerciseCard.css';
import './QuizRunner.css';

/** given: the student's answer as text for MathText, or null when the question was skipped. */
export interface Outcome { exercise: Exercise; given: string | null; correct: boolean; note?: string }
interface Props {
  /** Key of the saved score: unit id or lesson id. */
  scoreId: string;
  /** Called at each start, so a retry can draw other questions. */
  questions: () => Exercise[];
  /** How many questions a test has, for the passing rule. */
  count: number;
  intro: ReactNode;
  /** Shown under the score: what to review. */
  summary: (outcomes: Outcome[], passed: boolean) => ReactNode;
}

/** A test: one question at a time, no hints and no feedback until the end, then the score with full solutions. */
export default function QuizRunner({ scoreId, questions, count, intro, summary }: Props) {
  const [items, setItems] = useState<Exercise[] | null>(null);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [best, setBest] = useState<number | null>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const load = () => setBest(getQuiz(scoreId)?.best ?? null);
    load();
    return onProgressChange(load);
  }, [scoreId]);
  const focusHead = () => requestAnimationFrame(() => { head.current?.focus({ preventScroll: true }); root.current?.scrollIntoView({ block: 'start' }); });

  const start = () => { setItems(questions()); setOutcomes([]); focusHead(); };
  const answer = (o: Outcome) => {
    const all = [...outcomes, o];
    setOutcomes(all);
    if (items && all.length === items.length) {
      saveTest(scoreId, percent(all.filter((x) => x.correct).length, all.length), all.map((x) => ({ id: x.exercise.id, correct: x.correct })));
    }
    focusHead();
  };

  if (!items) return (
    <div className="card quiz" ref={root}>
      {intro}
      {best !== null && <p>הציון הטוב ביותר שלכם: <strong className="num">{best}</strong>{best >= passMark(count) && ' (עובר)'}</p>}
      <button type="button" className="btn btn-primary" onClick={start}>{best === null ? 'התחלת המבחן' : 'מבחן חוזר'}</button>
    </div>
  );

  const at = outcomes.length;
  if (at < items.length) return (
    <div className="card quiz" ref={root}>
      <h3 ref={head} tabIndex={-1}>שאלה {at + 1} מתוך {items.length}</h3>
      <progress className="quiz-progress" value={at} max={items.length} aria-label="התקדמות במבחן" />
      <Question key={items[at]!.id} exercise={items[at]!} last={at === items.length - 1} onAnswer={answer} />
    </div>
  );

  const right = outcomes.filter((o) => o.correct).length, score = percent(right, items.length), passed = items.length - right <= allowedMistakes(items.length);
  return (
    <div className="card quiz" ref={root}>
      <h3 ref={head} tabIndex={-1}>הציון שלכם: <span className="num">{score}</span></h3>
      <p>עניתם נכון על {right} מתוך {items.length}. {passed ? 'עברתם את המבחן.' : ruleText(allowedMistakes(items.length))}{best !== null && best > score && <> הציון הטוב ביותר נשאר <span className="num">{best}</span>.</>}</p>
      {summary(outcomes, passed)}
      <button type="button" className={`btn${passed ? '' : ' btn-primary'}`} onClick={start}>מבחן חוזר</button>
      <h4 className="quiz-solutions">פתרונות מלאים</h4>
      <ol className="quiz-review">
        {outcomes.map((o, i) => <Review key={o.exercise.id} n={i + 1} outcome={o} />)}
      </ol>
    </div>
  );
}

function Question({ exercise, last, onAnswer }: { exercise: Exercise; last: boolean; onAnswer: (o: Outcome) => void }) {
  const id = useId();
  const part = exercise.parts[0]!, answer = part.answer;
  const [text, setText] = useState('');
  const [pick, setPick] = useState<number | null>(null);
  const [problem, setProblem] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const parsed = text.trim() ? parseAnswer(text) : null;

  const submit = () => {
    if (answer.kind === 'choice') {
      if (pick === null) return setProblem('בחרו תשובה, או דלגו.');
      return onAnswer({ exercise, given: answer.options[pick]!, correct: pick === answer.correct });
    }
    if (answer.kind === 'open') return;
    const check = checkAnswer(text, answer);
    if (check.status === 'unparseable' || !parsed?.ok) { setProblem(check.message || 'כתבו תשובה, או דלגו.'); input.current?.focus(); return; }
    onAnswer({ exercise, given: `$${preview(parsed)}$`, correct: check.status === 'correct', note: check.status === 'near' ? check.message : undefined });
  };
  const put = (s: string) => {
    const el = input.current!, a = el.selectionStart ?? text.length, b = el.selectionEnd ?? a;
    setText(text.slice(0, a) + s + text.slice(b)); setProblem('');
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + s.length, a + s.length); });
  };
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div id={`${id}-q`} className="quiz-q">
        {exercise.stem && <p><MathText text={exercise.stem} /></p>}
        {exercise.figure && <Figure figure={exercise.figure} />}
        <p><MathText text={part.prompt} /></p>
        {part.figure && <Figure figure={part.figure} />}
      </div>
      {answer.kind === 'choice' ? (
        <fieldset className={`ex-options${part.optionFigures ? ' has-figures' : ''}`} aria-labelledby={`${id}-q`}>
          {answer.options.map((o, i) => (
            <label key={i} className={pick === i ? 'is-picked' : undefined}>
              <input type="radio" name={id} checked={pick === i} onChange={() => { setPick(i); setProblem(''); }} /> <MathText text={o} />
              {part.optionFigures?.[i] && <Figure figure={part.optionFigures[i]!} small />}
            </label>
          ))}
        </fieldset>
      ) : (
        <>
          <div className="field ex-row">
            <label htmlFor={`${id}-in`}>התשובה שלכם</label>
            <input ref={input} id={`${id}-in`} dir="ltr" type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
              placeholder={answer.kind === 'complex' ? '3+2i  /  2cis(30)' : '3/4  /  2√3'} value={text} aria-describedby={`${id}-q ${id}-pv`}
              onChange={(e) => { setText(e.target.value); setProblem(''); }} />
          </div>
          <div className="ex-keys" role="group" aria-label="סימנים מתמטיים" dir="ltr">
            {KEYS.filter((k) => !k.complex || answer.kind === 'complex').map((k) => <button key={k.show} type="button" className="btn ex-key" aria-label={`הוספת ${k.name}`} onClick={() => put(k.put)}>{k.show}</button>)}
          </div>
          <p className="ex-preview" id={`${id}-pv`}>{parsed && (parsed.ok ? <>הבנו: <MathText text={`$${preview(parsed)}$`} /></> : <span className="ex-muted">{parsed.error}</span>)}</p>
        </>
      )}
      <p className="quiz-problem" role="status">{problem}</p>
      <div className="ex-actions">
        <button type="submit" className="btn btn-primary">{last ? 'סיום המבחן' : 'לשאלה הבאה'}</button>
        <button type="button" className="btn btn-quiet" onClick={() => onAnswer({ exercise, given: null, correct: false })}>דילוג</button>
      </div>
    </form>
  );
}

function Review({ n, outcome: { exercise, given, correct, note } }: { n: number; outcome: Outcome }) {
  const part = exercise.parts[0]!, answer = part.answer;
  return (
    <li>
      <details open={!correct}>
        <summary><span className={correct ? 'quiz-good' : 'quiz-bad'}>{correct ? 'נכון' : given === null ? 'דילגתם' : 'לא נכון'}</span> שאלה {n}: {exercise.title}</summary>
        {exercise.stem && <p><MathText text={exercise.stem} /></p>}
        {exercise.figure && <Figure figure={exercise.figure} />}
        <p><MathText text={part.prompt} /></p>
        {part.figure && <Figure figure={part.figure} />}
        {given !== null && !correct && <p>עניתם: <MathText text={given} />{note && <> ({note})</>}</p>}
        <p><strong>התשובה: </strong><MathText text={answer.kind === 'choice' ? answer.options[answer.correct]! : shown(answer.display)} /></p>
        {answer.kind === 'choice' && part.optionFigures?.[answer.correct] && <Figure figure={part.optionFigures[answer.correct]!} small />}
        <ol className="ex-solution">{part.solution.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol>
      </details>
    </li>
  );
}
