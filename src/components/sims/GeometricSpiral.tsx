import { useState } from 'react';
import { Arrow, Arc, C, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, Check, cisText, Controls, Dial, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { cis, clamp, eq, fmt, geoTerm, geoTerms, isImag, isReal, mod, near, p, polygonOf, snapPolar, toP, type Polar } from '../../lib/plot/math';

const O = p(0, 0);
const PRESETS: [string, Polar][] = [['פנימה', { r: 0.85, deg: 30 }], ['על מעגל', { r: 1, deg: 60 }], ['החוצה', { r: 1.15, deg: 30 }], ['$q$ ממשי שלילי', { r: 0.8, deg: 180 }]];
const listTex = (a: number[]) => (a.length > 8 ? `${a.slice(0, 7).join(',')},\\dots` : a.join(','));

export default function GeometricSpiral({ initialZ1 = { r: 2, deg: 30 }, initialQ = { r: 0.85, deg: 30 }, initialN = 14, show = 'all', showTriangles = show === 'all', showAxisMarks = show === 'all', ...embed }: { show?: 'spiral' | 'all'; initialZ1?: Polar; initialQ?: Polar; initialN?: number; showTriangles?: boolean; showAxisMarks?: boolean } & Embed) {
  const [z1, setZ1] = useState(initialZ1); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN);
  const [tri, setTri] = useState(showTriangles); const [axesMark, setAxesMark] = useState(showAxisMarks); const [held, setHeld] = useState<number | null>(null);
  const basic = show === 'spiral'; const terms = geoTerms(z1, q, n); const pts = terms.map(toP);
  const far = Math.max(...terms.map((t) => t.r));
  const R = useGlide(held ?? clamp(far * 1.25, 2.6, 40));
  const poly = polygonOf(q); const reals = terms.flatMap((t, i) => (isReal(t) ? [i + 1] : [])); const imags = terms.flatMap((t, i) => (isImag(t) ? [i + 1] : []));
  const T = (k: number) => geoTerm(z1, q, k); const live = z1.r > 0 && q.r > 0;
  const kind = !live ? 'כל האיברים (פרט אולי לראשון) הם 0.' : near(q.r, 1)
    ? basic ? '$|q|=1$: המרחק מהראשית לא משתנה, וכל האיברים על מעגל אחד.' : poly && poly.k > 2 ? `$|q|=1$: כל האיברים על מעגל ברדיוס $|a_1|=${fmt(z1.r)}$. הסדרה חוזרת כל $${poly.k}$ איברים: **קודקודי מצולע משוכלל בן ${poly.k} צלעות**${poly.turns > 1 ? ` (הקו המחבר קופץ ביניהם ומקיף את הראשית ${poly.turns} פעמים)` : ''}.` : poly?.k === 2 ? '$q=-1$: האיברים קופצים בין שתי נקודות נגדיות.' : '$q=1$: סדרה קבועה.'
    : q.r < 1 ? '$|q|<1$: המרחק מהראשית קטן בכל צעד, והספירלה נסגרת אל $0$.' : '$|q|>1$: המרחק מהראשית גדל בכל צעד, והספירלה נפתחת.';
  return (
    <Sim embed={{ ...(basic ? { controls: ['dial', 'r', 'arg', 'n'], lines: [1, 4, 8] } : {}), ...embed }} name="GeometricSpiral" title="איברי סדרה הנדסית במישור גאוס" ask={basic ? 'כל כפל ב־$q$ מסובב ב־$\\arg q$ ומותח פי $|q|$. מתי האיברים מתרחקים מהראשית, ומתי הם מתקרבים אליה?' : 'כל כפל ב־$q$ מסובב ב־$\\arg q$ ומותח פי $|q|$. איזו צורה מציירים האיברים, ומתי היא נסגרת?'}
      stage={<>
        <Plot x={[-R, R]} label="איברי הסדרה במישור גאוס" xName="Re" yName="Im">
          {near(q.r, 1) && <Ring at={O} r={z1.r} dash="5 5" />}
          {tri && live && pts.slice(0, -1).map((a, i) => <Poly key={i} pts={[O, a, pts[i + 1]]} close stroke={C.c} width={1} fill={C.c} fillOpacity={i % 2 ? 0.08 : 0.2} opacity={0.9} />)}
          <Poly pts={pts} stroke={C.a} width={2.25} />
          {!tri && live && <><Seg a={O} b={pts[0]} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={O} b={pts[1]} stroke={C.muted} width={1.5} dash="4 4" /></>}
          {live && q.deg > 0 && <Arc at={O} rpx={30} a={z1.deg} b={z1.deg + (q.deg > 180 ? q.deg - 360 : q.deg)} stroke={C.b} width={2.5} />}
          {live && <Arrow a={pts[0]} b={pts[1]} stroke={C.b} width={2.5} />}
          {axesMark && terms.map((t, i) => (t.r > 0 && (isReal(t) || isImag(t)) ? <Dot key={i} at={pts[i]} r={8.5} fill={isReal(t) ? C.b : C.d} hollow /> : null))}
          {pts.map((a, i) => (i ? <Dot key={i} at={a} r={4.5} fill={C.a} /> : null))}
          {pts.map((a, i) => (i && i < 6 && terms[i].r > R * 0.12 && !(poly && i >= poly.k) ? <Label key={i} at={a} text={`a_${i + 1}`} dx={a.x < 0 ? -10 : 10} anchor={a.x < 0 ? 'end' : 'start'} dy={a.y < 0 ? 18 : -8} size={15} /> : null))}
          <Handle at={pts[0]} name="a1" k="z1" label="a_1" color={C.a} valueText={cisText(z1)} onStart={() => setHeld(R)} onEnd={() => setHeld(null)}
            onMove={(z) => setZ1(snapPolar(z, { rStep: 0.1, degStep: 5, rMin: 0.1, rMax: 3 }))} onArrow={(dx, dy) => setZ1({ r: clamp(fmtNum(z1.r + dy * 0.1), 0.1, 3), deg: mod(z1.deg + dx * 5, 360) })} />
        </Plot>
      </>}>
      <Readout lines={[
        `$q ${'='} ${cis(q)}$, $\\;a_1 = ${cis(z1)}$`,
        `$a_n = a_1q^{n-1}$`,
        `$a_n = ${fmt(z1.r)}\\cdot ${fmt(q.r)}^{\\,n-1}\\,\\text{cis}\\left(${fmt(z1.deg)}^\\circ+(n-1)\\cdot ${fmt(q.deg)}^\\circ\\right)$`,
        kind,
        tri && live && q.r !== 1 && `משולשים דומים: $\\triangle Oa_2a_3 \\sim \\triangle Oa_1a_2$, יחס דמיון $|q|=${fmt(q.r)}$ ויחס שטחים $|q|^2 ${eq(q.r ** 2, 3)}$.`,
        tri && live && q.r === 1 && 'כל המשולשים $Oa_na_{n+1}$ חופפים.',
        axesMark && live && `ממשיים: ${reals.length ? `$n=${listTex(reals)}$` : 'אין'}. מדומים טהורים: ${imags.length ? `$n=${listTex(imags)}$` : 'אין'}.`,
        basic && live && `בכל צעד: סיבוב ב־$${q.deg}^\\circ$ ומתיחה פי $${fmt(q.r)}$.`,
      ]} />
      <Dial q={q} onChange={setQ} />
      <Controls>
        <Slider k="r" label="$|q|$" value={q.r} min={0} max={2} step={0.05} onChange={(r) => setQ({ ...q, r })} show={fmt(q.r)} />
        <Slider k="arg" label="$\arg q$" value={q.deg} min={0} max={359} onChange={(deg) => setQ({ ...q, deg })} show={`${q.deg}^\\circ`} />
        <Slider k="n" label="מספר האיברים" value={n} min={3} max={36} onChange={setN} />
        <Row k="presets">{PRESETS.map(([t, v]) => <Btn key={t} onClick={() => setQ(v)}>{t}</Btn>)}</Row>
        <Check k="triangles" label="משולשים $Oa_na_{n+1}$" on={tri} set={setTri} />
        <Check k="axes" label="סימון איברים על הצירים" on={axesMark} set={setAxesMark} />
      </Controls>
      <Tasks key={show} items={basic ? [
        { ask: 'שנו רק את $|q|$ עד שכל האיברים יהיו באותו מרחק מהראשית.', ok: near(q.r, 1), why: 'המרחק מוכפל ב־$|q|$ בכל צעד, ולכן הוא נשאר קבוע רק כש־$|q|=1$.' },
        { ask: 'בנו מנה שבכל צעד מסובבת **רבע סיבוב** נגד כיוון השעון ומקצרת את המרחק **לחצי**.', ok: q.deg === 90 && near(q.r, 0.5), why: '$|q|=\\frac12$ ו־$\\arg q=90^\\circ$, כלומר $q=\\frac12\\,\\text{cis}\\,90^\\circ=\\frac12i$.' },
        { ask: 'גרמו לספירלה להסתובב **עם** כיוון השעון ולהיפתח החוצה.', ok: q.deg > 180 && q.r > 1, why: 'סיבוב ב־$330^\\circ$ נראה כמו סיבוב של $30^\\circ$ בכיוון ההפוך. זוויות בין $180^\\circ$ ל־$360^\\circ$ מסתובבות עם השעון, ו־$|q|>1$ פותח את הספירלה.' },
      ] : [
        { ask: 'מצאו $q$ שעבורו האיברים הם קודקודי **מחומש משוכלל**.', ok: poly?.k === 5, why: 'צריך $|q|=1$ (כל האיברים באותו מרחק מהראשית) ו־$q^5=1$, כלומר $\\arg q$ הוא כפולה של $72^\\circ$ שאינה $360^\\circ$.' },
        { ask: 'מצאו $q$ שעבורו $a_4=-8a_1$.', ok: near(q.r, 2) && near(mod(3 * q.deg, 360), 180), why: '$a_4=a_1q^3$, ולכן $q^3=-8=8\\,\\text{cis}\\,180^\\circ$: $|q|=2$ ו־$\\arg q$ הוא $60^\\circ$, $180^\\circ$ או $300^\\circ$. שלוש תשובות, כי יש שלושה שורשים.' },
        { ask: 'הזיזו את $a_1$ ואת $q$ כך שהספירלה תיסגר פנימה, $a_3$ יהיה מדומה טהור ו־$a_5$ יהיה ממשי.', ok: live && q.r < 1 && isImag(T(3)) && isReal(T(5)), why: 'מ־$a_3$ ל־$a_5$ מסתובבים ב־$2\\arg q$. כדי לעבור מציר לציר צריך $2\\arg q = 90^\\circ+180^\\circ k$, כלומר $\\arg q$ הוא $45^\\circ$, $135^\\circ$ וכן הלאה. את הזווית של $a_1$ קובעים כך ש־$a_3$ יהיה על הציר המדומה.' },
      ]} />
    </Sim>
  );
}
const fmtNum = (v: number) => Math.round(v * 100) / 100;
