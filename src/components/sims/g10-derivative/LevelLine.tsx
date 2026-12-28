import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { meets, polyOf } from './polys';
import wording from '../../../data/sim-copy/LevelLine.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

const WORD = [wording.readouts.WORD, wording.readouts.WORD2, wording.readouts.WORD3, wording.readouts.WORD4, wording.readouts.WORD5];
/** A horizontal line y=k moves over a polynomial; its meeting points are the solutions of f(x)=k. */
export default function LevelLine({ initial = 'cubic', initialK = -3, ...embed }: { initial?: string; initialK?: number } & Embed) {
  const [id, setId] = useState(initial); const [k, setK] = useState(initialK); const q = polyOf(id); const xs = meets(q, k); const n = xs.length;
  const quartic = id === 'quartic'; const lo = quartic ? -1.5 : -4, hi = quartic ? 2.5 : 4, st = quartic ? 0.25 : 0.5; const set = (v: number) => setK(clamp(snap(v, st), lo, hi));
  const special = q.zeros.some((z) => Math.abs(q.f(z.x) - k) < 1e-9);
  return (
    <Sim embed={embed} name="LevelLine" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={q.x} y={q.y} aspect={0.9} label={fillSim(wording.diagram.plot, fmt(k), WORD[n])}>
        <Fn f={q.f} stroke={C.a} />
        {q.zeros.map((z) => <Dot key={z.x} at={p(z.x, q.f(z.x))} r={4} fill={C.a} hollow />)}
        <Seg a={p(q.x[0], k)} b={p(q.x[1], k)} stroke={C.b} width={2.5} />
        {xs.map((v) => <g key={v}><Seg a={p(v, k)} b={p(v, 0)} stroke={C.muted} width={1.25} dash="4 4" /><Dot at={p(v, k)} r={6} fill={C.c} /></g>)}
        <Label at={p(q.x[0], k)} text="y=k" dx={8} dy={-10} fill={C.b} />
        <Handle at={p(q.x[1] - (q.x[1] - q.x[0]) * 0.06, k)} name="k" color={C.b} valueText={fillSim(wording.readouts.valueText, fmt(k), WORD[n])} onMove={(t) => set(t.y)} onArrow={(dx, dy) => set(k + (dx + dy) * st)} />
      </Plot>}>
      <Pick k="f" label={wording.controls.pick} value={id} onChange={(v) => { setId(v); setK(v === 'quartic' ? -1.5 : -3); }} options={[['cubic', '$x^3-3x$'], ['quartic', '$x^4-2x^2$']]} />
      <Controls><Slider k="k" label={wording.controls.slider} value={k} min={lo} max={hi} step={st} show={fmt(k)} onChange={set} /></Controls>
      <Readout lines={[fillSim(wording.readouts.line, q.tex, fmt(k), WORD[n]), special && wording.readouts.line2]} />
      <Tasks key={id} items={quartic ? [
        { ask: wording.tasks.item1.ask, ok: n === 3, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: k < 0 && n === 2, why: wording.tasks.item2.why },
      ] : [
        { ask: wording.tasks.item3.ask, ok: n === 2, why: wording.tasks.item3.why },
        { ask: wording.tasks.item4.ask, ok: n === 3, why: wording.tasks.item4.why },
      ]} />
    </Sim>
  );
}
