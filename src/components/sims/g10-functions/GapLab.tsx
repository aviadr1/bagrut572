import { useState } from 'react';
import { C, Dot, Fill, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/GapLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** f(x) = x^2 - 2x - 1 and g(x) = x + 3. They meet at -1 and 4. */
const f = (x: number) => x * x - 2 * x - 1; const g = (x: number) => x + 3;
/** Two graphs and the vertical segment between them. */
export default function GapLab({ initialX = 0, ...embed }: { initialX?: number } & Embed) {
  const [x, setX] = useState(initialX); const go = (v: number) => setX(clamp(snap(v, 0.5), -2, 5)); const a = f(x); const b = g(x); const L = Math.abs(a - b); const meet = near(a, b);
  return (
    <Sim embed={embed} name="GapLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-3, 6]} y={[-4, 9]} aspect={1.05} label={fillSim(wording.diagram.plot, fmt(x), fmt(L))}>
          <Fill f={g} g={f} a={-1} b={4} fill={C.b} opacity={0.12} /><Fn f={f} stroke={C.a} width={3} /><Fn f={g} stroke={C.b} width={3} />
          <Seg a={p(x, a)} b={p(x, b)} stroke={C.d} width={5} /><Dot at={p(x, a)} r={5} fill={C.a} />
          <Handle at={p(x, b)} name={wording.diagram.handle} k="x" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.5)} />
          <Label at={p(5, 8)} text="g" dx={10} dy={12} fill={C.b} /><Label at={p(-2, 7)} text="f" dx={10} dy={0} fill={C.a} />
        </Plot>
      }>
      <Readout lines={['$f(x)=x^2-2x-1$, $\\;g(x)=x+3$', fillSim(wording.readouts.line, fmt(x), fmt(a), fmt(b)), meet ? wording.readouts.line2 : a > b ? wording.readouts.line3 : wording.readouts.line4, fillSim(wording.readouts.line5, fmt(L))]} />
      <Controls><Slider k="x" label={wording.controls.slider} value={x} min={-2} max={5} step={0.5} onChange={go} show={fmt(x)} /></Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: meet, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: x === 1.5, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: a > b && near(L, 6), why: wording.tasks.item3.why },
      ]} />
    </Sim>
  );
}
