import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Quiz, Readout, Sim, Slider } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, snap } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/MirrorLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

type Id = 'a' | 'b' | 'c' | 'd'; type Kind = 'זוגית' | 'אי־זוגית' | 'לא זו ולא זו';
const labels: Record<Kind, string> = {
  'זוגית': wording.answers.even,
  'אי־זוגית': wording.answers.odd,
  'לא זו ולא זו': wording.answers.neither,
};
export const MIRROR: Record<Id, { f: (x: number) => number; tex: string; kind: Kind; why: string }> = {
  a: { f: (x) => x * x - 3, tex: 'x^2-3', kind: 'זוגית', why: wording.goals.a1.why },
  b: { f: (x) => (x ** 3 - 4 * x) / 2, tex: '\\frac12x^3-2x', kind: 'אי־זוגית', why: wording.goals.b1.why },
  c: { f: (x) => x * x + x, tex: 'x^2+x', kind: 'לא זו ולא זו', why: wording.goals.c1.why },
  d: { f: (x) => x ** 4 / 4 - x * x, tex: '\\frac14x^4-x^2', kind: 'זוגית', why: wording.goals.d1.why },
};
/** f(x) and f(-x) side by side: equal, opposite, or neither. */
export default function MirrorLab({ initial = 'a', initialX = 0.5, ...embed }: { initial?: Id; initialX?: number } & Embed) {
  const [id, setId] = useState<Id>(initial); const [x, setX] = useState(initialX); const F = MIRROR[id]; const a = F.f(x); const b = F.f(-x); const go = (v: number) => setX(clamp(snap(v, 0.5), 0, 3));
  return (
    <Sim embed={embed} name="MirrorLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-4, 4]} y={[-4.5, 4.5]} aspect={1} label={fillSim(wording.diagram.plot, fmt(x), fmt(-x), fmt(a), fmt(b))}>
          <Fn f={F.f} stroke={C.a} width={3} /><Seg a={p(x, 0)} b={p(x, a)} stroke={C.b} width={3} /><Seg a={p(-x, 0)} b={p(-x, b)} stroke={C.c} width={3} /><Seg a={p(-x, b)} b={p(x, a)} stroke={C.muted} width={1.5} dash="4 4" /><Dot at={p(-x, b)} r={6} fill={C.c} />
          <Handle at={p(x, a)} name={wording.diagram.handle} k="x" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.5)} /><Label at={p(-4, 4.5)} text="f" dx={12} dy={24} fill={C.a} />
        </Plot>
      }>
      <Pick k="f" label={wording.controls.pick} value={id} onChange={setId} options={(Object.keys(MIRROR) as Id[]).map((k) => [k, `$${MIRROR[k].tex}$`] as const)} />
      <Readout lines={[`$f(${fmt(x)})=${fmt(a, 3)}$`, `$f(${x === 0 ? '0' : `-${fmt(x)}`})=${fmt(b, 3)}$`, x === 0 ? wording.readouts.line : near(a, b) && near(a, 0) ? wording.readouts.line2 : near(a, b) ? wording.readouts.line3 : near(a, -b) ? wording.readouts.line4 : wording.readouts.line5]} />
      <Controls><Slider k="x" label={wording.controls.slider} value={x} min={0} max={3} step={0.5} onChange={go} show={fmt(x)} /></Controls>
      <Quiz key={id} ask={fillSim(wording.quiz.ask, F.tex)} options={[wording.answers.even, wording.answers.odd, wording.answers.neither]} answer={labels[F.kind]} why={F.why} hint={wording.quiz.hint} />
    </Sim>
  );
}
