import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg, px, usePlot } from '../../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import { clamp, eq, fmt, p, snap } from '../../../lib/plot/math';
import type { Embed } from '../../../lib/plot/embed';
import { mean, median, sd } from '../../../data/topics/g10-statistics/marks';
import wording from '../../../data/sim-copy/DataLine.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** A balance point under the line: a small triangle with its tip on the line. */
function Tip({ x, color }: { x: number; color: string }) {
  const { X, Y } = usePlot(); const a = px(X(x)), b = px(Y(0));
  return <polygon points={`${a},${b + 2} ${a - 8},${b + 16} ${a + 8},${b + 16}`} fill={color} />;
}
/** Data points on a number line. Drag one and watch the measures. show="center": mean and median. show="spread": mean, range and standard deviation. */
export default function DataLine({ initial = [2, 4, 5, 6, 8], from = 0, to = 10, show = 'all', ...embed }: { initial?: number[]; from?: number; to?: number; show?: 'center' | 'spread' | 'all' } & Embed) {
  const [v, setV] = useState(initial); const [marks, setMarks] = useState(true);
  const m = mean(v), md = median(v), s = sd(v), r = Math.max(...v) - Math.min(...v), sorted = [...v].sort((a, b) => a - b), mid = show !== 'spread', wide = show !== 'center', L = to - from;
  const put = (i: number, x: number) => setV(v.map((q, k) => (k === i ? snap(clamp(x, from, to), 1) : q)));
  const height = v.map((q, i) => v.slice(0, i).filter((o) => o === q).length); // equal values stand on each other
  const tasks: Task[] = [
    ...(mid ? [
      { ask: wording.tasks.item1.ask, ok: Math.abs(m - mean(initial)) > 1e-9 && md === median(initial), why: wording.tasks.item1.why },
      { ask: wording.tasks.item2.ask, ok: m - md >= 1 - 1e-9, why: wording.tasks.item2.why }] : []),
    ...(wide ? [
      { ask: wording.tasks.item3.ask, ok: s < 1e-9, why: wording.tasks.item3.why },
      { ask: wording.tasks.item4.ask, ok: s >= 4, why: wording.tasks.item4.why }] : []),
  ];
  return (
    <Sim name="DataLine" title={wording.opening.title} embed={embed}
      ask={show === 'spread' ? wording.opening.ask : wording.opening.ask2}
      stage={<Plot x={[from - L * 0.09, to + L * 0.09]} y={[-3, 4.9]} aspect={0.64} axes={false} grid={false} label={fillSim(wording.diagram.plot, v.length, sorted.join(', '), fmt(m), fmt(md), fmt(s))}>
        {marks && wide && <Poly close pts={[p(m - s, 0), p(m + s, 0), p(m + s, 4.4), p(m - s, 4.4)]} stroke={C.c} fill={C.c} fillOpacity={0.12} width={1.25} />}
        <Seg a={p(from - L * 0.05, 0)} b={p(to + L * 0.05, 0)} stroke={C.axis} width={1.5} />
        {Array.from({ length: L + 1 }, (_, i) => from + i).filter((k) => L <= 12 || k % 2 === 0).map((k) => <g key={k}><Seg a={p(k, 0)} b={p(k, 0.12)} stroke={C.axis} width={1.25} /><Label at={p(k, -1.15)} text={String(k)} anchor="middle" dx={0} dy={0} size={15} fill={C.muted} /></g>)}
        {marks && <Tip x={m} color={C.b} />}
        {marks && <Label at={p(m, -1.95)} text={wording.readouts.text} anchor="middle" dx={0} dy={0} size={15} fill={C.b} />}
        {marks && mid && <><Seg a={p(md, 0)} b={p(md, 4.2)} stroke={C.d} width={2} dash="5 4" /><Label at={p(md, -2.75)} text={wording.readouts.text2} anchor="middle" dx={0} dy={0} size={15} fill={C.d} /></>}
        {v.map((q, i) => <Handle key={i} k="point" name={fillSim(wording.diagram.handle, i + 1)} at={p(q, 0.55 + height[i] * 0.72)} color={C.a} r={7} step={1} valueText={String(q)} onMove={(z) => put(i, z.x)} onArrow={(dx, dy) => put(i, q + dx + dy)} />)}
      </Plot>}>
      <Controls>
        <Row k="n"><Btn onClick={() => v.length < 9 && setV([...v, Math.round((from + to) / 2)])}>{wording.controls.button}</Btn><Btn onClick={() => v.length > 3 && setV(v.slice(0, -1))}>{wording.controls.button2}</Btn><Btn onClick={() => setV(initial)}>{wording.controls.button3}</Btn></Row>
        <Check k="marks" label={wording.controls.check} on={marks} set={setMarks} />
      </Controls>
      <Readout lines={[
        fillSim(wording.readouts.line, sorted.join(',\\ ')),
        fillSim(wording.readouts.line2, eq(m)),
        mid && fillSim(wording.readouts.line3, fmt(md)),
        wide && fillSim(wording.readouts.line4, fmt(r)),
        wide && fillSim(wording.readouts.line5, eq(s)),
      ]} />
      <Tasks items={tasks} />
    </Sim>
  );
}
