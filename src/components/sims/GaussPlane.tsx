import { useState } from 'react';
import { Arc, C, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { abs, argDeg, cEq, clamp, conj, cTex, eq, fmt, inv, near, p, scale, snap, type P } from '../../lib/plot/math';

const O = p(0, 0);
/** Exact modulus: whole number, sqrt, or decimal. */
const modTex = (z: P) => { const m = z.x * z.x + z.y * z.y; const r = Math.sqrt(m); return near(r, Math.round(r)) ? `= ${Math.round(r)}` : `=\\sqrt{${fmt(m)}} ${eq(r)}`; };
const par = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n));
const quad = (z: P) => (near(z.x, 0) || near(z.y, 0) ? 'על ציר' : z.x > 0 ? (z.y > 0 ? 'ברביע הראשון' : 'ברביע הרביעי') : z.y > 0 ? 'ברביע השני' : 'ברביע השלישי');

export default function GaussPlane({ initialZ = p(3, 2), showConj = true, showNeg = false, showInv = false, show = 'all', ...embed }: { show?: 'algebraic' | 'all'; initialZ?: P; showConj?: boolean; showNeg?: boolean; showInv?: boolean } & Embed) {
  const [z, setZ] = useState(initialZ); const [on, setOn] = useState({ conj: showConj, neg: showNeg, inv: showInv }); const [fine, setFine] = useState(false);
  const simple = show === 'algebraic'; const st = fine ? 0.1 : 0.5; const r = abs(z); const t = argDeg(z); const iz = inv(z); const M = 5.4; const naive = z.x !== 0 ? (Math.atan(z.y / z.x) * 180) / Math.PI : null;
  const others: [boolean, P | null, string, string][] = [[on.conj, conj(z), '\\bar{z}', C.b], [on.neg, scale(z, -1), '\u2212z', C.d], [on.inv, iz, '1/z', C.c]];
  return (
    <Sim embed={{ ...(simple ? { lines: [1, 5, 6, 7] } : {}), ...embed }} name="GaussPlane" title="מישור גאוס" ask={simple ? 'כל מספר $a+bi$ הוא נקודה: $a$ צעדים ימינה ו־$b$ צעדים למעלה. גררו את $z$ וראו איך $a$ ו־$b$ משתנים.' : 'אותה נקודה, שני תיאורים: צעדים על הצירים ($a+bi$), או מרחק וכיוון ($r\\,\\text{cis}\\,\\theta$). גררו את $z$ והשוו.'}
      stage={
        <Plot x={[-M, M]} label="המספר z במישור גאוס" xName="Re" yName="Im">
          {!simple && <Ring at={O} r={r} stroke={C.a} width={1} dash="3 5" />}
          {on.inv && !simple && <Ring at={O} r={1} stroke={C.c} dash="4 4" />}
          <Poly pts={[O, p(z.x, 0), z]} close stroke="none" width={0} fill={C.a} fillOpacity={0.09} />
          <Seg a={O} b={p(z.x, 0)} stroke={C.d} width={4} /><Seg a={p(z.x, 0)} b={z} stroke={C.e} width={4} />
          {on.conj && <Seg a={z} b={conj(z)} stroke={C.b} width={1.5} dash="4 4" />}{on.neg && <Seg a={z} b={scale(z, -1)} stroke={C.d} width={1.5} dash="4 4" />}
          {!simple && <Seg a={O} b={z} stroke={C.a} width={3} />}
          {!simple && t !== null && t > 0 && <><Arc at={O} rpx={30} a={0} b={t} stroke={C.fg} width={2} /><Label at={O} text="θ" dx={42 * Math.cos((t * Math.PI) / 360) - 4} dy={-42 * Math.sin((t * Math.PI) / 360) + 5} size={15} /></>}
          {!simple && r > 1.2 && <Label at={scale(z, 0.55)} text="r" dx={z.x * z.y > 0 ? -14 : 8} dy={-6} fill={C.a} />}
          {Math.abs(z.x) >= 0.8 && <Label at={p(z.x / 2, 0)} text="a" dx={-4} dy={z.y >= 0 ? 32 : -8} fill={C.d} />}{Math.abs(z.y) >= 0.8 && <Label at={p(z.x, z.y / 2)} text="b" dx={z.x >= 0 ? 8 : -8} anchor={z.x >= 0 ? 'start' : 'end'} dy={5} fill={C.e} />}
          {others.map(([v, q, name, col]) => v && q && <g key={name}>{name === '1/z' && <Seg a={O} b={q} stroke={col} width={2.5} />}<Dot at={q} r={6} fill={col} /><Label at={q} text={name} fill={col} dx={q.x < 0 ? -11 : 11} anchor={q.x < 0 ? 'end' : 'start'} dy={q.y < 0 ? 18 : -8} size={17} /></g>)}
          <Handle at={z} name="z" label="z" color={C.a} step={st} valueText={`חלק ממשי ${z.x}, חלק מדומה ${z.y}`} onMove={(v) => setZ(p(clamp(snap(v.x, st), -5, 5), clamp(snap(v.y, st), -5, 5)))} />
        </Plot>
      }>
      <Readout lines={[
        `$z=${cTex(z)}$, $\\;\\text{Re}(z)=${fmt(z.x)}$, $\\;\\text{Im}(z)=${fmt(z.y)}$`,
        `$r=|z|=\\sqrt{a^2+b^2} ${modTex(z)}$`,
        t === null ? '$z=0$: המודול הוא $0$ ואין ארגומנט, כי אין כיוון.' : `$z ${near(t, Math.round(t)) && near(r, Math.round(r)) ? '=' : '\\approx'} ${fmt(r)}\\,\\text{cis}\\,${fmt(t, 1)}^\\circ$ (${quad(z)})`,
        t !== null && naive !== null && z.x < 0 && `זהירות: המחשבון נותן $\\tan^{-1}\\frac{b}{a}\\approx ${fmt(naive, 1)}^\\circ$, אבל $z$ ${quad(z)}, ולכן מוסיפים $180^\\circ$.`,
        on.conj && `$\\overline z=${cTex(conj(z))}$, $\\;z\\cdot\\overline z=${par(z.x)}^2+${par(z.y)}^2=${fmt(r * r)}${simple ? '' : '=|z|^2'}$`,
        on.neg && `$-z=${cTex(scale(z, -1))}$${simple ? ': שני הסימנים מתהפכים.' : ': סיבוב ב־$180^\\circ$, אותו מודול.'}`,
        on.inv && (iz && simple ? `$\\frac1z=\\frac{\\overline z}{z\\cdot\\overline z} ${cEq(iz)}$` : iz ? `$\\frac1z=\\frac{\\overline z}{|z|^2} ${cEq(iz)}$: אותו כיוון כמו $\\overline z$, מודול $\\frac1r$.` : 'ל־$0$ אין הופכי.'),
      ]} />
      <Controls>
        <Check k="conj" label="הצמוד $\overline z$" on={on.conj} set={(v) => setOn({ ...on, conj: v })} />
        <Check k="neg" label="הנגדי $-z$" on={on.neg} set={(v) => setOn({ ...on, neg: v })} />
        <Check k="inv" label="ההופכי $\frac1z$" on={on.inv} set={(v) => setOn({ ...on, inv: v })} />
        <Row k="fine"><Btn on={fine} onClick={() => setFine(!fine)}>תנועה עדינה</Btn></Row>
      </Controls>
      <Tasks key={show} items={simple ? [
        { ask: 'מצאו $z$ שהוא מדומה טהור, עם חלק מדומה שלילי.', ok: near(z.x, 0) && z.y < 0, why: 'החלק הממשי הוא $0$, ולכן $z=bi$ נמצא על הציר האנכי, ומתחת לראשית כי $b<0$.' },
        { ask: 'מצאו $z\\ne0$ ששווה לצמוד של עצמו.', ok: near(z.y, 0) && !near(z.x, 0), why: '$a+bi=a-bi$ רק כש־$b=0$. מספר שווה לצמוד שלו בדיוק כשהוא ממשי.' },
        { ask: 'מצאו $z$ שאינו על הצירים, עם $z\\cdot\\overline z=25$.', ok: near(r, 5) && !near(z.x, 0) && !near(z.y, 0), why: '$z\\cdot\\overline z=a^2+b^2=25$, למשל $3+4i$ או $-4+3i$. המכפלה תמיד ממשית.' },
      ] : [
        { ask: 'מצאו $z$ שאינו על הצירים, עם $|z|=5$.', ok: near(r, 5) && !near(z.x, 0) && !near(z.y, 0), why: 'צריך $a^2+b^2=25$, למשל $3+4i$ או $-4+3i$. כל המספרים עם $|z|=5$ נמצאים על מעגל ברדיוס $5$.' },
        { ask: 'מצאו $z$ עם $\\arg z=225^\\circ$.', ok: t !== null && near(t, 225), why: 'ברביע השלישי, עם $a=b<0$. המחשבון היה נותן $45^\\circ$: השבר $\\frac ba$ חיובי גם כאן, ולכן בודקים רביע.' },
        { ask: 'הדליקו את $\\frac1z$. מצאו $z$ שעבורו $\\frac1z=\\overline z$.', ok: on.inv && near(r, 1), why: '$\\frac1z=\\frac{\\overline z}{|z|^2}$, ולכן השוויון מתקיים בדיוק כש־$|z|=1$: על מעגל היחידה ההופכי הוא הצמוד.' },
      ]} />
    </Sim>
  );
}
