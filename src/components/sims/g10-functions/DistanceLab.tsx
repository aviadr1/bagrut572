import { useState } from 'react';
import { C, Dot, Fn, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, sgn, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/DistanceLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** |x-a| as a distance on the number line, laid up as the height of the graph. */
export default function DistanceLab({ initialA = 0, initialX = 2, ...embed }: { initialA?: number; initialX?: number } & Embed) {
  const [a, setA] = useState(initialA); const [x, setX] = useState(initialX); const [seen, setSeen] = useState<number[]>([]); const d = Math.abs(x - a);
  const go = (v: number) => { const n = clamp(snap(v, 0.5), -6, 6); setX(n); if (near(Math.abs(n - a), 4) && !seen.includes(n)) setSeen([...seen, n]); };
  const move = (v: number) => { setA(v); setSeen([]); }; const rule = a === 0 ? '|x|' : `|x${sgn(-a)}|`;
  return (
    <Sim embed={embed} name="DistanceLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-7, 7]} y={[-1.5, 7.5]} aspect={0.68} label={fillSim(wording.diagram.plot, fmt(x), fmt(a), fmt(d))}>
          <Fn f={(u) => Math.abs(u - a)} stroke={C.a} width={3} /><Seg a={p(a, 0)} b={p(x, 0)} stroke={C.b} width={6} /><Seg a={p(x, 0)} b={p(x, d)} stroke={C.b} width={3} dash="5 4" />
          <Dot at={p(a, 0)} r={6} fill={C.c} /><Dot at={p(x, d)} r={6} fill={C.a} /><Handle at={p(x, 0)} name={wording.diagram.handle} label="x" k="x" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.5)} />
        </Plot>
      }>
      <Readout lines={[`$f(x)=${rule}$`, fillSim(wording.readouts.line, fmt(x), fmt(a), fmt(d))]} />
      <Controls><Slider k="x" label={wording.controls.slider} value={x} min={-6} max={6} step={0.5} show={fmt(x)} onChange={go} /><Slider k="a" label={wording.controls.slider2} value={a} min={-3} max={3} step={1} show={fmt(a)} onChange={move} /></Controls>
      <Tasks key={a} items={[{ ask: wording.tasks.item1.ask, ok: seen.length === 2, why: fillSim(wording.tasks.item1.why, rule, fmt(a - 4), fmt(a + 4)) }]} />
    </Sim>
  );
}
