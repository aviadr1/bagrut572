import { useState } from 'react';
import { C, Dot, Fn, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Pick, Readout, Sim, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/RootLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

type Side = 'up' | 'down';
/** What stands under the root is a parabola; drag its vertex and watch the domain, the end points and the pieces of the graph of the root. */
export default function RootLab({ initial = 'down', initialP = 1, initialC = 4, ...embed }: { initial?: Side; initialP?: number; initialC?: number } & Embed) {
  const [side, setSide] = useState<Side>(initial); const [q, setQ] = useState(initialP); const [c, setC] = useState(initialC);
  const a = side === 'up' ? 1 : -1; const f = (x: number) => a * (x - q) ** 2 + c; const g = (x: number) => Math.sqrt(f(x)); const cut = -c * a; // (x − q)² = cut on the axis
  const w = cut >= 0 ? Math.sqrt(cut) : NaN; const l = fmt(q - w), r = fmt(q + w);
  const two = side === 'up' && c < 0, arc = side === 'down' && c > 0, dot = side === 'down' && c === 0, none = side === 'down' && c < 0;
  const domain = two ? fillSim(wording.readouts.domain, l, r) : arc ? `$${l}\\le x\\le${r}$` : dot ? fillSim(wording.readouts.domain2, q) : none ? wording.readouts.domain3 : wording.readouts.domain4;
  const points = two ? fillSim(wording.readouts.points, l, r) : arc ? fillSim(wording.readouts.points2, q, fmt(Math.sqrt(c)), l, r) : none ? wording.readouts.points3 : dot ? wording.readouts.points4 : fillSim(wording.readouts.points5, q, fmt(Math.sqrt(c)));
  const move = (x: number, y: number) => { setQ(clamp(Math.round(x), -4, 4)); setC(clamp(Math.round(y), -9, 9)); };
  return (
    <Sim embed={embed} name="RootLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-8, 8]} y={[-10, 10]} label={fillSim(wording.diagram.plot, q, c)}>
          <Fn f={f} stroke={C.b} width={2} dash="6 5" />
          {two ? <><Fn f={g} to={q - w} stroke={C.a} width={3.5} /><Fn f={g} from={q + w} stroke={C.a} width={3.5} /></> : arc ? <Fn f={g} from={q - w} to={q + w} stroke={C.a} width={3.5} /> : side === 'up' && <Fn f={g} stroke={C.a} width={3.5} />}
          {arc && <Seg a={p(q - w, 0)} b={p(q + w, 0)} stroke={C.d} width={4} />}
          {two && <><Seg a={p(-8, 0)} b={p(q - w, 0)} stroke={C.d} width={4} /><Seg a={p(q + w, 0)} b={p(8, 0)} stroke={C.d} width={4} /></>}
          {(two || arc || dot) && <><Dot at={p(q - w, 0)} r={5} fill={C.a} /><Dot at={p(q + w, 0)} r={5} fill={C.a} /></>}
          <Handle at={p(q, c)} name={wording.diagram.handle} k="v" color={C.b} valueText={`(${q}, ${c})`} onMove={(t) => move(t.x, t.y)} onArrow={(dx, dy) => move(q + dx, c + dy)} />
        </Plot>
      }>
      <Pick k="side" label={wording.controls.pick} value={side} onChange={setSide} options={[['up', wording.controls.pick2], ['down', wording.controls.pick3]]} />
      <Readout lines={[fillSim(wording.readouts.line, domain), points]} />
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: side === 'down' && q === 0 && c === 9, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: side === 'up' && c === 4, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: side === 'up' && c === -4, why: wording.tasks.item3.why },
      ]} />
    </Sim>
  );
}
