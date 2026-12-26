import { useState } from 'react';
import { Arrow, C, Dot, Handle, Label } from '../../lib/plot/Plot';
import { Btn, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { Scene, Solid, Tag, useView } from '../../lib/plot/Scene';
import { clamp, dot, fmt, near, snap, sub, v3, type P, type V3 } from '../../lib/plot/math';

const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
const NAMES = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];
const CORN: V3[] = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
const SHAPES: Record<'box' | 'skew', [V3, V3, V3]> = { box: [[3.4, 0, 0], [0, 2.6, 0], [0, 0, 2.4]], skew: [[3.2, 0, 0], [0.9, 2.5, 0], [0.7, 0.4, 2.3]] };
/** Everything is given by coefficients of u, v, w. */
const GOALS = [
  { id: 'AC', add: true, from: [0, 0, 0] as V3, to: [1, 1, 0] as V3, s: 'A', e: 'C', def: '$C$ הוא הקודקוד הנגדי ל־$A$ בבסיס', why: '$\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{BC}=\\underline u+\\underline v$, כי $\\overrightarrow{BC}=\\overrightarrow{AD}=\\underline v$.' },
  { id: 'DB', add: true, from: [0, 1, 0] as V3, to: [1, 0, 0] as V3, s: 'D', e: 'B', def: 'האלכסון השני של הבסיס, מ־$D$ אל $B$', why: '$\\overrightarrow{DB}=\\overrightarrow{AB}-\\overrightarrow{AD}=\\underline u-\\underline v$: סוף פחות התחלה.' },
  { id: "AC'", add: true, from: [0, 0, 0] as V3, to: [1, 1, 1] as V3, s: 'A', e: "C'", def: "$C'$ הוא הקודקוד שמעל $C$", why: "$\\overrightarrow{AC'}=\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CC'}=\\underline u+\\underline v+\\underline w$." },
  { id: 'M', from: [0, 0, 0] as V3, to: [1, 1, 0.5] as V3, s: 'A', e: 'M', def: '$M$ אמצע $CC\'$', why: '$\\overrightarrow{AM}=\\overrightarrow{AB}+\\overrightarrow{BC}+\\tfrac12\\overrightarrow{CC\'}=\\underline u+\\underline v+\\tfrac12\\underline w$.' },
  { id: 'K', from: [0, 0, 0] as V3, to: [1, 0.5, 0.5] as V3, s: 'A', e: 'K', def: '$K$ מפגש אלכסוני הפאה $BCC\'B\'$', why: 'מ־$B$ הולכים חצי מ־$\\underline v$ וחצי מ־$\\underline w$: $\\overrightarrow{AK}=\\underline u+\\tfrac12\\underline v+\\tfrac12\\underline w$.' },
  { id: 'P', from: [0, 0, 0] as V3, to: [0.25, 1, 1] as V3, s: 'A', e: 'P', def: '$P$ על $D\'C\'$, $D\'P:PC\'=1:3$', why: 'החלק הוא $\\tfrac14$ מהקטע (ולא $\\tfrac13$), כי $1+3=4$: $\\overrightarrow{AP}=\\tfrac14\\underline u+\\underline v+\\underline w$.' },
  { id: 'MN', from: [1, 0.5, 0] as V3, to: [0.5, 1, 1] as V3, s: 'M', e: 'N', def: '$M$ אמצע $BC$ ו־$N$ אמצע $D\'C\'$', why: '$\\overrightarrow{MN}=\\overrightarrow{MC}+\\overrightarrow{CC\'}+\\overrightarrow{C\'N}=\\tfrac12\\underline v+\\underline w-\\tfrac12\\underline u$. אפשר גם $\\overrightarrow{AN}-\\overrightarrow{AM}$.' },
] as const;
const term = (k: number, s: string, first: boolean) => (near(k, 0) ? '' : `${k < 0 ? '-' : first ? '' : '+'}${near(Math.abs(k), 1) ? '' : fmt(Math.abs(k))}\\underline ${s}`);
export const comboTex = (c: V3): string => { let o = ''; (['u', 'v', 'w'] as const).forEach((s, i) => { o += term(c[i], s, !o); }); return o || '\\underline 0'; };

