import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap, type P } from '../../../lib/plot/math';
import { angle, area, dist, mid } from '../../../data/topics/g10-geometry/geo';

type V = [number, number]; type Q = [V, V, V, V];
export type Show = 'parallelogram' | 'trapezoid' | 'midpoints';
const SHOWS: [Show, string][] = [['parallelogram', 'מקבילית'], ['trapezoid', 'טרפז'], ['midpoints', 'אמצעי צלעות']];
const START: Record<Show, Q> = { parallelogram: [[-2, 2.5], [3.5, 2.5], [2, -2.5], [-3.5, -2.5]], trapezoid: [[-2, 2.5], [1, 2.5], [4, -2.5], [-4, -2.5]], midpoints: [[-2.5, 3], [2, 3.5], [4, -1.5], [-3.5, -3]] };
const ASK: Record<Show, string> = { parallelogram: 'גררו את $A$ או את $B$. הצורה נשארת מקבילית. מתי היא גם מלבן, ומתי מעוין?', trapezoid: 'גררו את קודקודי הטרפז. איך $MN$ קשור לשני הבסיסים?', midpoints: 'גררו קודקוד כלשהו. איזו צורה יוצרים ארבעת האמצעים?' };
const q2 = (a: V): P => p(a[0], a[1]); const L = (n: number) => fmt(n, 2); const eqv = (x: number, y: number, k = 0.02) => Math.abs(x - y) < k;

