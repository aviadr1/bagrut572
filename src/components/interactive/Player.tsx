import { useEffect, useRef, useState } from 'react';
import type { Guided, Step } from '../../data/interactive/types';
import { getGuided, saveGuided } from '../../lib/interactive-progress';
import MathText from '../MathText';
import { Picture } from './Picture';
import { StepBody } from './steps';
import '../../lib/plot/sim.css';

export default function Player({ unit, content, next }: { unit: string; content: Guided; next?: { href: string; label: string } }) {
  const n = content.steps.length;
  // Rendered only in the browser, after the student pressed start, so reading storage here is safe.
  const [reached, setReached] = useState(() => { const at = getGuided(unit).at; return at >= n ? 0 : at; });
  const [at, setAt] = useState(reached);
  const [solved, setSolved] = useState(false);
  const box = useRef<HTMLElement>(null), head = useRef<HTMLHeadingElement>(null), go = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    head.current?.focus({ preventScroll: true });
    if (!box.current) return;
    scrollTo({ top: scrollY, behavior: 'instant' }); // stops the smooth scroll to the continue button, if it is still running
    const top = box.current.getBoundingClientRect().top, bars = parseFloat(getComputedStyle(box.current).scrollMarginTop); // the sticky header and stepper
    if (top < bars - 1 || top > innerHeight * 0.6) box.current.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [at]);
  useEffect(() => { if (solved) { go.current?.focus({ preventScroll: true }); go.current?.scrollIntoView({ block: 'nearest' }); } }, [solved]);

  const show = (i: number) => { setSolved(false); setAt(i); };
  const forward = () => {
    const to = at + 1;
    if (to > reached) { setReached(to); saveGuided(unit, to === n ? { at: n, done: getGuided(unit).done ?? Date.now() } : { at: to }); }
    show(to);
  };
  const again = () => { saveGuided(unit, { at: 0 }); setReached(0); show(0); };

  if (at === n) return (
    <section className="gl" ref={box} aria-label="לומדים בפעולה">
      <h2 className="gl-title" ref={head} tabIndex={-1}>סיימתם. את זה לוקחים הלאה:</h2>
      <ul className="gl-take">{content.takeaways.map((t) => <li key={t}><MathText text={t} /></li>)}</ul>
      <div className="gl-actions">
        {next && <a className="btn btn-primary" href={next.href}>{next.label}</a>}
        <button type="button" className="btn" onClick={() => show(n - 1)}>חזרה לצעד האחרון</button>
        <button type="button" className="btn btn-quiet" onClick={again}>מההתחלה</button>
      </div>
    </section>
  );
  const step: Step = content.steps[at], open = solved || at < reached;
  return (
    <section className="gl" ref={box} aria-label="לומדים בפעולה" data-step={at} data-kind={step.kind}>
      <div className="gl-top">
        <p className="gl-count">צעד {at + 1} מתוך {n}</p>
        <div className="gl-bar" aria-hidden="true">{content.steps.map((_, i) => <i key={i} className={i < reached || (i === at && solved) ? 'is-done' : i === at ? 'is-now' : undefined} />)}</div>
      </div>
      <h2 className="gl-title" ref={head} tabIndex={-1}><MathText text={step.title} /></h2>
      <div className="gl-text"><MathText text={step.text} /></div>
      {step.figure && <Picture fig={step.figure} />}
      <StepBody key={at} step={step} seed={`${unit}#${at}`} unit={unit} index={at} onSolved={() => setSolved(true)} />
      <div className="gl-foot">
        {at > 0 && <button type="button" className="btn btn-quiet" onClick={() => show(at - 1)}>הצעד הקודם</button>}
        {(open || step.kind === 'explain') && <button ref={go} type="button" className="btn btn-primary gl-next" aria-describedby="gl-say" onClick={forward}>
          {step.kind === 'explain' && step.next ? step.next : at === n - 1 ? 'סיום' : 'ממשיכים'}
        </button>}
      </div>
    </section>
  );
}
