import { useState } from 'react';
import { Arc, C, Label, Plot, Poly, Seg } from '../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { arc3, corner3, degOf, Scene, Solid, Tag, useView } from '../../lib/plot/Scene';
import { eq, fmt, near, p, v3, type V3 } from '../../lib/plot/math';

type SolidId = 'pyramid' | 'box' | 'prism';
interface Ang { id: string; chip: string; /** angle vertex, right angle, far end */ tri: [V3, V3, V3]; names: [string, string, string]; why: string; plane?: V3[]; line?: [V3, V3] }
interface Body { verts: V3[]; faces: number[][]; names: string[]; angles: Ang[]; extra: [V3, V3][]; half: number; centre: V3 }
/** Coordinates of each solid and the right triangle that carries each angle. */
export function body(id: SolidId, a: number, b: number, h: number): Body {
  const half = Math.hypot(a, b, h) * 0.62;
  if (id === 'pyramid') {
    const A: V3 = [-a / 2, -b / 2, 0]; const Bv: V3 = [a / 2, -b / 2, 0]; const Cv: V3 = [a / 2, b / 2, 0]; const D: V3 = [-a / 2, b / 2, 0]; const S: V3 = [0, 0, h]; const O: V3 = [0, 0, 0]; const M: V3 = [a / 2, 0, 0];
    return { verts: [A, Bv, Cv, D, S], faces: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]], names: ['A', 'B', 'C', 'D', 'S'], half, centre: [0, 0, h * 0.42], extra: [[A, Cv], [Bv, D], [S, O]], angles: [
      { id: 'edge', chip: 'מקצוע צדדי עם הבסיס', tri: [A, O, S], names: ['A', 'O', 'S'], line: [A, S], why: 'ההיטל של $SA$ על הבסיס הוא $OA$, כי $SO$ מאונך לבסיס. הזווית היא $\\angle SAO$.' },
      { id: 'face', chip: 'פאה צדדית עם הבסיס', tri: [M, O, S], names: ['M', 'O', 'S'], plane: [Bv, Cv, S], why: 'ישר החיתוך הוא $BC$. $M$ אמצע $BC$: $SM\\perp BC$ וגם $OM\\perp BC$, ולכן הזווית בין המישורים היא $\\angle SMO$.' },
    ] };
  }
  if (id === 'box') {
    const v: V3[] = [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, h], [a, 0, h], [a, b, h], [0, b, h]];
    return { verts: v, faces: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], names: ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"], half, centre: [a / 2, b / 2, h / 2], extra: [], angles: [
      { id: 'diag', chip: 'אלכסון התיבה עם הבסיס', tri: [v[0], v[2], v[6]], names: ['A', 'C', "C'"], line: [v[0], v[6]], why: 'ההיטל של $AC\'$ על הבסיס הוא $AC$. הזווית היא $\\angle C\'AC$, ו־$AC=\\sqrt{a^2+b^2}$.' },
      { id: 'plane', chip: 'המישור $ABC\'D\'$ עם הבסיס', tri: [v[1], v[2], v[6]], names: ['B', 'C', "C'"], plane: [v[0], v[1], v[6], v[7]], why: 'ישר החיתוך הוא $AB$. גם $BC$ וגם $BC\'$ מאונכים ל־$AB$ ב־$B$, ולכן הזווית היא $\\angle C\'BC$.' },
      { id: 'side', chip: 'אלכסון התיבה עם הפאה $BCC\'B\'$', tri: [v[6], v[1], v[0]], names: ["C'", 'B', 'A'], line: [v[0], v[6]], plane: [v[1], v[2], v[6], v[5]], why: '$AB$ מאונך לפאה, ולכן ההיטל של $C\'A$ עליה הוא $C\'B$. הזווית היא $\\angle AC\'B$.' },
    ] };
  }
  const Cv: V3 = [0, 0, 0]; const A: V3 = [a, 0, 0]; const Bv: V3 = [0, b, 0]; const up = (q: V3): V3 => [q[0], q[1], h]; const k = (a * a) / (a * a + b * b); const D: V3 = v3.lerp(A, Bv, k);
  return { verts: [A, Bv, Cv, up(A), up(Bv), up(Cv)], faces: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]], names: ['A', 'B', 'C', "A'", "B'", "C'"], half, centre: [a / 2.4, b / 2.4, h / 2], extra: [], angles: [
    { id: 'diag', chip: '$AB\'$ עם הבסיס', tri: [A, Bv, up(Bv)], names: ['A', 'B', "B'"], line: [A, up(Bv)], why: '$BB\'$ מאונך לבסיס, ולכן ההיטל של $AB\'$ הוא $AB$. הזווית היא $\\angle B\'AB$.' },
    { id: 'plane', chip: 'המישור $ABC\'$ עם הבסיס', tri: [D, Cv, up(Cv)], names: ['D', 'C', "C'"], plane: [A, Bv, up(Cv)], why: 'ישר החיתוך הוא $AB$. מורידים $CD\\perp AB$. לפי משפט שלושת האנכים גם $C\'D\\perp AB$, והזווית היא $\\angle C\'DC$.' },
    { id: 'side', chip: '$AB\'$ עם הפאה $BCC\'B\'$', tri: [up(Bv), Cv, A], names: ["B'", 'C', 'A'], line: [A, up(Bv)], plane: [Bv, Cv, up(Cv), up(Bv)], why: '$\\angle ACB=90^\\circ$, ולכן $AC$ מאונך לפאה $BCC\'B\'$. ההיטל של $B\'A$ הוא $B\'C$, והזווית היא $\\angle AB\'C$.' },
  ] };
}
export const angleOf = (t: [V3, V3, V3]) => degOf(v3.sub(t[1], t[0]), v3.sub(t[2], t[0]));

