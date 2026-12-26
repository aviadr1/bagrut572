import { useRef, useState, type ReactNode } from 'react';
import { C, Label, Plot, Poly, Seg, usePlot } from './Plot';
import { clamp, project, solidEdges, toViewer, v3, type P, type V3 } from './math';

export interface View3 { yaw: number; pitch: number }
export const useView = (yaw: number, pitch: number) => useState<View3>({ yaw, pitch });
export type Proj = (v: V3) => P;

function Orbit({ view, setView }: { view: View3; setView: (v: View3) => void }) {
  const { w, h } = usePlot(); const last = useRef<{ x: number; y: number } | null>(null);
  const turn = (dx: number, dy: number) => setView({ yaw: view.yaw + dx, pitch: clamp(view.pitch + dy, -10, 90) });
  return <rect className="sim-orbit" x="0" y="0" width={w} height={h} fill="transparent" tabIndex={0} role="slider" aria-label="סיבוב הציור" aria-valuenow={Math.round(view.yaw)} aria-valuetext={`סיבוב ${Math.round(view.yaw)} מעלות, גובה ${Math.round(view.pitch)} מעלות`} data-orbit=""
    onPointerDown={(e) => { last.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
    onPointerMove={(e) => { if (!last.current) return; turn((e.clientX - last.current.x) * 0.45, (e.clientY - last.current.y) * 0.35); last.current = { x: e.clientX, y: e.clientY }; }}
    onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}
    onKeyDown={(e) => { const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (d) { e.preventDefault(); turn(d[0], d[1]); } }} />;
}
/** Orbitable parallel projection, like the drawings in the exam. `centre` is kept in the middle of the picture. */
export function Scene({ half, view, setView, centre = [0, 0, 0], label, aspect = 0.85, children, overlay }: { half: number; view: View3; setView: (v: View3) => void; centre?: V3; label: string; aspect?: number; children: (pr: Proj) => ReactNode; /** Handles, drawn on top. */ overlay?: (pr: Proj) => ReactNode }) {
  const pr: Proj = (v) => { const q = project(v3.sub(v, centre), view.yaw, view.pitch, 1e9); return { x: q.x, y: q.y }; };
  return <Plot x={[-half, half]} aspect={aspect} axes={false} grid={false} label={label}><Orbit view={view} setView={setView} /><g pointerEvents="none">{children(pr)}</g>{overlay?.(pr)}</Plot>;
}
export function Solid({ verts, faces, view, pr, names, fill = C.a }: { verts: V3[]; faces: number[][]; view: View3; pr: Proj; names?: string[]; fill?: string }) {
  const e = solidEdges(verts, faces, toViewer(view.yaw, view.pitch)); const pts = verts.map(pr);
  const mid = pr(v3.mul(verts.reduce(v3.add), 1 / verts.length));
  return <g>
    {faces.map((f, i) => <Poly key={i} pts={f.map((k) => pts[k])} close stroke="none" width={0} fill={fill} fillOpacity={0.05} />)}
    {e.map((s) => <Seg key={`${s.a}-${s.b}`} a={pts[s.a]} b={pts[s.b]} stroke={C.fg} width={s.hidden ? 1.25 : 2} dash={s.hidden ? '5 5' : undefined} opacity={s.hidden ? 0.6 : 1} />)}
    {names?.map((n, i) => <Tag key={i} at={pts[i]} from={mid} text={n} />)}
  </g>;
}
/** Label pushed away from `from`, so it sits outside the drawing. */
export function Tag({ at, from, text, fill, size = 16, gap = 15 }: { at: P; from: P; text: string; fill?: string; size?: number; gap?: number }) {
  const dx = at.x - from.x; const dy = at.y - from.y; const L = Math.hypot(dx, dy) || 1;
  return <Label at={at} text={text} anchor="middle" dx={(gap * dx) / L} dy={(-gap * dy) / L + 5} fill={fill} size={size} />;
}
/** Points of an arc at `o` from direction a to direction b, radius r. */
export function arc3(o: V3, a: V3, b: V3, r: number, n = 16): V3[] {
  const A = v3.mul(a, 1 / (v3.len(a) || 1)); const B = v3.mul(b, 1 / (v3.len(b) || 1)); const t = Math.acos(clamp(v3.dot(A, B), -1, 1)); if (t < 1e-6) return [];
  return Array.from({ length: n + 1 }, (_, i) => { const u = (i / n) * t; const s = Math.sin(t); return v3.add(o, v3.mul(v3.add(v3.mul(A, Math.sin(t - u) / s), v3.mul(B, Math.sin(u) / s)), r)); });
}
/** Right-angle mark at o between directions a and b. */
export function corner3(o: V3, a: V3, b: V3, r: number): V3[] {
  const A = v3.mul(a, r / (v3.len(a) || 1)); const B = v3.mul(b, r / (v3.len(b) || 1)); return [v3.add(o, A), v3.add(o, v3.add(A, B)), v3.add(o, B)];
}
export const degOf = (a: V3, b: V3): number => (Math.acos(clamp(v3.dot(a, b) / (v3.len(a) * v3.len(b) || 1), -1, 1)) * 180) / Math.PI;
