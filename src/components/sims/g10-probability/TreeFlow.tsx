import { useState } from 'react';
import { C, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { fmt, p } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/TreeFlow.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

const N = 1000;
export interface FlowNames { /** first source */ A: string; /** second source */ notA: string; B: string; notB: string; /** what flows */ unit: string }
const PARTS: FlowNames = { A: wording.readouts.A, notA: wording.readouts.notA, B: wording.readouts.B, notB: wording.readouts.notB, unit: wording.readouts.unit };
/** A thousand items go down a two-stage tree. The width of a branch is the number of items in it. */
export default function TreeFlow({ initialA = 60, initialP = 5, initialQ = 10, names = PARTS, initialBack = false, ...embed }: { initialA?: number; initialP?: number; initialQ?: number; names?: FlowNames; /** colour only the ends that give B */ initialBack?: boolean } & Embed) {
  const [a, setA] = useState(initialA); const [pp, setP] = useState(initialP); const [qq, setQ] = useState(initialQ); const [back, setBack] = useState(initialBack);
  const nA = 10 * a, nO = N - nA, ab = (nA * pp) / 100, ob = (nO * qq) / 100, ends = [ab, nA - ab, ob, nO - ob], total = ab + ob;
  const xs = [8.9, 6.35, 3.65, 1.1], col = [C.b, C.muted, C.b, C.muted];
  const w = (n: number) => (n > 0 ? Math.max(1.5, (n / N) * 26) : 0);
  const say = (n: number) => fmt(n, 1);
  return (
    <Sim embed={embed} name="TreeFlow" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={[-0.3, 10.3]} y={[-0.9, 8.2]} aspect={0.84} axes={false} grid={false} label={fillSim(wording.diagram.plot, N, nA, names.A, nO, names.notA, say(total), names.B)}>
        <Seg a={p(5, 7.1)} b={p(7.6, 4.75)} stroke={C.a} width={w(nA)} opacity={back ? 0.25 : 0.75} /><Seg a={p(5, 7.1)} b={p(2.4, 4.75)} stroke={C.c} width={w(nO)} opacity={back ? 0.25 : 0.75} />
        {xs.map((x, i) => (ends[i]! > 0 ? <Seg key={i} a={p(i < 2 ? 7.6 : 2.4, 3.35)} b={p(x, 1.25)} stroke={col[i]} width={w(ends[i]!)} opacity={back && i % 2 ? 0.2 : 0.8} /> : null))}
        <Label at={p(5, 7.6)} text={String(N)} anchor="middle" dx={0} dy={2} size={18} />
        <Label at={p(7.6, 4.05)} text={names.A} anchor="middle" dx={0} dy={-4} /><Label at={p(7.6, 4.05)} text={String(nA)} anchor="middle" dx={0} dy={14} size={17} fill={C.a} />
        <Label at={p(2.4, 4.05)} text={names.notA} anchor="middle" dx={0} dy={-4} /><Label at={p(2.4, 4.05)} text={String(nO)} anchor="middle" dx={0} dy={14} size={17} fill={C.c} />
        {xs.map((x, i) => <g key={`t${i}`}><Label at={p(x, 0.65)} text={i % 2 ? names.notB : names.B} anchor="middle" dx={0} dy={2} fill={i % 2 ? C.muted : C.fg} /><Label at={p(x, 0.65)} text={say(ends[i]!)} anchor="middle" dx={0} dy={21} size={17} fill={col[i]} /></g>)}
      </Plot>}>
      <Readout lines={[
        fillSim(wording.readouts.line, names.A, fmt(a / 100), fmt(pp / 100), fmt((a * pp) / 1e4, 4), names.notA, fmt(1 - a / 100), fmt(qq / 100), fmt(((100 - a) * qq) / 1e4, 4)),
        fillSim(wording.readouts.line2, names.B, say(total), N, fmt(total / N, 4)),
        total > 0 ? fillSim(wording.readouts.line3, names.A, say(ab), say(total), (ab / total).toFixed(3)) : fillSim(wording.readouts.line4, names.B),
      ]} />
      <Controls>
        <Slider k="a" label={fillSim(wording.controls.slider, names.A)} value={a} min={0} max={100} step={5} onChange={setA} show={`${a}\\%`} />
        <Slider k="p" label={fillSim(wording.controls.slider2, names.B, names.A)} value={pp} min={0} max={100} step={1} onChange={setP} show={`${pp}\\%`} />
        <Slider k="q" label={fillSim(wording.controls.slider3, names.B, names.notA)} value={qq} min={0} max={100} step={1} onChange={setQ} show={`${qq}\\%`} />
        <Check k="back" label={fillSim(wording.controls.check, names.B)} on={back} set={setBack} />
      </Controls>
      <Tasks items={[
        { ask: fillSim(wording.tasks.item1.ask, names.A), ok: a === 50, why: wording.tasks.item1.why },
        { ask: fillSim(wording.tasks.item2.ask, names.unit, names.B), ok: Math.abs(total - 80) < 1e-9 && pp !== qq, why: wording.tasks.item2.why },
        { ask: fillSim(wording.tasks.item3.ask, names.B, names.notA, names.A), ok: a > 50 && ob > ab, why: wording.tasks.item3.why },
      ]} />
    </Sim>
  );
}
