import { Suspense, lazy, useEffect, useState } from 'react';
import type { Guided as Content } from '../../data/interactive/types';
import { loadGuided } from '../../lib/interactive';
import { getGuided } from '../../lib/interactive-progress';
import './guided.css';

const loadPlayer = () => import('./Player');
const Player = lazy(loadPlayer);
export interface GuidedProps { unit: string; /** plain text, no formulas */ goal: string; minutes: number; count: number; next?: { href: string; label: string } }

/** A light card. The player, the formulas and the content of this one unit load when the student starts. */
export default function Guided({ unit, goal, minutes, count, next, children }: React.PropsWithChildren<GuidedProps>) {
  const [saved, setSaved] = useState<{ at: number; done: boolean } | null>(null);
  const [content, setContent] = useState<Content | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  useEffect(() => { const s = getGuided(unit); setSaved({ at: Math.min(s.at, count), done: s.done !== undefined }); }, [unit, count]);
  const start = async () => {
    setState('loading');
    try {
      const [c] = await Promise.all([loadGuided(unit), loadPlayer()]);
      if (!c) throw new Error('no content');
      setContent(c);
    } catch { setState('failed'); }
  };
  const middle = saved && saved.at > 0 && saved.at < count;
  if (content) return <Suspense fallback={<div className="gl" />}><Player unit={unit} content={content} next={next} /></Suspense>;
  return (
    <section className={children ? 'gl gl-intro gl-with-graph' : 'gl gl-intro'} aria-label="לנסות יחד" data-ready={saved ? '' : undefined}>
      <p className="gl-kicker">לנסות יחד{children && <span className="gl-meta"> · {count} צעדים · כ־{minutes} דקות</span>}</p>
      <p className="gl-goal">{goal}</p>
      {!children && <p className="gl-meta">{count} צעדים קצרים, כ־{minutes} דקות. אתם פותרים, ומקבלים תגובה על כל צעד.</p>}
      <div className="gl-actions">
        <button type="button" className="btn btn-primary" disabled={!saved || state === 'loading'} onClick={start}>
          {state === 'loading' ? 'טוען…' : middle ? `ממשיכים מצעד ${saved.at + 1}` : saved?.done ? 'עוד פעם' : 'מתחילים'}
        </button>
        {saved?.done && <span className="gl-done">סיימתם את היחידה הזאת</span>}
      </div>
      <p role="status" className="gl-status">{state === 'failed' ? 'הטעינה נכשלה. בדקו את החיבור ונסו שוב.' : ''}</p>
      {children}
      <noscript><p>כדי לנסות כאן צריך להפעיל JavaScript. ההסבר והדוגמאות נמצאים למעלה.</p></noscript>
    </section>
  );
}
