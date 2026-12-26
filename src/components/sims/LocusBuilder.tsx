import { useState } from 'react';
import { C, Contour, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, Controls, Pick, Quiz, Readout, Row, Sim, Slider } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { usePlay } from '../../lib/plot/hooks';
import { add, clamp, dist, eq, fmt, foldPoint, lerp, near, p, perp, scale, sgn, snap, sq, sub, toP, type P } from '../../lib/plot/math';

type Id = 'mid' | 'fold' | 'direct' | 'press';
const R = 7;
/** Position of the driver M and of the traced point P for a driver parameter t. */
export function build(id: Id, t: number, A: P, k: number): { M: P; Q: P | null } {
  if (id === 'mid') { const M = toP({ r: 4, deg: t }); return { M, Q: lerp(A, M, 0.5) }; }
  if (id === 'press') { const M = toP({ r: 5, deg: t }); return { M, Q: p(M.x, M.y * k) }; }
  if (id === 'fold') { const F1 = p(-k, 0); const M = add(F1, toP({ r: 4, deg: t })); return { M, Q: near(k, 2) || near(dist(M, p(k, 0)), 0) ? null : foldPoint(F1, p(k, 0), M) }; }
  const m = t / 180 * 6.5 - 6.5; return { M: p(-k / 2, m), Q: p((m * m) / (2 * k), m) };
}
const INIT: Record<Id, number> = { mid: 0, fold: 1.5, direct: 2, press: 0.5 };
export default function LocusBuilder({ initial = 'mid' as Id, initialA = p(5, 1), initialK, showSolution = false, ...embed }: { initial?: Id; initialA?: P; initialK?: number; showSolution?: boolean } & Embed) {
  const [id, setId] = useState<Id>(initial); const [t, setT] = useState(initial === 'direct' ? 300 : 40); const [A, setA] = useState(initialA); const [k, setK] = useState(initialK ?? INIT[initial]); const [trail, setTrail] = useState<number[]>([]); const [show, setShow] = useState(showSolution);
  const go = (v: number) => { const n = ((v % 360) + 360) % 360; setT(n); setTrail((s) => { const q = Math.round(n / 4) * 4; return s.includes(q) ? s : [...s, q]; }); };
  const { play, stop, playing } = usePlay(go); const { M, Q } = build(id, t, A, k); const F1 = p(-k, 0); const F2 = p(k, 0); const F = p(k / 2, 0);
  const all = Array.from({ length: 361 }, (_, i) => build(id, i, A, k).Q); const segs = all.slice(1).flatMap((q, i): [P, P][] => { const o = all[i]; return q && o && dist(q, o) < 1.5 ? [[o, q]] : []; });
  const reset = () => { stop(); setTrail([]); }; const pick = (v: Id) => { reset(); setId(v); setK(INIT[v]); setShow(false); setT(v === 'direct' ? 300 : 40); };
  const setP = (v: number) => { reset(); setK(v); setShow(false); };
  const hyp = k > 2; const shape = id === 'mid' ? 'מעגל' : id === 'direct' ? 'פרבולה' : id === 'press' ? (k === 1 ? 'מעגל' : 'אליפסה') : k === 0 ? 'מעגל' : hyp ? 'היפרבולה' : 'אליפסה';
  const why = { mid: 'כל נקודה של המעגל "מתכווצת" פי $2$ לכיוון $A$, ולכן מתקבל מעגל ברדיוס חצי, שמרכזו באמצע בין $A$ ל־$O$.', direct: '$P$ על האנך האמצעי של $FM$, ולכן $PF=PM$. ו־$PM$ הוא בדיוק המרחק מהמדריך.', press: 'שיעור ה־$y$ של כל נקודה הוכפל באותו מספר: מעגל מעוך הוא אליפסה.', fold: hyp ? '$PF_2=PM$, ולכן $|PF_1-PF_2|=F_1M=4$: ההפרש קבוע.' : '$PF_2=PM$, ולכן $PF_1+PF_2=F_1P+PM=F_1M=4$: הסכום קבוע.' }[id];
  const line = id === 'fold' && Q ? { a: lerp(F2, M, 0.5), d: perp(sub(M, F2)) } : id === 'direct' ? { a: lerp(F, M, 0.5), d: perp(sub(M, F)) } : null;
  const drag = (q: P) => { stop(); if (id === 'direct') go(clamp(((q.y + 6.5) / 6.5) * 180, 0, 359)); else { const o = id === 'fold' ? F1 : p(0, 0); go(Math.round((Math.atan2(q.y - o.y, q.x - o.x) * 180) / Math.PI)); } };
  const derive: Record<Id, string[]> = {
    mid: [`נסמן $P(x,y)$ ו־$M(x_1,y_1)$, כאשר $x_1^2+y_1^2=16$.`, `$x=\\dfrac{x_1${sgn(A.x)}}{2}$, ולכן $x_1=2x${sgn(-A.x)}$. באותו אופן $y_1=2y${sgn(-A.y)}$.`, `מציבים במעגל: $(2x${sgn(-A.x)})^2+(2y${sgn(-A.y)})^2=16$`, `$${sq('x', A.x / 2)}+${sq('y', A.y / 2)}=4$`],
    press: [`$P(x,y)$, $M(x,y_1)$ עם $x^2+y_1^2=25$.`, `$y=${fmt(k)}y_1$, ולכן $y_1=\\dfrac{y}{${fmt(k)}}$.`, `$\\dfrac{x^2}{25}+\\dfrac{y^2}{${fmt(25 * k * k, 4)}}=1$`],
    direct: [`$P(x,y)$, מוקד $F(${fmt(k / 2)},0)$, מדריך $x=${fmt(-k / 2)}$.`, `$\\sqrt{(x-${fmt(k / 2)})^2+y^2}=x+${fmt(k / 2)}$`, `מעלים בריבוע ומצמצמים: $y^2=${fmt(2 * k)}x$`],
    fold: k === 0 ? ['$F_1=F_2$: המרחק הקבוע הוא $2$.', '$x^2+y^2=4$'] : [hyp ? '$|PF_1-PF_2|=2a=4$, ולכן $a=2$.' : '$PF_1+PF_2=2a=4$, ולכן $a=2$.', `$c=${fmt(k)}$, $\\;b^2=${hyp ? 'c^2-a^2' : 'a^2-c^2'}=${fmt(Math.abs(4 - k * k), 4)}$`, `$\\dfrac{x^2}{4}${hyp ? '-' : '+'}\\dfrac{y^2}{${fmt(Math.abs(4 - k * k), 4)}}=1$`],
  };
  const def = { mid: '$M$ נע על המעגל $x^2+y^2=16$, ו־$P$ הוא אמצע הקטע $AM$.', press: `$M$ נע על $x^2+y^2=25$. $P$ באותו אנך לציר $x$, בגובה $${fmt(k)}$ מהגובה של $M$.`, direct: '$M$ נע על המדריך. $P$ הוא מפגש המאונך למדריך ב־$M$ עם האנך האמצעי של $FM$.', fold: '$M$ נע על מעגל שמרכזו $F_1$ ורדיוסו $4$. $P$ הוא מפגש הישר $F_1M$ עם האנך האמצעי של $F_2M$.' }[id];
  return (
    <Sim embed={embed} name="LocusBuilder" title="בונים מקום גאומטרי" ask="נקודה אחת נעה לפי כלל פשוט וגוררת אחריה נקודה שנייה. איזו עקומה תצייר $P$?"
      stage={
        <Plot x={[-R, R]} label="בנייה של מקום גאומטרי">
          {id === 'mid' && <Ring at={p(0, 0)} r={4} stroke={C.b} width={2} />}{id === 'press' && <Ring at={p(0, 0)} r={5} stroke={C.b} width={2} />}{id === 'fold' && <Ring at={F1} r={4} stroke={C.b} width={2} />}
          {id === 'direct' && <Seg a={p(-k / 2, -R)} b={p(-k / 2, R)} stroke={C.b} width={2} />}
          {show && <Contour segs={segs} stroke={C.c} width={3.5} />}
          {trail.map((v) => { const q = build(id, v, A, k).Q; return q && <Dot key={v} at={q} r={3.5} fill={C.c} />; })}
          {line && <Seg a={add(line.a, scale(line.d, 20))} b={add(line.a, scale(line.d, -20))} stroke={C.muted} width={1.5} dash="6 5" />}
          {id === 'mid' && <Seg a={A} b={M} stroke={C.fg} width={2} />}{id === 'press' && <Seg a={p(M.x, 0)} b={M} stroke={C.fg} width={2} />}
          {id === 'fold' && <>{Q && <Poly pts={[F1, M, Q]} stroke={C.a} width={2} />}<Seg a={F1} b={M} stroke={C.a} width={2} /><Seg a={F2} b={M} stroke={C.muted} width={1.25} />{Q && <Seg a={F2} b={Q} stroke={C.d} width={2.5} />}<Dot at={F1} fill={C.a} r={5} /><Label at={F1} text="F_1" fill={C.a} dy={20} dx={-12} /></>}
          {id === 'direct' && Q && <><Seg a={F} b={M} stroke={C.muted} width={1.25} /><Seg a={M} b={Q} stroke={C.a} width={2.5} /><Seg a={F} b={Q} stroke={C.d} width={2.5} /><Dot at={F} fill={C.d} r={5} /><Label at={F} text="F" fill={C.d} dy={20} dx={4} /></>}
          {Q && <><Dot at={Q} r={8} fill={C.c} /><Label at={Q} text="P" fill={C.c} dx={12} dy={-10} size={18} /></>}
          {id === 'mid' && <Handle at={A} name="A" label="A" square r={7} color={C.a} onMove={(q) => { reset(); setA(p(clamp(snap(q.x, 1), -6, 6), clamp(snap(q.y, 1), -6, 6))); }} step={1} />}
          {id === 'fold' && <Handle at={F2} name="F2" label="F_2" square r={7} color={C.d} ldy={24} onMove={(q) => setP(clamp(snap(q.x, 0.5), 0, 3.5))} />}
          <Handle at={M} name="M" label="M" color={C.b} onMove={drag} onArrow={(dx, dy) => { stop(); if (id === 'direct') go(clamp(t + (dx + dy) * 4, 0, 359)); else go(t + (dx + dy) * 4); }} />
        </Plot>
      }>
      <Pick k="kind" label="בנייה:" value={id} onChange={pick} options={[['mid', 'אמצע קטע'], ['direct', 'מוקד ומדריך'], ['fold', 'מעגל ושני מוקדים'], ['press', 'מעגל מעוך']]} />
      <Readout lines={[
        def, id === 'fold' && Q && `$PF_1 ${eq(dist(Q, F1))}$, $\\;PF_2 ${eq(dist(Q, F2))}$`, id === 'direct' && Q && `$PF ${eq(dist(Q, F))}$, $\\;PM ${eq(dist(Q, M))}$`, id === 'fold' && !Q && (near(k, 2) ? 'כש־$F_2$ על המעגל, האנך האמצעי תמיד עובר ב־$F_1$ והבנייה מתנוונת.' : '$F_1M$ מקביל לאנך האמצעי: אין כאן נקודה $P$ (זה כיוון האסימפטוטה).'),
        ...(show ? derive[id] : []),
      ]} />
      <Controls>
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(id === 'direct' ? 0 : t, id === 'direct' ? 359 : t + 360, 6000))}>{playing ? 'עצרו' : 'הריצו את $M$'}</Btn><Btn onClick={() => setShow(!show)}>{show ? 'הסתירו את הפתרון' : 'העקומה והמשוואה'}</Btn></Row>
        {id === 'fold' && <Slider k="c" label="$c$ (חצי המרחק בין המוקדים)" value={k} min={0} max={3.5} step={0.5} onChange={setP} show={fmt(k)} />}
        {id === 'direct' && <Slider k="p" label="$p$" value={k} min={0.5} max={4} step={0.5} onChange={setP} show={fmt(k)} />}{id === 'press' && <Slider k="ratio" label="יחס הגבהים" value={k} min={0.2} max={1.4} step={0.2} onChange={setP} show={fmt(k)} />}
      </Controls>
      {id === 'fold' && near(k, 2) ? <Readout plain lines={['הזיזו את $F_2$ פנימה או החוצה מהמעגל והשוו.']} /> : <Quiz key={`${id}${shape}`} ask={id === 'fold' ? 'איזו עקומה מצייר $P$? אחרי שתענו, גררו את $F_2$ אל **מחוץ** למעגל ונסו שוב.' : 'איזו עקומה מצייר $P$?'} options={['ישר', 'מעגל', 'אליפסה', 'היפרבולה', 'פרבולה']} answer={shape} why={why} onAnswer={() => setShow(true)} />}
    </Sim>
  );
}