export default function VectorAdd3D({ show = 'all', initialGoal = show === 'add' ? 'AC' : 'M', initialCoef = [0.5, 0.25, 0], initialShape = 'box', ...embed }: { show?: 'add' | 'all'; initialGoal?: string; initialCoef?: V3; initialShape?: 'box' | 'skew' } & Embed) {
  const [shape, setShape] = useState<'box' | 'skew'>(initialShape); const [gi, setGi] = useState<string>(initialGoal); const [c, setC] = useState<V3>(initialCoef); const [view, setView] = useView(-28, 22);
  const [u, v, w] = SHAPES[shape]; const g = GOALS.find((x) => x.id === gi)!; const at = (k: V3): V3 => v3.add(v3.add(v3.mul(u, k[0]), v3.mul(v, k[1])), v3.mul(w, k[2]));
  const verts = CORN.map(at); const s = at(g.from); const e = at(g.to); const p1 = v3.add(s, v3.mul(u, c[0])); const p2 = v3.add(p1, v3.mul(v, c[1])); const p3 = v3.add(p2, v3.mul(w, c[2]));
  const need = v3.sub(g.to, g.from); const done = need.every((x, i) => near(x, c[i])); const mid = at([0.5, 0.5, 0.5]); const set = (i: number, k: number) => { const n = [...c] as V3; n[i] = clamp(snap(k, 0.25), -1, 1); setC(n); };
  const cols = [C.a, C.b, C.c]; const legs: [V3, V3][] = [[s, p1], [p1, p2], [p2, p3]];
  return (
    <Sim embed={embed} name="VectorAdd3D" title="צירוף של שלושה וקטורי בסיס" ask={`איך מגיעים מ־$${g.s}$ אל $${g.e}$ רק בצעדים של $\\underline u,\\underline v,\\underline w$? גררו את ראשי החצים. גרירה על הרקע מסובבת.`}
      stage={
        <Scene half={3.5} centre={mid} view={view} setView={setView} label="גוף עם וקטורי הבסיס u, v, w" aspect={0.95}
          overlay={(pr) => legs.map(([a, b], i) => {
            const A = pr(a); const dir: P = sub(pr(v3.add(a, [u, v, w][i])), A); const L = dot(dir, dir);
            return <Handle key={i} at={pr(b)} name={'uvw'[i]} r={7} color={cols[i]} valueText={`מקדם ${fmt(c[i])}`} onMove={(q) => { if (L > 0.05) set(i, dot(sub(q, A), dir) / L); }} onArrow={(dx, dy) => set(i, c[i] + Math.sign(dx + dy) * 0.25)} />;
          }).reverse()}>
          {(pr) => { const m = pr(mid); return <>
            <Solid verts={verts} faces={FACES} view={view} pr={pr} names={NAMES.map((x) => (x === g.e || (x === g.s && x !== 'A') ? '' : x))} />
            {[u, v, w].map((d, i) => <g key={i} opacity="0.45"><Arrow a={pr([0, 0, 0])} b={pr(d)} stroke={cols[i]} width={5} head={12} /></g>)}
            {[u, v, w].map((d, i) => <Label key={i} at={pr(v3.mul(d, 0.5))} text={`\\u{${'uvw'[i]}}`} fill={cols[i]} dx={i === 2 ? -20 : 4} dy={i === 2 ? 5 : 20} size={18} />)}
            <Arrow a={pr(s)} b={pr(e)} stroke={C.d} width={2} dash="6 5" />
            <Dot at={pr(e)} r={9} fill={C.d} hollow />
            <Tag at={pr(e)} from={m} text={g.e} fill={C.d} size={18} gap={20} />{g.s !== 'A' && <><Dot at={pr(s)} r={5} fill={C.fg} /><Tag at={pr(s)} from={m} text={g.s} size={18} gap={20} /></>}
            {legs.map(([a, b], i) => <Arrow key={i} a={pr(a)} b={pr(b)} stroke={cols[i]} width={3.5} head={11} />)}
          </>; }}
        </Scene>
      }>
      <Pick k="goal" label="יעד:" value={gi} onChange={(x) => { setGi(x); setC([0, 0, 0]); }} options={GOALS.filter((x) => ('add' in x) === (show === 'add')).map((x) => [x.id, `$\\overrightarrow{${x.s}${x.e}}$`] as const)} />
      <Readout lines={[
        '$\\overrightarrow{AB}=\\underline u$, $\\;\\overrightarrow{AD}=\\underline v$, $\\;\\overrightarrow{AA\'}=\\underline w$', g.def,
        `המסלול שלכם: $${comboTex(c)}$`, done ? `**הגעתם:** $\\overrightarrow{${g.s}${g.e}}=${comboTex(c)}$` : `עדיין לא ב־$${g.e}$.`,
      ]} />
      <Controls>
        <Slider k="u" label="מקדם של $\underline u$" value={c[0]} min={-1} max={1} step={0.25} onChange={(k) => set(0, k)} show={fmt(c[0])} />
        <Slider k="v" label="מקדם של $\underline v$" value={c[1]} min={-1} max={1} step={0.25} onChange={(k) => set(1, k)} show={fmt(c[1])} />
        <Slider k="w" label="מקדם של $\underline w$" value={c[2]} min={-1} max={1} step={0.25} onChange={(k) => set(2, k)} show={fmt(c[2])} />
        <Pick k="shape" label="גוף:" value={shape} onChange={setShape} options={[['box', 'תיבה'], ['skew', 'מקבילון']]} />
        <Row k="view"><Btn onClick={() => setView({ yaw: -28, pitch: 22 })}>החזירו את המבט</Btn></Row>
      </Controls>
      <Tasks key={gi} items={[{ ask: `${g.def}. הביאו את המסלול בדיוק אל $${g.e}$, ואז בדקו: האם המקדמים משתנים כשעוברים מתיבה למקבילון?`, ok: done, why: `${g.why} המקדמים לא תלויים באורכים או בזוויות של הגוף.` }]} />
    </Sim>
  );
}
