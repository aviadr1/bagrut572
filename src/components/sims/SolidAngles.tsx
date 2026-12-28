import { useState } from 'react';
import { Arc, C, Label, Plot, Poly, Seg } from '../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { arc3, corner3, degOf, Scene, Solid, Tag, useView } from '../../lib/plot/Scene';
import { eq, fmt, near, p, v3, type V3 } from '../../lib/plot/math';
import wording from '../../data/sim-copy/SolidAngles.json' with { type: 'json' };

type SolidId = 'pyramid' | 'box' | 'prism';
interface Ang { id: string; chip: string; /** angle vertex, right angle, far end */ tri: [V3, V3, V3]; names: [string, string, string]; why: string; plane?: V3[]; line?: [V3, V3] }
interface Body { verts: V3[]; faces: number[][]; names: string[]; angles: Ang[]; extra: [V3, V3][]; half: number; centre: V3 }
/** Coordinates of each solid and the right triangle that carries each angle. */
export function body(id: SolidId, a: number, b: number, h: number): Body {
  const half = Math.hypot(a, b, h) * 0.62;
  if (id === 'pyramid') {
    const A: V3 = [-a / 2, -b / 2, 0]; const Bv: V3 = [a / 2, -b / 2, 0]; const Cv: V3 = [a / 2, b / 2, 0]; const D: V3 = [-a / 2, b / 2, 0]; const S: V3 = [0, 0, h]; const O: V3 = [0, 0, 0]; const M: V3 = [a / 2, 0, 0];
    return { verts: [A, Bv, Cv, D, S], faces: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], names: ['A', 'B', 'C', 'D', 'S'], half, centre: [0, 0, h * 0.42], extra: [[A, Cv], [Bv, D], [S, O]], angles: [
      { id: 'edge', chip: wording.goals.angles1.chip, tri: [A, O, S], names: ['A', 'O', 'S'], line: [A, S], why: wording.goals.angles1.why },
      { id: 'face', chip: wording.goals.angles2.chip, tri: [M, O, S], names: ['M', 'O', 'S'], plane: [Bv, Cv, S], why: wording.goals.angles2.why },
    ] };
  }
  if (id === 'box') {
    const v: V3[] = [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, h], [a, 0, h], [a, b, h], [0, b, h]];
    return { verts: v, faces: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], names: ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"], half, centre: [a / 2, b / 2, h / 2], extra: [], angles: [
      { id: 'diag', chip: wording.goals.angles3.chip, tri: [v[0], v[2], v[6]], names: ['A', 'C', "C'"], line: [v[0], v[6]], why: wording.goals.angles3.why },
      { id: 'plane', chip: wording.goals.angles4.chip, tri: [v[1], v[2], v[6]], names: ['B', 'C', "C'"], plane: [v[0], v[1], v[6], v[7]], why: wording.goals.angles4.why },
      { id: 'side', chip: wording.goals.angles5.chip, tri: [v[6], v[1], v[0]], names: ["C'", 'B', 'A'], line: [v[0], v[6]], plane: [v[1], v[2], v[6], v[5]], why: wording.goals.angles5.why },
    ] };
  }
  const Cv: V3 = [0, 0, 0]; const A: V3 = [a, 0, 0]; const Bv: V3 = [0, b, 0]; const up = (q: V3): V3 => [q[0], q[1], h]; const k = (a * a) / (a * a + b * b); const D: V3 = v3.lerp(A, Bv, k);
  return { verts: [A, Bv, Cv, up(A), up(Bv), up(Cv)], faces: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]], names: ['A', 'B', 'C', "A'", "B'", "C'"], half, centre: [a / 2.4, b / 2.4, h / 2], extra: [], angles: [
    { id: 'diag', chip: wording.goals.angles6.chip, tri: [A, Bv, up(Bv)], names: ['A', 'B', "B'"], line: [A, up(Bv)], why: wording.goals.angles6.why },
    { id: 'plane', chip: wording.goals.angles7.chip, tri: [D, Cv, up(Cv)], names: ['D', 'C', "C'"], plane: [A, Bv, up(Cv)], why: wording.goals.angles7.why },
    { id: 'side', chip: wording.goals.angles8.chip, tri: [up(Bv), Cv, A], names: ["B'", 'C', 'A'], line: [A, up(Bv)], plane: [Bv, Cv, up(Cv), up(Bv)], why: wording.goals.angles8.why },
  ] };
}
export const angleOf = (t: [V3, V3, V3]) => degOf(v3.sub(t[1], t[0]), v3.sub(t[2], t[0]));

