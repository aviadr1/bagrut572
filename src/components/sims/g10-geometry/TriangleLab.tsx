import { useState } from 'react';
import { Arc, C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap, type P } from '../../../lib/plot/math';
import { angle, area, bis, circum, cross, dir, dist, foot, inner, mid } from '../../../data/topics/g10-geometry/geo';
import wording from '../../../data/sim-copy/TriangleLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

type V = [number, number];
export type Show = 'angles' | 'right' | 'midsegment' | 'area' | 'medians' | 'heights' | 'perp' | 'bisectors' | 'bisector';
const SHOWS: [Show, string][] = [['angles', wording.controls.shows], ['midsegment', wording.controls.shows2], ['medians', wording.controls.shows3], ['heights', wording.controls.shows4], ['perp', wording.controls.shows5], ['bisectors', wording.controls.shows6], ['bisector', wording.controls.shows7]];
const START: Record<Show, [V, V, V]> = {
  angles: [[-1, 3.5], [-4, -2.5], [4, -2.5]], right: [[-2.5, 2.5], [-4, -2.5], [4, -2.5]], midsegment: [[-1, 3.5], [-4, -2.5], [4, -2.5]], area: [[-1, 3.5], [-4, -2.5], [4, -2.5]], medians: [[-1, 3.5], [-4, -2.5], [4, -2.5]],
  heights: [[-1, 3.5], [-4, -2.5], [4, -2.5]], perp: [[-1, 3.5], [-4, -2.5], [4, -2.5]], bisectors: [[-1, 3.5], [-4, -2.5], [4, -2.5]], bisector: [[-2.5, 3], [-4, -2.5], [4, -2.5]],
};
const ASK: Record<Show, string> = {
  angles: wording.opening.ask_angles, right: wording.opening.ask_right, midsegment: wording.opening.ask_midsegment,
  area: wording.opening.ask_area, medians: wording.opening.ask_medians, heights: wording.opening.ask_heights,
  perp: wording.opening.ask_perp, bisectors: wording.opening.ask_bisectors, bisector: wording.opening.ask_bisector,
};
const q2 = (a: V): P => p(a[0], a[1]); const L = (n: number) => fmt(n, 2);
const ext = (a: V, b: V): [P, P] => { const d = dist(a, b) || 1, k = 30 / d; return [p(a[0] - (b[0] - a[0]) * k, a[1] - (b[1] - a[1]) * k), p(b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k)]; };