/** A quadrilateral whose corners can be dragged. In a parallelogram and a trapezoid the shape is kept while dragging. */
export default function QuadLab({ show = 'midpoints', initial, ...embed }: { show?: Show; initial?: Q } & Embed) {
  const all = embed.controls === undefined && show === 'midpoints';
  const [mode, setMode] = useState<Show>(show); const [t, setT] = useState<Q>(initial ?? START[show]); const [A, B, E, D] = t;
  const change = (m: Show) => { setMode(m); setT(START[m]); };
  const set = (i: number, z: P) => {
    const n: V = [clamp(snap(z.x, 0.25), -4.75, 4.75), clamp(snap(z.y, 0.25), -4, 4)]; const next = t.map((o) => [...o]) as Q; next[i] = n;
    if (mode === 'parallelogram') { if (i === 0) next[2] = [-n[0], -n[1]]; else if (i === 1) next[3] = [-n[0], -n[1]]; else if (i === 2) next[0] = [-n[0], -n[1]]; else next[1] = [-n[0], -n[1]]; }
    if (mode === 'trapezoid') { const o = [1, 0, 3, 2][i]!; next[o] = [next[o]![0], n[1]]; if (next[1][0] - next[0][0] < 0.75 || next[2][0] - next[3][0] < 0.75 || next[0][1] - next[3][1] < 1) return; }
    const turn = (a: V, b: V, c: V) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); const w = next.map((a, k) => turn(a, next[(k + 1) % 4]!, next[(k + 2) % 4]!));
    if (w.every((x) => x < -1)) setT(next);
  };
  const M = t.map((a, i) => mid(a, t[(i + 1) % 4]!)) as Q; const [ab, bc] = [dist(A, B), dist(B, E)]; const rect = eqv(angle(D, A, B), 90, 0.3), rhomb = eqv(ab, bc, 0.01);
  const kind = rect && rhomb ? 'ריבוע' : rect ? 'מלבן' : rhomb ? 'מעוין' : 'מקבילית';
  const m = mid(A, D), n = mid(B, E); const seg = (a: V, b: V, stroke: string, dash?: string) => <Seg a={q2(a)} b={q2(b)} stroke={stroke} width={2.5} dash={dash} />;
  const dot = (a: V, name: string) => <><Dot at={q2(a)} fill={C.b} /><Label at={q2(a)} text={name} fill={C.b} /></>;
  const layer = {
    parallelogram: <>{seg(A, E, C.b)}{seg(B, D, C.c)}<Dot at={p(0, 0)} fill={C.fg} /></>,
    trapezoid: <>{seg(m, n, C.b)}{seg(A, E, C.c, '6 5')}<Dot at={q2(mid(A, E))} fill={C.c} />{dot(m, 'M')}{dot(n, 'N')}</>,
    midpoints: <><Poly pts={M.map(q2)} close stroke={C.b} width={2.75} fill={C.b} fillOpacity={0.2} />{seg(A, E, C.muted, '6 5')}{seg(B, D, C.muted, '6 5')}{['K', 'L', 'M', 'N'].map((s, i) => <g key={s}>{dot(M[i]!, s)}</g>)}</>,
  }[mode];
  const read: Record<Show, string[]> = {
    parallelogram: [`$AB=DC=${L(ab)}$, $\\;AD=BC=${L(bc)}$`, `$\\sphericalangle A=${fmt(angle(D, A, B), 0)}^\\circ$. האלכסונים: $AC=${L(dist(A, E))}$, $\\;BD=${L(dist(B, D))}$`, `עכשיו זה **${kind}**.`],
    trapezoid: [`$AB=${L(ab)}$, $\\;DC=${L(dist(D, E))}$, $\\;MN=${L(dist(m, n))}$`, `האלכסון חוצה את $MN$ לשני קטעים: $${L(ab / 2)}$ ו־$${L(dist(D, E) / 2)}$`],
    midpoints: [`$KL=${L(dist(M[0], M[1]))}$, $\\;NM=${L(dist(M[3], M[2]))}$, $\\;AC=${L(dist(A, E))}$`, `$KN=${L(dist(M[0], M[3]))}$, $\\;LM=${L(dist(M[1], M[2]))}$, $\\;BD=${L(dist(B, D))}$`, `שטח $KLMN$: $${L(area(...M))}$. שטח $ABCD$: $${L(area(...t))}$`],
  };
  const tasks: Record<Show, Task[]> = {
    parallelogram: [{ ask: 'הפכו את המקבילית למעוין שאינו ריבוע. מה קורה לזווית בין האלכסונים?', ok: rhomb && !rect, why: 'האלכסונים מאונכים. כל אלכסון עובר דרך האמצע, והוא במרחק שווה משני הקודקודים האחרים.' }, { ask: 'הפכו אותה למלבן. מה קורה לאורכי האלכסונים?', ok: rect, why: 'הם שווים. ובכיוון ההפוך: מקבילית שהאלכסונים שלה שווים היא מלבן.' }],
    trapezoid: [{ ask: 'הביאו את $MN$ לאורך $6$. כמה אפשרויות יש?', ok: eqv(dist(m, n), 6), why: 'הרבה. צריך רק שסכום הבסיסים יהיה $12$, כי $MN$ הוא חצי הסכום.' }],
    midpoints: [{ ask: 'גררו עד ש־$KLMN$ יהיה מעוין. מה מיוחד באלכסונים של $ABCD$?', ok: eqv(dist(A, E), dist(B, D), 0.03), why: 'הם שווים. כל צלע של $KLMN$ היא חצי מאלכסון, ולכן אלכסונים שווים נותנים ארבע צלעות שוות.' }],
  };
  const names = ['A', 'B', 'C', 'D'];
  return (
    <Sim embed={{ ...(all ? {} : { controls: [] }), ...embed }} name="QuadLab" title="מרובע שאפשר לגרור" ask={ASK[mode]}
      stage={<Plot x={[-5.4, 5.4]} y={[-4.6, 4.6]} aspect={0.852} axes={false} grid={false} label="מרובע ABCD שאפשר לגרור את קודקודיו">
        <Poly pts={t.map(q2)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.12} />{layer}
        {t.map((w, i) => <Handle key={i} at={q2(w)} name={names[i]!} label={names[i]} color={C.a} step={0.25} ldx={i === 0 || i === 3 ? -26 : 13} ldy={i < 2 ? -10 : 20} onMove={(z) => set(i, z)} />)}
      </Plot>}>
      <Controls><Pick k="mode" label="הצורה" options={SHOWS} value={mode} onChange={change} /></Controls>
      <Readout lines={read[mode]} />
      <Tasks key={mode} items={tasks[mode]} />
    </Sim>
  );
}
