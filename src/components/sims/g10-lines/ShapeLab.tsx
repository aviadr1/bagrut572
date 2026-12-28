import { useState } from 'react';
import { C, Dot, Handle, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Tasks } from '../../../lib/plot/ui';
import { Cells } from './grid';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, lerp, p, type P } from '../../../lib/plot/math';
import { cross, dotOf, len2, same, slopeTex, sqrtTex } from './line-math';
import wording from '../../../data/sim-copy/ShapeLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

export type Facts = 'slopes' | 'lengths' | 'diagonals';
const OPTIONS = [['slopes', wording.controls.options], ['lengths', wording.controls.options2], ['diagonals', wording.controls.options3]] as const;
/** A quadrilateral ABCD on the grid and three ways to examine it. */
export default function ShapeLab({ initial = [p(-4, -2), p(1, -3), p(4, 1), p(-2, 3)], initialFacts = 'slopes', ...embed }: { initial?: [P, P, P, P]; initialFacts?: Facts } & Embed) {
  const [v, setV] = useState<P[]>(initial); const [facts, setFacts] = useState<Facts>(initialFacts);
  const [A, B, Cc, D] = v as [P, P, P, P]; const names = ['A', 'B', 'C', 'D'];
  const put = (i: number) => (q: P) => { const n = p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5)); if (!v.some((o, j) => j !== i && same(o, n))) setV(v.map((o, j) => (j === i ? n : o))); };
  const side = (a: P, b: P) => slopeTex(a, b) ?? '\\text{אין}'; const len = (a: P, b: P) => sqrtTex(len2(a, b)); const mid = (a: P, b: P) => `\\left(${(a.x + b.x) / 2},${(a.y + b.y) / 2}\\right)`;
  // Every corner turns the same way: a real convex quadrilateral, not one that crosses itself or folds.
  const turns = v.map((a, i) => cross(a, v[(i + 1) % 4]!, v[(i + 1) % 4]!, v[(i + 2) % 4]!)); const real = turns.every((t) => t > 0) || turns.every((t) => t < 0);
  const p1 = real && cross(A, B, D, Cc) === 0, p2 = real && cross(B, Cc, A, D) === 0; const para = p1 && p2; const right = dotOf(A, B, B, Cc) === 0; const equal = len2(A, B) === len2(B, Cc); const tilted = A.x !== B.x && A.y !== B.y;
  return (
    <Sim embed={embed} name="ShapeLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={[-6.8, 6.8]} y={[-5.8, 5.8]} aspect={0.853} grid={false} label={wording.diagram.plot}>
        <Cells x={[-6.8, 6.8]} y={[-5.8, 5.8]} />
        <Poly pts={v} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.12} />
        {facts === 'diagonals' && <><Seg a={A} b={Cc} stroke={C.c} width={2.25} dash="6 5" /><Seg a={B} b={D} stroke={C.d} width={2.25} dash="6 5" /><Dot at={lerp(A, Cc, 0.5)} r={6} fill={C.c} /><Dot at={lerp(B, D, 0.5)} r={6} fill={C.d} /></>}
        {v.map((q, i) => { const c = p((A.x + B.x + Cc.x + D.x) / 4, (A.y + B.y + Cc.y + D.y) / 4); return <Handle key={i} at={q} name={names[i]!} label={names[i]} color={C.b} step={1} ldx={q.x >= c.x ? 13 : -25} ldy={q.y >= c.y ? -12 : 24} onMove={put(i)} />; })}
      </Plot>}>
      <Controls><Pick k="facts" label={wording.controls.pick} options={OPTIONS} value={facts} onChange={setFacts} /></Controls>
      <Readout lines={facts === 'slopes' ? [fillSim(wording.readouts.line, side(A, B), side(Cc, D)), fillSim(wording.readouts.line2, side(B, Cc), side(A, D))]
        : facts === 'lengths' ? [`$AB=${len(A, B)}$, $\\;CD=${len(Cc, D)}$`, `$BC=${len(B, Cc)}$, $\\;AD=${len(A, D)}$`]
          : [fillSim(wording.readouts.line3, mid(A, Cc), mid(B, D)), `$AC=${len(A, Cc)}$, $\\;BD=${len(B, D)}$`]} />
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: para && tilted && B.x !== Cc.x && B.y !== Cc.y, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: para && right && tilted, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: para && equal && !right, why: wording.tasks.item3.why },
        { ask: wording.tasks.item4.ask, ok: p1 !== p2, why: wording.tasks.item4.why },
      ]} />
    </Sim>
  );
}
