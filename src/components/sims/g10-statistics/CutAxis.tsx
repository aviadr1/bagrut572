import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import { eq, fmt, p } from '../../../lib/plot/math';
import type { Embed } from '../../../lib/plot/embed';
import wording from '../../../data/sim-copy/CutAxis.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** Two bars whose axis can start anywhere: the data stay, the impression changes. */
export default function CutAxis({ initial = [52, 56], names = [wording.readouts.CutAxis, wording.readouts.CutAxis2], initialStart = 50, ...embed }: { initial?: [number, number]; names?: [string, string]; initialStart?: number } & Embed) {
  const [start, setStart] = useState(initialStart); const [nums, setNums] = useState(false);
  const [a, b] = initial, top = 60, h = top - start, seen = (b - start) / (a - start), real = b / a, last = Math.floor((a - 1) / 5) * 5;
  const Y = (v: number) => (v - start) / h, step = h > 30 ? 10 : h > 12 ? 5 : 2;
  const ticks = Array.from({ length: Math.floor(top / step) + 1 }, (_, i) => i * step).filter((v) => v > start);
  return (
    <Sim name="CutAxis" title={wording.opening.title} embed={embed} ask={wording.opening.ask}
      stage={<Plot x={[-0.7, 2.9]} y={[-0.14, 1.12]} aspect={0.66} axes={false} grid={false} label={fillSim(wording.diagram.plot, a, b, start)}>
        {ticks.map((v) => <g key={v}><Seg a={p(-0.15, Y(v))} b={p(2.8, Y(v))} stroke={C.grid} width={1} /><Label at={p(-0.2, Y(v))} text={String(v)} anchor="end" dx={0} dy={5} size={15} fill={C.muted} /></g>)}
        <Label at={p(-0.2, 0)} text={String(start)} anchor="end" dx={0} dy={5} size={15} fill={start ? C.b : C.muted} />
        {[a, b].map((v, i) => <g key={i}>
          <Poly close pts={[p(i * 1.3 + 0.2, 0), p(i * 1.3 + 1.1, 0), p(i * 1.3 + 1.1, Y(v)), p(i * 1.3 + 0.2, Y(v))]} stroke={i ? C.b : C.a} fill={i ? C.b : C.a} fillOpacity={0.35} />
          <Label at={p(i * 1.3 + 0.65, 0)} text={names[i]} anchor="middle" dx={0} dy={19} size={15} fill={C.muted} />
          {nums && <Label at={p(i * 1.3 + 0.65, Y(v))} text={String(v)} anchor="middle" dx={0} dy={-7} size={16} fill={i ? C.b : C.a} />}
        </g>)}
        <Seg a={p(-0.15, 0)} b={p(2.8, 0)} stroke={start ? C.b : C.axis} width={2} />
      </Plot>}>
      <Controls>
        <Slider k="start" label={wording.controls.slider} value={start} min={0} max={last} step={5} onChange={setStart} />
        <Check k="nums" label={wording.controls.check} on={nums} set={setNums} />
      </Controls>
      <Readout lines={[
        fillSim(wording.readouts.line, b, a, eq(real), fmt((real - 1) * 100, 1)),
        fillSim(wording.readouts.line2, fmt(seen)),
      ]} />
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: start === 0, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: seen >= 2, why: fillSim(wording.tasks.item2.why, start, a - start, b - start) },
      ]} />
    </Sim>
  );
}
