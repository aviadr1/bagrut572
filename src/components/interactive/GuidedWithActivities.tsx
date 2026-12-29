import { useEffect, useState } from 'react';
import type { Guided as Content } from '../../data/interactive/types';
import { activities, loadGuided } from '../../lib/interactive';
import MathText from '../MathText';
import Activity from './Activity';
import Guided, { type GuidedProps } from './Guided';

function CopyLink({ slot }: { slot: number | 'lab' }) {
  const [result, setResult] = useState('');
  async function copy() {
    const url = new URL(location.href);
    url.hash = 'learn-' + slot;
    try {
      await navigator.clipboard.writeText(url.href);
      setResult('copied');
    } catch {
      setResult(url.href);
    }
  }
  return <>
    <button type="button" className="btn btn-quiet" onClick={copy} aria-live="polite">
      {result === 'copied' ? 'הקישור הועתק' : 'העתקת קישור לפעילות'}
    </button>
    {result && result !== 'copied' && <input dir="ltr" aria-label="קישור לפעילות" readOnly value={result}
      onFocus={e => e.target.select()} autoFocus />}
  </>;
}

/** Astro supplies the first diagram as static HTML. Load the callbacks only when visible. */
export default function GuidedWithActivities({ children, ...props }: React.PropsWithChildren<GuidedProps>) {
  const [guide, setGuide] = useState<Content | null>(null);
  const [failed, setFailed] = useState(false);
  const [slot, setSlot] = useState('');
  useEffect(() => {
    const readHash = () => setSlot(location.hash.startsWith('#learn-') ? location.hash.slice(7) : '');
    readHash();
    addEventListener('hashchange', readHash);
    return () => removeEventListener('hashchange', readHash);
  }, []);
  useEffect(() => {
    if (failed) return;
    let active = true;
    loadGuided(props.unit).then(content => {
      if (active) content ? setGuide(content) : setFailed(true);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [props.unit, failed]);

  const list = guide && activities(guide);
  const current = list && (list.items.find(a => String(a.slot) === slot) ?? list.first);
  return (
    <Guided {...props} loaded={guide}>
      <section className="gl-explore" aria-label="התנסות חופשית" data-activity={current?.slot}>
        {list && current ? <>
          {list.items.length > 1 && <nav aria-label="פעילויות בשיעור">
            {list.items.map(a => <a key={a.slot} href={`#learn-${a.slot}`}
              aria-current={a === current ? 'true' : undefined}><MathText text={a.step.title} /></a>)}
          </nav>}
          <Activity key={current.slot} step={current.step} goal={props.goal} />
          <CopyLink key={'copy-' + current.slot} slot={current.slot} />
        </> : <>
          {failed && <p role="alert">הפעילות לא נטענה. <button type="button" className="btn btn-quiet"
            onClick={() => setFailed(false)}>לנסות שוב</button></p>}
          <div inert>{children}</div>
        </>}
      </section>
    </Guided>
  );
}