/** A triangle whose corners can be dragged, with one family of special lines at a time. */
export default function TriangleLab({ show = 'medians', initial, ...embed }: { show?: Show; initial?: [V, V, V] } & Embed) {
  const free = embed.controls === undefined && show === 'medians';
  const [mode, setMode] = useState<Show>(show); const [t, setT] = useState<[V, V, V]>(initial ?? START[show]);
  const [A, B, D] = t; const set = (i: number, q: P) => { const n: V = [clamp(snap(q.x, 0.25), -4.75, 4.75), clamp(snap(q.y, 0.25), -4, 4)]; const next = t.map((o, k) => (k === i ? n : o)) as [V, V, V]; if (area(...next) > 1.5) setT(next); };
  const a = dist(B, D), b = dist(A, D), c = dist(A, B); const al = angle(B, A, D), be = angle(A, B, D), ga = 180 - al - be;
  const S = area(A, B, D); const mBC = mid(B, D), mAC = mid(A, D), mAB = mid(A, B);
  const X: V = mode === 'medians' ? [(A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3] : mode === 'heights' ? cross(A, foot(A, B, D), B, foot(B, A, D)) : mode === 'perp' ? circum(A, B, D) : inner(A, B, D);
  // At a right angle two heights meet in the corner, where the feet coincide.
  const right = [al, be, ga].findIndex((x) => Math.abs(x - 90) < 0.05); const H: V = mode === 'heights' && right >= 0 ? t[right]! : X;
  const T: V = bis(A, B, D); const kind = right >= 0 ? 'ישר זווית' : Math.max(al, be, ga) > 90 ? 'קהה זווית' : 'חד זווית';
  const arc = (at: V, f: V, g: V, color: string) => { let x = dir(at, f), y = dir(at, g); if (((y - x) % 360 + 360) % 360 > 180) [x, y] = [y, x]; while (y < x) y += 360; while (y > x + 360) y -= 360; return <Arc at={q2(at)} rpx={22} a={x} b={y} stroke={color} />; };
  const seg = (f: V, g: V, stroke: string, dash?: string) => <Seg a={q2(f)} b={q2(g)} stroke={stroke} width={2.5} dash={dash} />;
  const line = (f: V, g: V) => { const [m, n] = ext(f, g); return <Seg a={m} b={n} stroke={C.muted} width={1.25} dash="5 5" />; };
  const dot = (g: V, name: string, color = C.b) => <><Dot at={q2(g)} fill={color} r={4.5} /><Label at={q2(g)} text={name} fill={color} /></>;
  const square = (at: V, f: V, g: V) => { const k = 0.32, m: V = dist(at, f) ? [(f[0] - at[0]) / dist(at, f) * k, (f[1] - at[1]) / dist(at, f) * k] : [0, 0], n: V = dist(at, g) ? [(g[0] - at[0]) / dist(at, g) * k, (g[1] - at[1]) / dist(at, g) * k] : [0, 0]; return <Poly pts={[p(at[0] + m[0], at[1] + m[1]), p(at[0] + m[0] + n[0], at[1] + m[1] + n[1]), p(at[0] + n[0], at[1] + n[1])]} stroke={C.fg} width={1.6} />; };
  const far = (g: V, h: V, i: V) => (dist(g, h) > dist(g, i) ? h : i);
  const trio: [V, V, V, string][] = [[A, B, D, C.b], [B, A, D, C.c], [D, A, B, C.d]];
  const layer = {
    angles: <>{arc(A, B, D, C.b)}{arc(B, A, D, C.c)}{arc(D, A, B, C.d)}</>,
    right: <>{seg(A, mBC, C.b)}{dot(mBC, 'M')}{Math.abs(al - 90) < 0.6 && square(A, B, D)}</>,
    midsegment: <>{seg(mAB, mAC, C.b)}{dot(mAB, 'M')}{dot(mAC, 'N')}</>,
    area: <><Poly pts={[A, B, mBC].map(q2)} close stroke="none" fill={C.b} fillOpacity={0.3} /><Poly pts={[A, D, mBC].map(q2)} close stroke="none" fill={C.c} fillOpacity={0.3} />{seg(A, mBC, C.b)}{line(A, foot(A, B, D))}{dot(mBC, 'M')}</>,
    medians: <>{seg(A, mBC, C.b)}{seg(B, mAC, C.c)}{seg(D, mAB, C.d)}{dot(mBC, 'M')}{dot(H, 'G', C.e)}</>,
    heights: <>{trio.map(([w, f, g, col], i) => { const h = foot(w, f, g); return <g key={i}>{line(f, g)}{line(w, dist(w, h) > 0.05 ? h : [w[0] - (g[1] - f[1]), w[1] + g[0] - f[0]])}{seg(w, h, col)}{dist(w, h) > 0.4 && square(h, w, far(h, f, g))}</g>; })}{dot(H, 'H', C.e)}</>,
    perp: <>{([[mBC, B, D, C.b], [mAC, A, D, C.c], [mAB, A, B, C.d]] as [V, V, V, string][]).map(([m, f, g, col], i) => { const [x, y] = ext(m, [m[0] - (g[1] - f[1]), m[1] + g[0] - f[0]]); return <g key={i}><Seg a={x} b={y} stroke={col} width={2} />{square(m, [m[0] - (g[1] - f[1]), m[1] + g[0] - f[0]], f)}</g>; })}{t.map((w, i) => <Seg key={i} a={q2(H)} b={q2(w)} stroke={C.e} width={2} dash="6 5" />)}{dot(H, 'O', C.e)}</>,
    bisectors: <>{seg(A, bis(A, B, D), C.b)}{seg(B, bis(B, A, D), C.c)}{seg(D, bis(D, A, B), C.d)}{trio.map(([, f, g], i) => <Seg key={i} a={q2(H)} b={q2(foot(H, f, g))} stroke={C.e} width={2} dash="4 4" />)}{dot(H, 'I', C.e)}</>,
    bisector: <>{seg(A, T, C.b)}{arc(A, B, T, C.b)}{arc(A, T, D, C.b)}{dot(T, 'D')}</>,
  }[mode];
  const read: Record<Show, string[]> = {
    angles: [`$\\sphericalangle A=${fmt(al, 0)}^\\circ$, $\\sphericalangle B=${fmt(be, 0)}^\\circ$, $\\sphericalangle C=${fmt(180 - Number(fmt(al, 0)) - Number(fmt(be, 0)), 0)}^\\circ$`, `$BC=${L(a)}$, $AC=${L(b)}$, $AB=${L(c)}$`],
    right: [`$\\sphericalangle A=${fmt(al, 1)}^\\circ$`, `$AM=${L(dist(A, mBC))}$, $\\;BM=MC=${L(a / 2)}$`],
    midsegment: [`$MN=${L(dist(mAB, mAC))}$, $\\;BC=${L(a)}$`, `$\\dfrac{MN}{BC}=${L(dist(mAB, mAC) / a)}$`, `$\\sphericalangle AMN=${fmt(angle(A, mAB, mAC), 0)}^\\circ$, $\\;\\sphericalangle ABC=${fmt(be, 0)}^\\circ$`],
    area: [fillSim(wording.readouts.area, L(a / 2), L((2 * S) / a)), `$S_{\\triangle ABM}=${L(area(A, B, mBC))}$, $\\;S_{\\triangle ACM}=${L(area(A, D, mBC))}$`],
    medians: [`$AG=${L(dist(A, H))}$, $\\;GM=${L(dist(H, mBC))}$`, `$\\dfrac{AG}{GM}=${L(dist(A, H) / dist(H, mBC))}$`],
    heights: [fillSim(wording.readouts.heights, kind, fmt(al, 0)), right >= 0 ? wording.readouts.heights2 : kind === 'חד זווית' ? wording.readouts.heights3 : wording.readouts.heights4],
    perp: [`$OA=${L(dist(H, A))}$, $\\;OB=${L(dist(H, B))}$, $\\;OC=${L(dist(H, D))}$`, fillSim(wording.readouts.perp, kind)],
    bisectors: [fillSim(wording.readouts.bisectors, [[B, D], [A, D], [A, B]].map(([f, g]) => L(dist(H, foot(H, f!, g!)))).join(',\\;')), fillSim(wording.readouts.bisectors2, t.map((w) => L(dist(H, w))).join(',\\;'))],
    bisector: [`$AB=${L(c)}$, $\\;AC=${L(b)}$, $\\;\\dfrac{AB}{AC}=${L(c / b)}$`, `$BD=${L(dist(B, T))}$, $\\;DC=${L(dist(T, D))}$, $\\;\\dfrac{BD}{DC}=${L(dist(B, T) / dist(T, D))}$`],
  };
  const eqv = (x: number, y: number, k = 0.02) => Math.abs(x - y) < k;
  const tasks: Record<Show, Task[]> = {
    angles: [{ ask: wording.tasks.angles1.ask, ok: al > 90.5, why: wording.tasks.angles1.why }],
    right: [{ ask: wording.tasks.right1.ask, ok: eqv(dist(A, mBC), a / 2, 0.03), why: wording.tasks.right1.why }],
    midsegment: [{ ask: wording.tasks.midsegment1.ask, ok: eqv(dist(mAB, mAC), 3), why: wording.tasks.midsegment1.why }],
    area: [{ ask: wording.tasks.area1.ask, ok: eqv(area(A, B, mBC), 8), why: wording.tasks.area1.why }],
    medians: [{ ask: wording.tasks.medians1.ask, ok: eqv(dist(A, H), 4, 0.03), why: wording.tasks.medians1.why }],
    heights: [{ ask: wording.tasks.heights1.ask, ok: right >= 0, why: wording.tasks.heights1.why }],
    perp: [{ ask: wording.tasks.perp1.ask, ok: right >= 0, why: wording.tasks.perp1.why }],
    bisectors: [{ ask: wording.tasks.bisectors1.ask, ok: dist(H, foot(H, B, D)) < 0.995, why: wording.tasks.bisectors1.why }],
    bisector: [{ ask: wording.tasks.bisector1.ask, ok: eqv(dist(B, T), dist(T, D), 0.03), why: wording.tasks.bisector1.why }],
  };
  const names = ['A', 'B', 'C'];
  return (
    <Sim embed={{ ...(free ? {} : { controls: [] }), ...embed }} name="TriangleLab" title={wording.opening.title} ask={ASK[mode]}
      stage={<Plot x={[-5.4, 5.4]} y={[-4.6, 4.6]} aspect={0.852} axes={false} grid={false} label={fillSim(wording.diagram.plot, SHOWS.find(([s]) => s === mode)?.[1] ?? wording.diagram.plot2)}>
        <Poly pts={t.map(q2)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.12} />{layer}
        {t.map((w, i) => <Handle key={i} at={q2(w)} name={names[i]!} label={names[i]} color={C.a} step={0.25} ldx={i === 1 ? -26 : 13} ldy={i === 0 ? -10 : 20} onMove={(z) => set(i, z)} />)}
      </Plot>}>
      <Controls><Pick k="mode" label={wording.controls.pick} options={SHOWS} value={mode} onChange={(m) => setMode(m)} /></Controls>
      <Readout lines={read[mode]} />
      <Tasks key={mode} items={tasks[mode]} />
    </Sim>
  );
}
