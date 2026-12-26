import { useEffect, useRef } from 'react';
import { Spiral, type View } from '../../lib/spiral-picker';

/** The shared spiral in React. `place` names the list that is shown and `depth` its level: a change of place opens inwards or goes back out. */
export default function SpiralPicker({ view, place, depth, label }: { view: View; place: string; depth: number; label: string }) {
  const root = useRef<HTMLElement>(null), spiral = useRef<Spiral>(null), was = useRef<{ place: string; depth: number }>(null);
  useEffect(() => { spiral.current = new Spiral(root.current!); return () => { spiral.current!.destroy(); was.current = null; }; }, []);
  useEffect(() => {
    const from = !was.current || was.current.place === place ? undefined : depth < was.current.depth ? 'out' : 'in';
    was.current = { place, depth };
    spiral.current!.show(view, from);
  }, [view, place, depth]);
  return <section className="spiral" ref={root} aria-label={label} />;
}
