import { useState } from 'react';
import { Arc, Arrow, C, Dot, Handle, Label, Plot, Poly, Ring, Seg, usePlot } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { usePlay } from '../../lib/plot/hooks';
import { abs, angDiff, argDeg, clamp, cTex, fmt, mul, near, p, snap, toP, toPolar, type P } from '../../lib/plot/math';

const O = p(0, 0); const ONE = p(1, 0);
/** The integer grid after multiplying the whole plane by m. */
function MovedGrid({ m }: { m: P }) {
  const { x1 } = usePlot(); const k = Math.min(14, Math.ceil((x1 * 1.6) / Math.max(0.25, abs(m)))); const L = [];
  for (let i = -k; i <= k; i++) L.push(<g key={i}><Seg a={mul(p(i, -k), m)} b={mul(p(i, k), m)} stroke={C.b} width={i ? 1 : 2} opacity={i ? 0.35 : 0.7} /><Seg a={mul(p(-k, i), m)} b={mul(p(k, i), m)} stroke={C.b} width={i ? 1 : 2} opacity={i ? 0.35 : 0.7} /></g>);
  return <g aria-hidden="true">{L}</g>;
}
export default function ComplexMultiply({ initialZ = p(2, 1), initialW = p(1, 1), showGrid = true, ...embed }: { initialZ?: P; initialW?: P; showGrid?: boolean } & Embed) {
  const [z, setZ] = useState(initialZ); const [w, setW] = useState(initialW); const [t, setT] = useState(1); const [grid, setGrid] = useState(showGrid);
  const { play, stop, playing } = usePlay(setT);
  const W = toPolar(w); const Z = toPolar(z); const zw = mul(z, w); const turn = angDiff(W.deg, 0); const m = toP({ r: W.r ** t, deg: turn * t }); const mv = W.r === 0 ? (t ? O : ONE) : m; const now = mul(z, mv);
  const cart = (v: P, s: number, M: number) => p(clamp(snap(v.x, s), -M, M), clamp(snap(v.y, s), -M, M)); const zero = Z.r === 0 || W.r === 0;
  const a = argDeg(zw);
  return (
    <Sim embed={embed} name="ComplexMultiply" title="כפל מרוכבים כסיבוב ומתיחה" ask="מה עושה הכפל ב־$w$ לכל המישור בבת אחת? לחצו על ההפעלה ועקבו אחרי הרשת."
      stage={
        <Plot x={[-4.6, 4.6]} label="כפל מספרים מרוכבים" xName="Re" yName="Im">
          <Ring at={O} r={1} dash="4 4" />
          {grid && <MovedGrid m={mv} />}
          <Poly pts={[O, ONE, z]} close stroke={C.a} width={1} fill={C.a} fillOpacity={0.12} />
          <Poly pts={[O, mv, now]} close stroke={C.c} width={1} fill={C.c} fillOpacity={0.16} />
          <Arrow a={O} b={z} stroke={C.a} /><Arrow a={O} b={now} stroke={C.c} width={3} />
          {!zero && t > 0.02 && <Arc at={O} rpx={46} a={Z.deg} b={Z.deg + turn * t} stroke={C.b} width={3} />}
          <Dot at={ONE} r={3.5} fill={C.muted} /><Label at={ONE} text="1" dx={5} dy={15} fill={C.muted} size={13} />
          <Dot at={now} r={6.5} fill={C.c} /><Label at={now} text={t === 1 ? 'zw' : ''} fill={C.c} dx={12} dy={-10} size={18} />
          <Handle at={w} name="w" label="w" color={C.b} step={0.25} onMove={(v) => { stop(); setT(1); setW(cart(v, 0.25, 2)); }} />
          <Handle at={z} name="z" label="z" color={C.a} step={0.5} onMove={(v) => { stop(); setT(1); setZ(cart(v, 0.5, 4)); }} />
        </Plot>
      }>
      <Readout lines={[
        `$z=${cTex(z)}$, $\\;w=${cTex(w)}$, $\\;zw=${cTex(zw)}$`,
        `מתיחה: $|zw|=|z|\\cdot|w| \\approx ${fmt(Z.r)}\\cdot ${fmt(W.r)} \\approx ${fmt(abs(zw))}$`,
        zero || a === null ? 'כשאחד הגורמים הוא $0$ המכפלה $0$, ואין לה ארגומנט.' : `סיבוב: $${fmt(Z.deg, 1)}^\\circ + ${fmt(W.deg, 1)}^\\circ = ${fmt(Z.deg + W.deg, 1)}^\\circ$${Z.deg + W.deg >= 360 ? `, כלומר $${fmt(a, 1)}^\\circ$` : ''}`,
        'המשולש $O,1,z$ הופך למשולש $O,w,zw$: אותה צורה, מסובבת ומוגדלת.',
      ]} />
      <Controls>
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(0, 1, 1800))}>{playing ? 'עצרו' : 'כפלו את המישור ב־$w$'}</Btn></Row>
        <Slider k="progress" label="התקדמות הכפל" value={Math.round(t * 100)} min={0} max={100} onChange={(v) => { stop(); setT(v / 100); }} show={`${Math.round(t * 100)}\\%`} />
        <Check k="grid" label="הראו את הרשת אחרי הכפל" on={grid} set={setGrid} />
      </Controls>
      <Tasks items={[
        { ask: 'מצאו $w$ שמסובב כל מספר ב־$90^\\circ$ נגד כיוון השעון **בלי** למתוח.', ok: near(w.x, 0) && near(w.y, 1), why: '$w=i$: המודול שלו $1$ והארגומנט $90^\\circ$. זו גם הסיבה ש־$i\\cdot i=-1$: שני רבעי סיבוב הם חצי סיבוב.' },
        { ask: 'מבלי להזיז את $z$ לציר, הזיזו את $w$ עד ש־$zw$ יהיה ממשי **חיובי**.', ok: !zero && near(zw.y, 0) && zw.x > 0 && !near(z.y, 0), why: 'הסיבוב של $w$ חייב לבטל את הזווית של $z$: $\\arg w=-\\arg z$. לכן $w$ הוא על הקרן של $\\overline z$, ובפרט $z\\cdot\\overline z=|z|^2$.' },
        { ask: 'מצאו $w$ שמסובב ב־$180^\\circ$ ומקטין פי $2$.', ok: near(w.x, -0.5) && near(w.y, 0), why: '$w=-\\frac12=\\frac12\\,\\text{cis}\\,180^\\circ$. כפל במספר שלילי הוא סיבוב בחצי מעגל.' },
      ]} />
    </Sim>
  );
}
