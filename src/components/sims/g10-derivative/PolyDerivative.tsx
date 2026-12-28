import { useState } from 'react';
import { C, Dot, Fill, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { POLYS, polyOf } from './polys';
import wording from '../../../data/sim-copy/PolyDerivative.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** A polynomial above, its derivative below, on the same x. Rising parts and positive parts share a colour. */
export default function PolyDerivative({ initial = 'cubic', initialX = -2, ...embed }: { initial?: string; initialX?: number } & Embed) {
  const [id, setId] = useState(initial); const q = polyOf(id); const [x, setX] = useState(initialX); const [been, setBeen] = useState<number[]>([]);
  const lo = snap(Math.ceil((q.x[0] + 0.05) * 20) / 20, 0.05), hi = snap(Math.floor((q.x[1] - 0.05) * 20) / 20, 0.05);
  const at = (v: number) => { const z = q.zeros.find((t) => Math.abs(t.x - v) < 0.04); const n = z ? z.x : clamp(snap(v, 0.05), lo, hi); setX(n); setBeen((s) => (z && !s.includes(z.x) ? [...s, z.x] : s)); };
  const choose = (v: string) => { setId(v); setX(polyOf(v).x[0] + 0.3); setBeen([]); };
  const cuts = [q.x[0], ...q.zeros.map((z) => z.x), q.x[1]]; const m = q.d(x), y = q.f(x); const zero = q.zeros.find((z) => Math.abs(z.x - x) < 1e-9); const len = (q.x[1] - q.x[0]) * 0.17;
  const parts = cuts.slice(1).map((c, i) => ({ a: cuts[i]!, b: c, up: q.d((cuts[i]! + c) / 2) > 0 }));
  const guide = (r: [number, number]) => <>{q.zeros.map((z) => <Seg key={z.x} a={p(z.x, r[0])} b={p(z.x, r[1])} stroke={C.b} width={1.25} dash="4 5" opacity={0.7} />)}<Seg a={p(x, r[0])} b={p(x, r[1])} stroke={C.fg} width={1} opacity={0.5} /></>;
  return (
    <Sim embed={embed} name="PolyDerivative" title={wording.opening.title} ask={wording.opening.ask}
      stage={<>
        <Plot x={q.x} y={q.y} aspect={0.52} yName="" label={fillSim(wording.diagram.plot, fmt(x), fmt(m))}>
          {guide(q.y)}
          {parts.map((t) => <Fn key={t.a} f={q.f} from={t.a} to={t.b} stroke={t.up ? C.c : C.d} width={3} />)}
          <Seg a={p(x - len, y - len * m)} b={p(x + len, y + len * m)} stroke={C.fg} width={2.5} />
          <Label at={p(q.x[1], q.y[1])} text="f" anchor="end" dx={-10} dy={22} size={20} />
          <Handle at={p(x, y)} name={wording.diagram.handle} k="x" color={C.a} valueText={fillSim(wording.readouts.valueText, fmt(x), fmt(m))} onMove={(t) => at(t.x)} onArrow={(dx, dy) => at(x + (dx + dy) * 0.05)} />
        </Plot>
        <Plot x={q.x} y={q.dy} aspect={0.46} yName="" label={fillSim(wording.diagram.plot2, fmt(x), fmt(m))}>
          {parts.map((t) => <Fill key={t.a} f={q.d} a={t.a} b={t.b} fill={t.up ? C.c : C.d} opacity={0.22} />)}
          {guide(q.dy)}
          <Fn f={q.d} stroke={C.b} />
          <Seg a={p(x, 0)} b={p(x, m)} stroke={C.fg} width={3} />
          <Dot at={p(x, m)} r={6} fill={C.b} />
          <Label at={p(q.x[1], q.dy[1])} text="f '" anchor="end" dx={-10} dy={22} size={20} fill={C.b} />
        </Plot></>}>
      <Pick k="f" label={wording.controls.pick} value={id} onChange={choose} options={POLYS.map((t) => [t.id, `$${t.tex}$`] as const)} />
      <Controls><Slider k="x" label={wording.controls.slider} value={x} min={lo} max={hi} step={0.05} show={fmt(x)} onChange={at} /></Controls>
      <Readout lines={[
        `$f(x)=${q.tex}$, $\\;f'(x)=${q.dtex}$`,
        fillSim(wording.readouts.line, fmt(x), fmt(y), fmt(m)),
        zero ? (zero.kind === 'לא קיצון' ? wording.readouts.line2 : fillSim(wording.readouts.line3, zero.kind)) : m > 0 ? wording.readouts.line4 : wording.readouts.line5,
      ]} />
      <Tasks key={id} items={[
        { ask: wording.tasks.item1.ask, ok: q.zeros.every((z) => been.includes(z.x)), why: id === 'step' ? wording.tasks.item1.why : wording.tasks.item1.why2 },
        { ask: wording.tasks.item2.ask, ok: y < -0.02 && m > 0.02, why: wording.tasks.item2.why },
      ]} />
    </Sim>
  );
}
