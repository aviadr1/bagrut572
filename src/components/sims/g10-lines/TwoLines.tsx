import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import { Cells } from './grid';
import type { Embed } from '../../../lib/plot/embed';
import { add, clamp, p, scale, sub, type P } from '../../../lib/plot/math';
import { cross, dotOf, fracTex, lineTex, meet, same, slopeTex } from './line-math';
import wording from '../../../data/sim-copy/TwoLines.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

export type TwoShow = 'parallel' | 'perpendicular' | 'meeting';
const ASK: Record<TwoShow, string> = {
  parallel: wording.opening.ask_parallel,
  perpendicular: wording.opening.ask_perpendicular,
  meeting: wording.opening.ask_meeting,
};
const Rise = ({ a, b, color }: { a: P; b: P; color: string }) => (a.x === b.x || a.y === b.y ? null : <><Seg a={a} b={p(b.x, a.y)} stroke={color} width={1.75} dash="5 4" /><Seg a={p(b.x, a.y)} b={b} stroke={color} width={1.75} dash="5 4" /></>);

/** Line 1 through A and B, line 2 through P and Q, all on the grid, so that every slope is exact. */
export default function TwoLines({ show = 'meeting', initialA = p(-3, -2), initialB = p(1, 0), initialP = p(-2, 2), initialQ = p(1, 4), ...embed }: { show?: TwoShow; initialA?: P; initialB?: P; initialP?: P; initialQ?: P } & Embed) {
  const [s, setS] = useState({ A: initialA, B: initialB, P: initialP, Q: initialQ }); const [step, setStep] = useState(show === 'perpendicular');
  const { A, B, P: E, Q } = s; const grid = (q: P) => p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5));
  /** Two points of one line may not meet: a line would disappear. */
  const put = (k: keyof typeof s, mate: keyof typeof s) => (q: P) => { const v = grid(q); if (!same(v, s[mate])) setS({ ...s, [k]: v }); };
  const m1 = slopeTex(A, B), m2 = slopeTex(E, Q); const flat = cross(A, B, E, Q) === 0; const equal = flat && cross(A, B, A, E) === 0; const right = dotOf(A, B, E, Q) === 0; const x = meet(A, B, E, Q);
  const inside = !!x && Math.abs(x.at.x) <= 6.8 && Math.abs(x.at.y) <= 5.8; const axes = m1 === null || m2 === null;
  const product = axes ? '' : fracTex((B.y - A.y) * (Q.y - E.y), (B.x - A.x) * (Q.x - E.x));
  const ends = (a: P, b: P) => ({ a: sub(a, scale(sub(b, a), 20)), b: add(b, scale(sub(b, a), 20)) });
  const relation = equal ? wording.readouts.relation : flat ? wording.readouts.relation2 : right ? wording.readouts.relation3 : wording.readouts.relation4;
  const tasks: Record<TwoShow, Task[]> = {
    parallel: [
      { ask: wording.tasks.parallel1.ask, ok: flat && !equal, why: wording.tasks.parallel1.why },
      { ask: wording.tasks.parallel2.ask, ok: equal, why: wording.tasks.parallel2.why },
      { ask: wording.tasks.parallel3.ask, ok: flat && !equal && m1 === null, why: wording.tasks.parallel3.why },
    ],
    perpendicular: [
      { ask: wording.tasks.perpendicular1.ask, ok: right && !axes, why: wording.tasks.perpendicular1.why },
      { ask: wording.tasks.perpendicular2.ask, ok: right && m1 === '-3', why: wording.tasks.perpendicular2.why },
      { ask: wording.tasks.perpendicular3.ask, ok: right && axes, why: wording.tasks.perpendicular3.why },
    ],
    meeting: [
      { ask: wording.tasks.meeting1.ask, ok: !!x && Math.abs(x.at.x - 2) < 1e-9 && Math.abs(x.at.y - 1) < 1e-9, why: wording.tasks.meeting1.why },
      { ask: wording.tasks.meeting2.ask, ok: flat && !equal, why: wording.tasks.meeting2.why },
      { ask: wording.tasks.meeting3.ask, ok: !!x && !inside, why: wording.tasks.meeting3.why },
    ],
  };
  return (
    <Sim embed={embed} name="TwoLines" title={{ parallel: wording.readouts.parallel, perpendicular: wording.readouts.perpendicular, meeting: wording.readouts.meeting }[show]} ask={ASK[show]}
      stage={<Plot x={[-6.8, 6.8]} y={[-5.8, 5.8]} aspect={0.853} grid={false} label={wording.diagram.plot}>
        <Cells x={[-6.8, 6.8]} y={[-5.8, 5.8]} />
        <Seg {...ends(A, B)} stroke={C.a} width={2.75} /><Seg {...ends(E, Q)} stroke={C.b} width={2.75} />
        {step && <><Rise a={A} b={B} color={C.a} /><Rise a={E} b={Q} color={C.b} /></>}
        {show !== 'parallel' && inside && <><Dot at={x.at} r={6} fill={C.d} />{show === 'meeting' && <Label at={x.at} text="M" dx={0} dy={24} anchor="middle" fill={C.d} />}</>}
        <Handle at={A} name="A" label="A" color={C.a} step={1} onMove={put('A', 'B')} /><Handle at={B} name="B" label="B" color={C.a} step={1} onMove={put('B', 'A')} />
        <Handle at={E} name="P" label="P" color={C.b} step={1} onMove={put('P', 'Q')} /><Handle at={Q} name="Q" label="Q" color={C.b} step={1} onMove={put('Q', 'P')} />
      </Plot>}>
      <Readout lines={[
        fillSim(wording.readouts.line, lineTex(A, B)), fillSim(wording.readouts.line2, lineTex(E, Q)),
        show === 'perpendicular' ? (axes ? wording.readouts.line3 : `$m_1\\cdot m_2=${product}$`) : show === 'parallel' && fillSim(wording.readouts.line4, m1 === null ? wording.readouts.line5 : `$${m1}$`, m2 === null ? wording.readouts.line6 : `־$${m2}$`),
        show === 'meeting' ? (x ? fillSim(wording.readouts.line7, x.tex, inside ? '' : wording.readouts.line8) : relation) : relation,
      ]} />
      <Controls><Check k="step" label={wording.controls.check} on={step} set={setStep} /></Controls>
      <Tasks key={show} items={tasks[show]} />
    </Sim>
  );
}
