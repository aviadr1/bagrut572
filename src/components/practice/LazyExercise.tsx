/** An exercise that is known from the index: its topic is loaded when it is shown, and the code that draws exercises with it. */
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import type { TopicId } from '../../data/curriculum';
import { loadTopic } from '../../data/exercises/load';
import type { Brief, Exercise } from '../../data/types';

const VIEWS = { card: () => import('./ExerciseCard'), quick: () => import('./QuickCard') };
type Views = { [K in keyof typeof VIEWS]: Awaited<ReturnType<(typeof VIEWS)[K]>> };
const topics = new Map<TopicId, Map<string, Exercise>>(), views: Partial<Views> = {};

function useLoaded<K extends keyof Views>(brief: Brief, kind: K) {
  const [, again] = useState(0), [failed, setFailed] = useState(false);
  const exercise = topics.get(brief.topic)?.get(brief.id), view = views[kind] as Views[K] | undefined, ready = !!exercise && !!view;
  useEffect(() => {
    if (ready) return;
    let on = true;
    Promise.all([
      topics.has(brief.topic) || loadTopic(brief.topic).then((list) => topics.set(brief.topic, new Map(list.map((e) => [e.id, e])))),
      views[kind] || VIEWS[kind]().then((v) => { Object.assign(views, { [kind]: v }); }),
    ]).then(() => { if (on) again((n) => n + 1); }, () => { if (on) setFailed(true); });
    return () => { on = false; };
  }, [brief.id, kind, ready]);
  return { exercise, view, failed };
}
function Waiting({ failed }: { failed: boolean }) {
  return (
    <div className="card" style={{ minHeight: '18rem' }} role="status">
      {failed ? <p>התרגיל לא נטען. בדקו את החיבור לאינטרנט. <button type="button" className="btn" onClick={() => location.reload()}>לנסות שוב</button></p> : <p className="muted">טוענים את התרגיל...</p>}
    </div>
  );
}

type CardProps = Omit<ComponentProps<Views['card']['default']>, 'exercise'>;
/** above: something about the exercise that needs its content, such as names of its parts. */
export default function LazyExercise({ brief, above, ...rest }: CardProps & { brief: Brief; above?: (e: Exercise, letters: string[]) => ReactNode }) {
  const { exercise, view, failed } = useLoaded(brief, 'card');
  if (!exercise || !view) return <Waiting failed={failed} />;
  return <>{above?.(exercise, view.LETTERS)}<view.default exercise={exercise} {...rest} /></>;
}
export function LazyQuick({ brief, ...rest }: Omit<ComponentProps<Views['quick']['default']>, 'exercise'> & { brief: Brief }) {
  const { exercise, view, failed } = useLoaded(brief, 'quick');
  return exercise && view ? <view.default exercise={exercise} {...rest} /> : <Waiting failed={failed} />;
}
