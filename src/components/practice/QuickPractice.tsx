import { useEffect, useRef, useState } from 'react';
import { TOPICS, type TopicId } from '../../data/curriculum';
import type { Brief } from '../../data/types';
import { nextQuick, type QuickAnswer } from '../../lib/practice';
import { getResults } from '../../lib/progress';
import { LazyQuick } from './LazyExercise';
import './QuickPractice.css';

interface Props { all: Brief[]; topic: TopicId | null; onTopic: (t: TopicId | null) => void; onExit: () => void }

/** One short question per screen, without an end and without a clock. A question that went wrong comes back a little later. */
export default function QuickPractice({ all, topic, onTopic, onExit }: Props) {
  const pool = all.filter((e) => e.quick && (!topic || e.topic === topic));
  const history = useRef<QuickAnswer[]>([]);
  const [right, setRight] = useState(0);
  const [turn, setTurn] = useState(0);
  const [current, setCurrent] = useState<Brief | null>(() => nextQuick(pool, getResults(), []));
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
            <option value="">כל הנושאים</option>{TOPICS.filter((t) => all.some((e) => e.quick && e.topic === t.id)).map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-quiet" onClick={onExit}>יציאה</button>
      </div>
      {current ? <LazyQuick key={`${current.id}-${turn}`} brief={current} first={turn === 0} right={right} onNext={next} /> : <p>אין כאן שאלות קצרות בנושא הזה. בחרו נושא אחר.</p>}
    </div>
  );
}
