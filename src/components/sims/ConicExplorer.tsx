import { useState } from 'react';
import { C, Contour, Dot, Handle, Label, Plot, Ring, Seg } from '../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Slider, Tasks, type Task } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { add, clamp, contour, dist, eq, fmt, near, p, perp, rad, scale, snap, sq, sub, type P } from '../../lib/plot/math';
import { lineTex } from '../../lib/plot/loci';
import wording from '../../data/sim-copy/ConicExplorer.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

type Kind = 'circle' | 'parabola' | 'ellipse' | 'hyperbola';
const R = 8; const BOX = { x0: -R, x1: R, y0: -R, y1: R };
/** Point of the conic for a parameter t, and the parameter closest to a dragged point. */
export function conicPoint(kind: Kind, t: number, a: number, b: number, c: P = p(0, 0)): P {
  if (kind === 'circle') return add(c, p(a * Math.cos(rad(t)), a * Math.sin(rad(t))));
  if (kind === 'ellipse') return p(a * Math.cos(rad(t)), b * Math.sin(rad(t)));
  if (kind === 'parabola') return p((t * t) / (2 * a), t); // y^2 = 2px, a plays p, t = y
  const s = t >= 500 ? -1 : 1; const y = t >= 500 ? t - 1000 : t; return p(s * a * Math.sqrt(1 + (y * y) / (b * b)), y);
}
function paramOf(kind: Kind, z: P, a: number, b: number, c: P): number {
  if (kind === 'circle') return snap((Math.atan2(z.y - c.y, z.x - c.x) * 180) / Math.PI, 1);
  if (kind === 'ellipse') return snap((Math.atan2(z.y / b, z.x / a) * 180) / Math.PI, 1);
  const y = clamp(snap(z.y, 0.25), -7.5, 7.5); return kind === 'hyperbola' && z.x < 0 ? 1000 + y : y;
}
export default function ConicExplorer({ initial = 'ellipse' as Kind, initialA, initialB, initialP = 2, initialR = 4, initialCentre = p(1, -1), showTangent = true, ...embed }: { initial?: Kind; initialA?: number; initialB?: number; initialP?: number; initialR?: number; initialCentre?: P; showTangent?: boolean } & Embed) {
  const [kind, setKind] = useState<Kind>(initial); const [a, setA] = useState(initialA ?? (initial === 'hyperbola' ? 3 : 5)); const [b, setB] = useState(initialB ?? 3); const [pp, setPp] = useState(initialP); const [r, setR] = useState(initialR); const [cen, setCen] = useState(initialCentre); const [t, setT] = useState(initial === 'parabola' ? 4 : initial === 'hyperbola' ? 3 : 50); const [tan, setTan] = useState(showTangent);
  const A = kind === 'parabola' ? pp : kind === 'circle' ? r : a; const M = conicPoint(kind, t, A, b, cen);
  const pick = (k: Kind) => { setKind(k); setT(k === 'parabola' ? 4 : k === 'hyperbola' ? 3 : 50); if (k === 'hyperbola') { setA(3); setB(3); } if (k === 'ellipse') { setA(5); setB(3); } };
  const c2 = kind === 'hyperbola' ? a * a + b * b : Math.abs(a * a - b * b); const c = Math.sqrt(c2); const vert = kind === 'ellipse' && b > a; const F1 = vert ? p(0, c) : p(kind === 'parabola' ? pp / 2 : -c, 0); const F2 = vert ? p(0, -c) : p(c, 0);
  const d1 = dist(M, F1); const d2 = kind === 'parabola' ? M.x + pp / 2 : dist(M, F2); const big = vert ? b : a;
  const f = kind === 'parabola' ? (x: number, y: number) => y * y - 2 * pp * x : kind === 'hyperbola' ? (x: number, y: number) => (x * x) / (a * a) - (y * y) / (b * b) - 1 : null;
  const dir = kind === 'circle' ? perp(sub(M, cen)) : p(M.y, pp); // parabola: slope p/y0
  const tangent = tan && (kind === 'circle' || kind === 'parabola'); const tl = Math.hypot(dir.x, dir.y) || 1;
  const near2 = (u: number, v: number) => near(u, v, 1e-6);
  const tasks: Record<Kind, Task[]> = {
    circle: [{ ask: wording.tasks.circle1.ask, ok: near2(cen.x, r) && near2(cen.y, r), why: wording.tasks.circle1.why }],
    parabola: [{ ask: wording.tasks.parabola1.ask, ok: pp === 4, why: wording.tasks.parabola1.why }, { ask: wording.tasks.parabola2.ask, ok: near2(M.y, pp) && tan, why: wording.tasks.parabola2.why }],
    ellipse: [{ ask: wording.tasks.ellipse1.ask, ok: a === 5 && b === 4, why: wording.tasks.ellipse1.why }, { ask: wording.tasks.ellipse2.ask, ok: a === b, why: wording.tasks.ellipse2.why }, { ask: wording.tasks.ellipse3.ask, ok: b > a, why: wording.tasks.ellipse3.why }],
    hyperbola: [{ ask: wording.tasks.hyperbola1.ask, ok: near2(b / a, 4 / 3), why: wording.tasks.hyperbola1.why }, { ask: wording.tasks.hyperbola2.ask, ok: M.x < 0, why: wording.tasks.hyperbola2.why }],
  };
  return (
    <Sim embed={embed} name="ConicExplorer" title={wording.opening.title} ask={{ circle: wording.opening.ask_circle, parabola: wording.opening.ask_parabola, ellipse: wording.opening.ask_ellipse, hyperbola: wording.opening.ask_hyperbola }[kind]}
      stage={<>
        <Plot x={[-R, R]} label={wording.diagram.plot}>
          {kind === 'circle' && <Ring at={cen} r={r} stroke={C.a} width={3} />}
          {kind === 'ellipse' && <Ellipse a={a} b={b} />}
          {kind === 'hyperbola' && <><Seg a={p(-R, (-R * b) / a)} b={p(R, (R * b) / a)} stroke={C.muted} dash="6 5" width={1.5} /><Seg a={p(-R, (R * b) / a)} b={p(R, (-R * b) / a)} stroke={C.muted} dash="6 5" width={1.5} /></>}
          {f && <Contour segs={contour(f, BOX, 120, 120)} stroke={C.a} />}
          {kind === 'parabola' && <><Seg a={p(-pp / 2, -R)} b={p(-pp / 2, R)} stroke={C.c} width={2.5} dash="7 5" /><Seg a={M} b={p(-pp / 2, M.y)} stroke={C.c} width={3} /></>}
          {tangent && tl > 1e-9 && <Seg a={add(M, scale(dir, -20 / tl))} b={add(M, scale(dir, 20 / tl))} stroke={C.d} width={2} />}
          {kind === 'circle' ? <Seg a={cen} b={M} stroke={C.b} width={3} /> : <Seg a={M} b={F1} stroke={C.b} width={3} />}{(kind === 'ellipse' || kind === 'hyperbola') && <Seg a={M} b={F2} stroke={C.c} width={3} />}
          {kind !== 'circle' && <><Dot at={F1} r={6} fill={C.b} /><Label at={F1} text={kind === 'parabola' ? 'F' : 'F_1'} fill={C.b} dy={vert ? -8 : 22} dx={vert ? 10 : kind === 'parabola' ? 4 : -14} /></>}{(kind === 'ellipse' || kind === 'hyperbola') && <><Dot at={F2} r={6} fill={C.c} /><Label at={F2} text="F_2" fill={C.c} dy={22} dx={vert ? -14 : 4} /></>}
          {kind === 'circle' && <Handle at={cen} name={wording.diagram.handle} k="O" label="O" square r={7} color={C.b} onMove={(q) => setCen(p(clamp(snap(q.x, 1), -4, 4), clamp(snap(q.y, 1), -4, 4)))} step={1} />}
          <Handle at={M} name="M" label="M" color={C.d} onMove={(q) => setT(paramOf(kind, q, A, b, cen))} onArrow={(dx, dy) => { const s = kind === 'circle' || kind === 'ellipse' ? 3 : 0.25; const n = t + (dx + dy) * s; setT(kind === 'circle' || kind === 'ellipse' ? n : t >= 500 ? clamp(n, 992.5, 1007.5) : clamp(n, -7.5, 7.5)); }} />
        </Plot>
        {kind !== 'circle' && <Bars rows={kind === 'parabola' ? [[d1, C.b], [d2, C.c]] : [[d1, C.b], [d2, C.c]]} joined={kind === 'ellipse'} />}
      </>}>
      <Pick k="kind" value={kind} onChange={pick} options={[['circle', wording.controls.pick], ['parabola', wording.controls.pick2], ['ellipse', wording.controls.pick3], ['hyperbola', wording.controls.pick4]]} />
      <Readout lines={kind === 'circle' ? [
        `$${sq('x', cen.x)}+${sq('y', cen.y)}=${fmt(r * r)}$`, fillSim(wording.readouts.line, fmt(r)), tan && fillSim(wording.readouts.line2, lineTex(-dir.y, dir.x, dir.y * M.x - dir.x * M.y)),
      ] : kind === 'parabola' ? [
        fillSim(wording.readouts.line3, fmt(2 * pp), fmt(pp / 2), fmt(-pp / 2)), fillSim(wording.readouts.line4, fmt(M.x), fmt(M.y), eq(d1), eq(d2)), wording.readouts.line5,
        tan && fillSim(wording.readouts.line6, near(M.y, 0) ? '$x=0$' : `$${lineTex(pp, -M.y, pp * M.x)}$`),
      ] : kind === 'ellipse' ? [
        `$\\dfrac{x^2}{${fmt(a * a)}}+\\dfrac{y^2}{${fmt(b * b)}}=1$`, fillSim(wording.readouts.line7, vert ? 'b^2-a^2' : 'a^2-b^2', fmt(c2), c2 === 0 ? '(0,0)' : vert ? `(0,\\pm${fmt(c)})` : `(\\pm${fmt(c)},0)`), `$MF_1+MF_2\\approx${fmt(d1)}+${fmt(d2)}$`, fillSim(wording.readouts.line8, vert ? '2b' : '2a', fmt(2 * big)),
      ] : [
        `$\\dfrac{x^2}{${fmt(a * a)}}-\\dfrac{y^2}{${fmt(b * b)}}=1$`, fillSim(wording.readouts.line9, fmt(c2), fmt(c)), `$|MF_1-MF_2|\\approx|${fmt(d1)}-${fmt(d2)}|$`, fillSim(wording.readouts.line10, fmt(2 * a)), fillSim(wording.readouts.line11, fmt(b), fmt(a)),
      ]} />
      <Controls>
        {kind === 'circle' && <Slider k="r" label="$r$" value={r} min={1} max={7} onChange={setR} />}{kind === 'parabola' && <Slider k="p" label="$p$" value={pp} min={0.5} max={6} step={0.5} onChange={setPp} />}
        {(kind === 'ellipse' || kind === 'hyperbola') && <><Slider k="a" label="$a$" value={a} min={1} max={7} onChange={setA} /><Slider k="b" label="$b$" value={b} min={1} max={7} onChange={setB} /></>}
        {(kind === 'circle' || kind === 'parabola') && <Check k="tangent" label={wording.controls.check} on={tan} set={setTan} />}
      </Controls>
      <Tasks key={kind} items={tasks[kind]} />
    </Sim>
  );
}
function Ellipse({ a, b }: { a: number; b: number }) { const pts = Array.from({ length: 121 }, (_, i) => conicPoint('ellipse', i * 3, a, b)); return <Contour segs={pts.slice(1).map((q, i) => [pts[i], q])} stroke={C.a} />; }
/** The two distances as lengths, laid end to end (sum) or one above the other (difference, equality). */
function Bars({ rows, joined }: { rows: [number, string][]; joined: boolean }) {
  const max = 16; const w = (v: number) => clamp(v, 0, max);
  return <Plot x={[-0.6, max]} y={[0, 2]} aspect={0.13} axes={false} grid={false} label={wording.diagram.plot2}>
    {rows.map(([v, col], i) => { const s = joined && i ? w(rows[0][0]) : 0; const y = joined ? 1 : 1.5 - i; return <Seg key={i} a={p(s + 0.15, y)} b={p(s + w(v) - 0.15, y)} stroke={col} width={joined ? 16 : 12} />; })}
  </Plot>;
}
