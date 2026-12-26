import { useEffect, useId, useRef, useState } from 'react';
import { TOPICS, type TopicId } from '../../data/curriculum';
import type { Exercise } from '../../data/types';
import { forQuick, nextQuick, type QuickAnswer } from '../../lib/practice';
import { getResults, recordResult } from '../../lib/progress';
import MathText from '../MathText';
import AnswerField, { grade, NO_DRAFT, type Draft } from './AnswerField';
import { shown } from './ExerciseCard';
import './QuickPractice.css';

interface Props { all: Exercise[]; topic: TopicId | null; onTopic: (t: TopicId | null) => void; onExit: () => void }

/** One short question per screen, without an end and without a clock. A question that went wrong comes back a little later. */
export default function QuickPractice({ all, topic, onTopic, onExit }: Props) {
  const pool = forQuick(all).filter((e) => !topic || e.topic === topic);
  const history = useRef<QuickAnswer[]>([]);
  const [right, setRight] = useState(0);
  const [turn, setTurn] = useState(0);
  const [current, setCurrent] = useState<Exercise | null>(() => nextQuick(pool, getResults(), []));
  const next = (outcome: QuickAnswer['correct']) => {
    if (current) history.current.push({ id: current.id, correct: outcome });
    if (outcome) setRight((n) => n + 1);
    setCurrent(nextQuick(pool, getResults(), history.current));
    setTurn((n) => n + 1);
  };
  const changeTopic = useRef(topic);
  useEffect(() => {
    if (changeTopic.current === topic) return;
    changeTopic.current = topic; history.current = [];
    setCurrent(nextQuick(pool, getResults(), [])); setTurn((n) => n + 1);
  }, [topic]);

  return (
    <div className="quick">
      <div className="quick-top">
        <h1>שאלות קצרות</h1>
        <label className="field"><span className="visually-hidden">נושא</span>
          <select value={topic ?? ''} onChange={(e) => onTopic((e.target.value || null) as TopicId | null)}>
            <option value="">כל הנושאים</option>{TOPICS.filter((t) => forQuick(all).some((e) => e.topic === t.id)).map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-quiet" onClick={onExit}>יציאה</button>
      </div>
      {current ? <Card key={`${current.id}-${turn}`} exercise={current} first={turn === 0} right={right} onNext={next} /> : <p>אין כאן שאלות קצרות בנושא הזה. בחרו נושא אחר.</p>}
    </div>
  );
}

type Phase = 'asking' | 'wrong' | 'right' | 'shown';

function Card({ exercise, first, right, onNext }: { exercise: Exercise; first: boolean; right: number; onNext: (outcome: QuickAnswer['correct']) => void }) {
  const id = useId();
  const part = exercise.parts[0]!, { answer } = part;
  const [draft, setDraft] = useState<Draft>(NO_DRAFT);
  const [phase, setPhase] = useState<Phase>('asking');
  const [message, setMessage] = useState('');
  const missed = useRef(false);
  const input = useRef<HTMLInputElement>(null), question = useRef<HTMLDivElement>(null), forward = useRef<HTMLButtonElement>(null), solution = useRef<HTMLOListElement>(null);
  const over = phase === 'right' || phase === 'shown';

  useEffect(() => {
    if (first) return;
    scrollTo({ top: 0, behavior: 'instant' });
    // On a phone the field is not focused: the keyboard would cover the question.
    (matchMedia('(pointer: fine)').matches && input.current ? input.current : question.current)?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (phase === 'right') forward.current?.focus({ preventScroll: true });
    if (phase === 'shown') solution.current?.focus({ preventScroll: true });
  }, [phase]);

  const check = () => {
    const g = grade(part, draft);
    if (g.problem !== undefined) return setMessage(g.problem);
    recordResult(exercise.id, 0, g.correct, exercise.level);
    if (g.correct) { setPhase('right'); setMessage('נכון!'); return; }
    missed.current = true;
    setPhase('wrong'); setMessage(g.note ?? 'עוד לא. נסו שוב, או פתחו את הפתרון.');
  };
  const go = () => onNext(missed.current ? false : phase === 'right' ? true : null);

  // Swipe up moves on, but only once the question is over and there is nothing left to scroll.
  const touch = useRef<{ y: number; atEnd: boolean } | null>(null);
  const atEnd = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  return (
    <form className={`quick-panel is-${phase}`} noValidate onSubmit={(e) => { e.preventDefault(); if (over) go(); else check(); }}
      onTouchStart={(e) => { touch.current = { y: e.touches[0]!.clientY, atEnd: atEnd() }; }}
      onTouchEnd={(e) => { const t = touch.current; touch.current = null; if (over && t?.atEnd && t.y - e.changedTouches[0]!.clientY > 70) go(); }}>
      <div className="quick-card">
        <div id={`${id}-q`} ref={question} tabIndex={-1} className="quick-q">
          {exercise.stem && <p><MathText text={exercise.stem} /></p>}
          <p><MathText text={part.prompt} /></p>
        </div>
        <AnswerField id={id} part={part} labelledBy={`${id}-q`} draft={draft} input={input} disabled={over}
          onChange={(d) => { setDraft(d); setMessage(''); if (phase === 'wrong') setPhase('asking'); }} />
        {phase === 'shown' && <ol className="ex-solution" ref={solution} tabIndex={-1} aria-label="פתרון">
          {part.solution.map((s, i) => <li key={i}><MathText className="ex-scroll" text={s} /></li>)}
          {answer.kind !== 'open' && <li className="ex-final"><strong>תשובה: </strong><MathText text={answer.kind === 'choice' ? answer.options[answer.correct]! : shown(answer.display)} /></li>}
        </ol>}
      </div>
      <div className="quick-end">
        <p className="quick-result" role="status">{message}</p>
        {right + (phase === 'right' && !missed.current ? 1 : 0) > 1 && phase === 'right' && <p className="quick-count">{right + (missed.current ? 0 : 1)} נכונות בסיבוב הזה</p>}
        <div className="quick-buttons">
          <button ref={forward} type="submit" className="btn btn-primary btn-big">{over ? 'הבא' : 'בדיקה'}</button>
          {!over && <button type="button" className="btn" onClick={() => { missed.current = true; setMessage(''); setPhase('shown'); }}>פתרון</button>}
          {!over && <button type="button" className="btn btn-quiet" onClick={go}>דילוג</button>}
        </div>
      </div>
    </form>
  );
}