export default function SolidAngles({ initial = 'pyramid', initialAngle, initialA = 6, initialB = 8, initialH = 7, showTriangle = true, ...embed }: { initial?: SolidId; initialAngle?: string; initialA?: number; initialB?: number; initialH?: number; showTriangle?: boolean } & Embed) {
  const [id, setId] = useState<SolidId>(initial); const [aid, setAid] = useState(initialAngle ?? ''); const [a, setA] = useState(initialA); const [b, setB] = useState(initialB); const [h, setH] = useState(initialH); const [show, setShow] = useState(showTriangle); const [view, setView] = useView(-24, 20);
  const B = body(id, a, b, h); const g = B.angles.find((x) => x.id === aid) ?? B.angles[0]; const [V, R, X] = g.tri; const base = v3.sub(R, V); const hyp = v3.sub(X, V); const leg = v3.sub(X, R);
  const deg = angleOf(g.tri); const L1 = v3.len(base); const L2 = v3.len(leg); const m = Math.max(L1, L2); const r = Math.min(L1, L2) * 0.28; const all = Object.fromEntries(B.angles.map((x) => [x.id, angleOf(x.tri)]));
  const tn = g.names;
  return (
    <Sim embed={embed} name="SolidAngles" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Scene half={B.half} centre={B.centre} view={view} setView={setView} label={wording.diagram.scene}>{(pr) => { const mid = pr(B.centre); return <>
          {g.plane && <Poly pts={g.plane.map(pr)} close stroke={C.b} width={1.5} fill={C.b} fillOpacity={0.16} />}
          <Solid verts={B.verts} faces={B.faces} view={view} pr={pr} names={B.names} />
          {B.extra.map(([s, e], i) => <Seg key={i} a={pr(s)} b={pr(e)} stroke={C.muted} width={1.25} dash="4 4" />)}
          {g.line && <Seg a={pr(g.line[0])} b={pr(g.line[1])} stroke={C.b} width={3.5} />}
          {show && <><Poly pts={[pr(V), pr(R), pr(X)]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.24} /><Poly pts={corner3(R, v3.mul(base, -1), leg, r * 0.6).map(pr)} stroke={C.fg} width={1.75} /><Poly pts={arc3(V, base, hyp, r).map(pr)} stroke={C.d} width={3.5} /></>}
          {show && g.names.map((n, i) => (B.names.includes(n) ? null : <Tag key={n} at={pr(g.tri[i])} from={mid} text={n} fill={C.a} />))}
        </>; }}</Scene>
      }>
      <Pick k="solid" label={wording.controls.pick} value={id} onChange={(x) => { setId(x); setAid(body(x, a, b, h).angles[0].id); }} options={[['pyramid', wording.controls.pick2], ['box', wording.controls.pick3], ['prism', wording.controls.pick4]]} />
      <Pick k="angle" label={wording.controls.pick5} value={g.id} onChange={setAid} options={B.angles.map((x) => [x.id, x.chip] as const)} />
      {show && <div className="sim-dial"><Plot x={[-m * 0.22, m * 1.22]} y={[-m * 0.2, m * 1.12]} aspect={1.32 / 1.44} axes={false} grid={false} label={wording.diagram.plot}>
        <Poly pts={[p(0, 0), p(L1, 0), p(L1, L2)]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.14} /><Poly pts={[p(L1 - m * 0.06, 0), p(L1 - m * 0.06, m * 0.06), p(L1, m * 0.06)]} stroke={C.fg} width={1.5} /><Arc at={p(0, 0)} rpx={26} a={0} b={deg} stroke={C.d} width={3} />
        <Label at={p(0, 0)} text={g.names[0]} dx={-6} dy={18} anchor="middle" /><Label at={p(L1, 0)} text={g.names[1]} dx={8} dy={18} anchor="middle" /><Label at={p(L1, L2)} text={g.names[2]} dx={10} dy={-4} anchor="middle" />
        <Label at={p(L1 / 2, 0)} text={fmt(L1)} dx={0} dy={18} anchor="middle" size={14} fill={C.a} /><Label at={p(L1, L2 / 2)} text={fmt(L2)} dx={6} dy={5} size={14} fill={C.a} />
      </Plot></div>}
      <Readout lines={[
        id === 'prism' && wording.readouts.line, g.why,
        show && `$\\tan\\alpha=\\dfrac{${tn[1]}${tn[2]}}{${tn[1]}${tn[0]}}${near(L1, Number(fmt(L1))) && near(L2, Number(fmt(L2))) ? '=' : '\\approx'}\\dfrac{${fmt(L2)}}{${fmt(L1)}}$, $\\;\\alpha ${eq(deg, 1)}^\\circ$`,
      ]} />
      <Controls>
        <Slider k="a" label={id === 'prism' ? '$CA=a$' : '$AB=a$'} value={a} min={2} max={12} onChange={setA} /><Slider k="b" label={id === 'prism' ? '$CB=b$' : '$BC=b$'} value={b} min={2} max={12} onChange={setB} /><Slider k="h" label={wording.controls.slider} value={h} min={1} max={14} onChange={setH} />
        <Check k="triangle" label={wording.controls.check} on={show} set={setShow} />
      </Controls>
      <Tasks key={id} items={id === 'pyramid' ? [
        { ask: wording.tasks.item1.ask, ok: a === 6 && b === 8 && near(all.edge, 45), why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: a === 12 && b === 2, why: wording.tasks.item2.why },
      ] : id === 'box' ? [
        { ask: wording.tasks.item3.ask, ok: a === b && b === h && g.id === 'diag', why: wording.tasks.item3.why },
        { ask: wording.tasks.item4.ask, ok: near(all.plane, 45) && a !== 6, why: wording.tasks.item4.why },
      ] : [
        { ask: wording.tasks.item5.ask, ok: a === 6 && b === 8 && near(all.diag, 45), why: wording.tasks.item5.why },
        { ask: wording.tasks.item6.ask, ok: a === 6 && b === 8 && h === 5 && g.id === 'plane', why: wording.tasks.item6.why },
      ]} />
    </Sim>
  );
}
