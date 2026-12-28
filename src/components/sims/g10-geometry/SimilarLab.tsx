import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks, type Task } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap, type P } from '../../../lib/plot/math';
import { angle, apex, at, dist } from '../../../data/topics/g10-geometry/geo';
import wording from '../../../data/sim-copy/SimilarLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

type V = [number, number]; type How = 'times' | 'plus';
export type Show = 'sides' | 'tiles';
const q2 = (a: V): P => p(a[0], a[1]); const L = (n: number) => fmt(n, 2);
const A: V = [0, 0], B: V = [4, 0];

/** Two triangles: the second is made by multiplying every side, or by adding the same length to every side. `tiles` counts the small triangles in the large one. */
export default function SimilarLab({ show = 'sides', ...embed }: { show?: Show } & Embed) {
  return show === 'tiles' ? <Tiles embed={embed} /> : <Sides embed={embed} />;
}
function Sides({ embed }: { embed: Embed }) {
  const [T, setT] = useState<V>([1, 2.5]); const [how, setHow] = useState<How>('plus'); const [by, setBy] = useState<Record<How, number>>({ times: 1.5, plus: 2 });
  const s = [4, dist(A, T), dist(B, T)] as const, n = by[how], g = s.map((x) => (how === 'times' ? x * n : x + n)), e = apex(g[0]!, g[1]!, g[2]!);
  const x0 = 5.6, D: V = [x0, 0], E: V = [x0 + g[0]!, 0], F: V = [x0 + e[0], e[1]]; const a = [angle(B, A, T), angle(A, B, T)], b = [angle(E, D, F), angle(D, E, F)];
  const move = (z: P) => setT([clamp(snap(z.x, 0.25), 0, 4), clamp(snap(z.y, 0.25), 1, 3.25)]);
  const tasks: Task[] = [{ ask: wording.tasks.item1.ask, ok: how === 'times' && n > 1 && (T[0] !== 1 || T[1] !== 2.5), why: wording.tasks.item1.why }];
  const names = (z: [V, string][], f: string) => z.map(([w, t]) => <g key={t}><Dot at={q2(w)} fill={f} /><Label at={q2(w)} text={t} fill={f} dy={w[1] === 0 ? 20 : -10} dx={-4} /></g>);
  return (
    <Sim embed={embed} name="SimilarLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={[-0.8, 14.4]} y={[-1.1, 6.9]} aspect={0.526} axes={false} grid={false} label={wording.diagram.plot}>
        <Poly pts={[A, B, T].map(q2)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.15} /><Poly pts={[D, E, F].map(q2)} close stroke={C.c} width={3} fill={C.c} fillOpacity={0.15} />
        {names([[A, 'A'], [B, 'B']], C.a)}{names([[D, 'D'], [E, 'E'], [F, 'F']], C.c)}
        <Handle at={q2(T)} name="C" label="C" color={C.a} step={0.25} ldx={-6} ldy={-12} onMove={move} />
      </Plot>}>
      <Controls>
        <Pick k="how" label={wording.controls.pick} options={[['plus', wording.controls.pick2], ['times', wording.controls.pick3]]} value={how} onChange={setHow} />
        <Slider k="by" label={how === 'times' ? wording.controls.slider : wording.controls.slider2} value={n} min={how === 'times' ? 1 : 0} max={how === 'times' ? 2 : 4} step={how === 'times' ? 0.25 : 0.5} onChange={(v) => setBy({ ...by, [how]: v })} />
      </Controls>
      <Readout lines={[fillSim(wording.readouts.line, L(g[0]! / s[0]), L(g[1]! / s[1]), L(g[2]! / s[2])),
        fillSim(wording.readouts.line2, fmt(a[0]!, 0), fmt(b[0]!, 0), fmt(a[1]!, 0), fmt(b[1]!, 0))]} />
      <Tasks items={tasks} />
    </Sim>
  );
}
function Tiles({ embed }: { embed: Embed }) {
  const [k, setK] = useState(2); const [t, setT] = useState(1); const h = 2.2, w = 3, up: V = [t * k, h * k], low: V = [w * k, 0];
  const g = (i: number, j: number): V => { const l = at(up, A, i / k), r = at(up, low, i / k); return i ? at(l, r, j / i) : up; };
  // Through the division points: parallels to the base and to the two slanted sides.
  const cuts: [V, V][] = []; for (let i = 1; i < k; i++) cuts.push([g(i, 0), g(i, i)], [g(k, i), g(i, i)], [g(k, i), g(k - i, 0)]);
  const side = Math.hypot(t, h), around = w + side + Math.hypot(w - t, h);
  return (
    <Sim embed={embed} name="SimilarLab" title={wording.opening.title2} ask={wording.opening.ask2}
      stage={<Plot x={[-0.8, 13]} y={[-0.8, 9.6]} aspect={0.754} axes={false} grid={false} label={fillSim(wording.diagram.plot2, k, k * k)}>
        <Poly pts={[A, low, up].map(q2)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.12} />
        {cuts.map(([a, b], i) => <Seg key={i} a={q2(a)} b={q2(b)} stroke={C.a} width={1.75} />)}
        <Poly pts={[up, g(1, 0), g(1, 1)].map(q2)} close stroke={C.b} width={3} fill={C.b} fillOpacity={0.3} />
      </Plot>}>
      <Controls>
        <Slider k="k" label={wording.controls.slider3} value={k} min={1} max={4} onChange={setK} />
        <Slider k="t" label={wording.controls.slider4} value={t} min={0} max={3} step={0.25} onChange={setT} />
      </Controls>
      <Readout lines={[fillSim(wording.readouts.line3, L(around), L(k * around)), fillSim(wording.readouts.line4, k * k)]} />
      <Tasks items={[{ ask: wording.tasks.item2.ask, ok: k === 3 && t !== 1, why: wording.tasks.item2.why }]} />
    </Sim>
  );
}
