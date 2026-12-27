import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks, type Task } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, snap, type P } from '../../../lib/plot/math';
import { angle, apex, at, dist } from '../../../data/topics/g10-geometry/geo';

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
  const tasks: Task[] = [{ ask: 'עברו לכפל וגררו את $C$. האם הזוויות נפרדות מתישהו?', ok: how === 'times' && n > 1 && (T[0] !== 1 || T[1] !== 2.5), why: 'לא. כשכל הצלעות נכפלות באותו מספר, הזוויות נשארות, בכל משולש שתבחרו.' }];
  const names = (z: [V, string][], f: string) => z.map(([w, t]) => <g key={t}><Dot at={q2(w)} fill={f} /><Label at={q2(w)} text={t} fill={f} dy={w[1] === 0 ? 20 : -10} dx={-4} /></g>);
  return (
    <Sim embed={embed} name="SimilarLab" title="מכפילים או מוסיפים" ask="בנו משולש גדול מתוך הקטן בשתי דרכים. באיזו מהן הצורה נשמרת?"
      stage={<Plot x={[-0.8, 14.4]} y={[-1.1, 6.9]} aspect={0.526} axes={false} grid={false} label="משולש ABC, ולידו משולש DEF שנבנה ממנו">
        <Poly pts={[A, B, T].map(q2)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.15} /><Poly pts={[D, E, F].map(q2)} close stroke={C.c} width={3} fill={C.c} fillOpacity={0.15} />
        {names([[A, 'A'], [B, 'B']], C.a)}{names([[D, 'D'], [E, 'E'], [F, 'F']], C.c)}
        <Handle at={q2(T)} name="C" label="C" color={C.a} step={0.25} ldx={-6} ldy={-12} onMove={move} />
      </Plot>}>
      <Controls>
        <Pick k="how" label="לכל צלע" options={[['plus', 'מוסיפים אותו אורך'], ['times', 'כופלים באותו מספר']]} value={how} onChange={setHow} />
        <Slider k="by" label={how === 'times' ? 'כופלים ב־' : 'מוסיפים'} value={n} min={how === 'times' ? 1 : 0} max={how === 'times' ? 2 : 4} step={how === 'times' ? 0.25 : 0.5} onChange={(v) => setBy({ ...by, [how]: v })} />
      </Controls>
      <Readout lines={[`יחסי הצלעות: $\\frac{DE}{AB}=${L(g[0]! / s[0])}$, $\\;\\frac{DF}{AC}=${L(g[1]! / s[1])}$, $\\;\\frac{EF}{BC}=${L(g[2]! / s[2])}$`,
        `$\\sphericalangle A=${fmt(a[0]!, 0)}^\\circ$ ו־$\\sphericalangle D=${fmt(b[0]!, 0)}^\\circ$. $\\;\\sphericalangle B=${fmt(a[1]!, 0)}^\\circ$ ו־$\\sphericalangle E=${fmt(b[1]!, 0)}^\\circ$`]} />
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
    <Sim embed={embed} name="SimilarLab" title="כמה משולשים קטנים נכנסים?" ask="הגדילו את הצלעות פי $2$, פי $3$ ופי $4$, וספרו כל פעם את המשולשים הקטנים. מה הכלל?"
      stage={<Plot x={[-0.8, 13]} y={[-0.8, 9.6]} aspect={0.754} axes={false} grid={false} label={`משולש שצלעותיו גדולות פי ${k} מהקטן, מחולק ל־${k * k} משולשים קטנים`}>
        <Poly pts={[A, low, up].map(q2)} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.12} />
        {cuts.map(([a, b], i) => <Seg key={i} a={q2(a)} b={q2(b)} stroke={C.a} width={1.75} />)}
        <Poly pts={[up, g(1, 0), g(1, 1)].map(q2)} close stroke={C.b} width={3} fill={C.b} fillOpacity={0.3} />
      </Plot>}>
      <Controls>
        <Slider k="k" label="הצלעות גדולות פי" value={k} min={1} max={4} onChange={setK} />
        <Slider k="t" label="צורת המשולש" value={t} min={0} max={3} step={0.25} onChange={setT} />
      </Controls>
      <Readout lines={[`היקף הקטן: $${L(around)}$. היקף הגדול: $${L(k * around)}$`, `משולשים קטנים בתוך הגדול: $${k * k}$`]} />
      <Tasks items={[{ ask: 'הגיעו ל־$9$ משולשים קטנים, ואז שנו את צורת המשולש. האם המספר משתנה?', ok: k === 3 && t !== 1, why: 'לא. בכל צורה הבסיס גדל פי $3$ והגובה גדל פי $3$, ולכן השטח גדל פי $9$.' }]} />
    </Sim>
  );
}
