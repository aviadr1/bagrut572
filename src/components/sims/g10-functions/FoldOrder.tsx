import { useState } from 'react';
import { C, Fn, Handle, Label, Plot } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, sgn, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/FoldOrder.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

export type Order = 'fold-first' | 'move-first';
const f = (x: number) => x * x - 2 * x - 3; // zeros -1 and 3, minimum (1,-4)
/** |f(x)|+k folds and then moves; |f(x)+k| moves and then folds. */
export const folded = (o: Order, k: number) => (x: number): number => (o === 'fold-first' ? Math.abs(f(x)) + k : Math.abs(f(x) + k));
export default function FoldOrder({ initial = 'fold-first', initialK = 0, ...embed }: { initial?: Order; initialK?: number } & Embed) {
  const [o, setO] = useState<Order>(initial); const [k, setK] = useState(initialK); const go = (v: number) => setK(clamp(snap(v, 0.5), -4, 4)); const g = folded(o, k); const other = folded(o === 'fold-first' ? 'move-first' : 'fold-first', k);
  const low = o === 'fold-first' ? k : Math.max(0, k - 4);
  return (
    <Sim embed={embed} name="FoldOrder" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-3.5, 5.5]} y={[-5, 8.5]} aspect={0.95} label={fillSim(wording.diagram.plot, o === 'fold-first' ? wording.diagram.plot2 : wording.diagram.plot3, fmt(k))}>
          <Fn f={f} stroke={C.muted} width={2} opacity={0.75} /><Fn f={other} stroke={C.b} width={1.75} dash="3 6" /><Fn f={g} stroke={C.a} width={3.25} />
          <Handle at={p(1, g(1))} name={wording.diagram.handle} k="k" color={C.a} onMove={(q) => go(o === 'fold-first' ? q.y - 4 : 4 - q.y)} onArrow={(dx, dy) => go(k + (o === 'fold-first' ? 1 : -1) * dy * 0.5)} /><Label at={p(-3.5, 8.5)} text="f" dx={12} dy={24} fill={C.muted} />
        </Plot>
      }>
      <Pick k="order" label={wording.controls.pick} value={o} onChange={setO} options={[['fold-first', wording.controls.pick2], ['move-first', wording.controls.pick3]]} />
      <Readout lines={[o === 'fold-first' ? `$g(x)=|f(x)|${sgn(k)}$` : k === 0 ? '$g(x)=|f(x)|$' : `$g(x)=|f(x)${sgn(k)}|$`, fillSim(wording.readouts.line, fmt(low)), k === 0 ? wording.readouts.line2 : fillSim(wording.readouts.line3, fmt(g(1)), fmt(other(1)))]} />
      <Controls><Slider k="k" label={wording.controls.slider} value={k} min={-4} max={4} step={0.5} show={fmt(k)} onChange={go} /></Controls>
    </Sim>
  );
}