export default function SolidAngles({ initial = 'pyramid', initialAngle, initialA = 6, initialB = 8, initialH = 7, showTriangle = true, ...embed }: { initial?: SolidId; initialAngle?: string; initialA?: number; initialB?: number; initialH?: number; showTriangle?: boolean } & Embed) {
  const [id, setId] = useState<SolidId>(initial); const [aid, setAid] = useState(initialAngle ?? ''); const [a, setA] = useState(initialA); const [b, setB] = useState(initialB); const [h, setH] = useState(initialH); const [show, setShow] = useState(showTriangle); const [view, setView] = useView(-24, 20);
  const B = body(id, a, b, h); const g = B.angles.find((x) => x.id === aid) ?? B.angles[0]; const [V, R, X] = g.tri; const base = v3.sub(R, V); const hyp = v3.sub(X, V); const leg = v3.sub(X, R);
  const deg = angleOf(g.tri); const L1 = v3.len(base); const L2 = v3.len(leg); const m = Math.max(L1, L2); const r = Math.min(L1, L2) * 0.28; const all = Object.fromEntries(B.angles.map((x) => [x.id, angleOf(x.tri)]));
  const tn = g.names;
  return (
    <Sim embed={embed} name="SolidAngles" title="זוויות בגופים" ask="זווית במרחב נמדדת תמיד בתוך משולש שטוח אחד. איפה הוא מסתתר בגוף?"
      stage={
        <Scene half={B.half} centre={B.centre} view={view} setView={setView} label="גוף במרחב והמשולש שבו נמצאת הזווית">{(pr) => { const mid = pr(B.centre); return <>
          {g.plane && <Poly pts={g.plane.map(pr)} close stroke={C.b} width={1.5} fill={C.b} fillOpacity={0.16} />}
          <Solid verts={B.verts} faces={B.faces} view={view} pr={pr} names={B.names} />
          {B.extra.map(([s, e], i) => <Seg key={i} a={pr(s)} b={pr(e)} stroke={C.muted} width={1.25} dash="4 4" />)}
          {g.line && <Seg a={pr(g.line[0])} b={pr(g.line[1])} stroke={C.b} width={3.5} />}
          {show && <><Poly pts={[pr(V), pr(R), pr(X)]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.24} /><Poly pts={corner3(R, v3.mul(base, -1), leg, r * 0.6).map(pr)} stroke={C.fg} width={1.75} /><Poly pts={arc3(V, base, hyp, r).map(pr)} stroke={C.d} width={3.5} /></>}
          {show && g.names.map((n, i) => (B.names.includes(n) ? null : <Tag key={n} at={pr(g.tri[i])} from={mid} text={n} fill={C.a} />))}
        </>; }}</Scene>
      }>
      <Pick k="solid" label="גוף:" value={id} onChange={(x) => { setId(x); setAid(body(x, a, b, h).angles[0].id); }} options={[['pyramid', 'פירמידה ישרה'], ['box', 'תיבה'], ['prism', 'מנסרה משולשת']]} />
      <Pick k="angle" label="זווית של" value={g.id} onChange={setAid} options={B.angles.map((x) => [x.id, x.chip] as const)} />
      {show && <div className="sim-dial"><Plot x={[-m * 0.22, m * 1.22]} y={[-m * 0.2, m * 1.12]} aspect={1.32 / 1.44} axes={false} grid={false} label="המשולש ישר הזווית בגודל אמיתי">
        <Poly pts={[p(0, 0), p(L1, 0), p(L1, L2)]} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.14} /><Poly pts={[p(L1 - m * 0.06, 0), p(L1 - m * 0.06, m * 0.06), p(L1, m * 0.06)]} stroke={C.fg} width={1.5} /><Arc at={p(0, 0)} rpx={26} a={0} b={deg} stroke={C.d} width={3} />
        <Label at={p(0, 0)} text={g.names[0]} dx={-6} dy={18} anchor="middle" /><Label at={p(L1, 0)} text={g.names[1]} dx={8} dy={18} anchor="middle" /><Label at={p(L1, L2)} text={g.names[2]} dx={10} dy={-4} anchor="middle" />
        <Label at={p(L1 / 2, 0)} text={fmt(L1)} dx={0} dy={18} anchor="middle" size={14} fill={C.a} /><Label at={p(L1, L2 / 2)} text={fmt(L2)} dx={6} dy={5} size={14} fill={C.a} />
      </Plot></div>}
      <Readout lines={[
        id === 'prism' && 'הבסיס הוא משולש ישר זווית, $\\angle ACB=90^\\circ$.', g.why,
        show && `$\\tan\\alpha=\\dfrac{${tn[1]}${tn[2]}}{${tn[1]}${tn[0]}}${near(L1, Number(fmt(L1))) && near(L2, Number(fmt(L2))) ? '=' : '\\approx'}\\dfrac{${fmt(L2)}}{${fmt(L1)}}$, $\\;\\alpha ${eq(deg, 1)}^\\circ$`,
      ]} />
      <Controls>
        <Slider k="a" label={id === 'prism' ? '$CA=a$' : '$AB=a$'} value={a} min={2} max={12} onChange={setA} /><Slider k="b" label={id === 'prism' ? '$CB=b$' : '$BC=b$'} value={b} min={2} max={12} onChange={setB} /><Slider k="h" label="גובה $h$" value={h} min={1} max={14} onChange={setH} />
        <Check k="triangle" label="הראו את המשולש" on={show} set={setShow} />
      </Controls>
      <Tasks key={id} items={id === 'pyramid' ? [
        { ask: 'קבעו $a=6$, $b=8$ ומצאו גובה שעבורו המקצוע $SA$ יוצר זווית $45^\\circ$ עם הבסיס.', ok: a === 6 && b === 8 && near(all.edge, 45), why: '$OA$ הוא חצי אלכסון: $\\frac12\\sqrt{36+64}=5$. זווית $45^\\circ$ פירושה $h=OA=5$.' },
        { ask: 'נסו להגיע למצב שבו הפאה $SBC$ **פחות** תלולה מהמקצוע $SA$. אם לא הצלחתם אחרי כמה ניסיונות, קבעו $a=12$, $b=2$, שם ההפרש קטן מאוד.', ok: a === 12 && b === 2, why: 'אי אפשר. $OM=\\frac a2$ תמיד קצר מ־$OA=\\frac12\\sqrt{a^2+b^2}$, והגובה זהה, ולכן זווית הפאה תמיד גדולה יותר.' },
      ] : id === 'box' ? [
        { ask: 'הפכו את התיבה לקובייה. מה הזווית בין אלכסון הקובייה לבסיס?', ok: a === b && b === h && g.id === 'diag', why: '$\\tan\\alpha=\\frac{h}{\\sqrt2\\,h}=\\frac1{\\sqrt2}$, ולכן $\\alpha\\approx35.3^\\circ$ ולא $45^\\circ$. הגודל של הקובייה לא משנה.' },
        { ask: 'מצאו ממדים שבהם המישור $ABC\'D\'$ יוצר $45^\\circ$ עם הבסיס, ושנו את $a$. מה קורה?', ok: near(all.plane, 45) && a !== 6, why: 'צריך $h=b$. האורך $a$ לא משפיע: הזווית נמדדת במשולש $C\'BC$, שאינו מכיל את $a$.' },
      ] : [
        { ask: 'קבעו $a=6$, $b=8$. מצאו $h$ שעבורו $AB\'$ יוצר $45^\\circ$ עם הבסיס.', ok: a === 6 && b === 8 && near(all.diag, 45), why: '$AB=\\sqrt{36+64}=10$, ולכן $h=10$.' },
        { ask: 'באותה מנסרה ($6,8$), בחרו את המישור $ABC\'$ ומצאו את ה־$h$ **השלם** שעבורו הזווית הכי קרובה ל־$45^\\circ$.', ok: a === 6 && b === 8 && h === 5 && g.id === 'plane', why: '$CD=\\frac{6\\cdot8}{10}=4.8$ (גובה ליתר). עם $h=5$ מתקבל $\\tan\\alpha=\\frac5{4.8}$, כלומר $\\alpha\\approx46.2^\\circ$.' },
      ]} />
    </Sim>
  );
}
