import { Suspense, lazy, useEffect, useState } from 'react';
import type { Guided as Content } from '../../data/interactive/types';
import { loadGuided } from '../../lib/interactive';
import { getGuided } from '../../lib/interactive-progress';
import './guided.css';

const loadPlayer = () => import('./Player');
const Player = lazy(loadPlayer);
export interface GuidedProps { unit: string; /** plain text, no formulas */ goal: string; minutes: number; count: number; next?: { href: string; label: string } }

/** Reuse the preview's decoded guide, but always start the player with its own state. */
export default function Guided({ unit, goal, minutes, count, next, children, loaded }: React.PropsWithChildren<GuidedProps & { loaded?: Content | null }>) {
  const [saved, setSaved] = useState<{ at: number; done: boolean } | null>(null);
  const [content, setContent] = useState<Content | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  useEffect(() => {
    const refresh = () => {
      const s = getGuided(unit);
      setSaved({ at: Math.min(s.at, count), done: s.done !== undefined });
    };
    refresh();
    if (!content) return;
    const reopen = () => {
      if (!/^#learn-(?:\d+|lab)$/.test(location.hash)) return;
      refresh();
      setContent(null);
      setState('idle');
    };
    addEventListener('hashchange', reopen);
    return () => removeEventListener('hashchange', reopen);
  }, [unit, count, content]);
  const start = async () => {
    setState('loading');
    try {
      const [c] = await Promise.all([loaded ?? loadGuided(unit), loadPlayer()]);
      if (!c) throw new Error('no content');
      if (/^#learn-(?:\d+|lab)$/.test(location.hash)) history.replaceState(history.state, '', '#learn');
      setContent(c);
    } catch { setState('failed'); }
  };
  const middle = saved && saved.at > 0 && saved.at < count;
  if (content) return <Suspense fallback={<div className="gl" />}><Player unit={unit} content={content} next={next} /></Suspense>;
  return (
    <section className={children ? 'gl gl-intro gl-with-graph' : 'gl gl-intro'} aria-label="לנסות יחד" data-ready={saved && (!children || loaded) ? '' : undefined}>
      <p className="gl-kicker">{children ? <>התנסות חופשית<span className="gl-meta"> · בשיעור {count} צעדים · בערך {minutes} דקות</span></> : 'לנסות יחד'}</p>
      <p className="gl-goal">{goal}</p>
      {!children && <p className="gl-meta">{count} צעדים קצרים, בערך {minutes} דקות. אתם פותרים, ומקבלים תגובה על כל צעד.</p>}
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
