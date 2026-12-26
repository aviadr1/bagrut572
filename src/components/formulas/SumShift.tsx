import { useState } from 'react';
import { C, Label, Plot, Seg, px, usePlot } from '../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider } from '../../lib/plot/ui';
import { usePlay } from '../../lib/plot/hooks';
import { fmt, geoSumReal, p } from '../../lib/plot/math';

function Cell({ x, y, text, on, fade }: { x: number; y: number; text: string; on: boolean; fade: number }) {
  const { X, Y, ux, uy } = usePlot(); const color = on ? C.b : C.a;
  return <g opacity={fade}><rect x={px(X(x + 0.04))} y={px(Y(y + 0.84))} width={px(0.92 * ux)} height={px(0.84 * uy)} rx="4" fill={color} fillOpacity={on ? 0.35 : 0.16} stroke={color} strokeWidth="1.5" />
    <Label at={p(x + 0.5, y + 0.42)} text={text} anchor="middle" dx={0} dy={5} size={text.length > 4 ? 13 : 16} /></g>;
}
const pow = (q: number, k: number) => (q === 0.5 ? (k ? `1/${2 ** k}` : '1') : fmt(q ** k));
/** S and qS as two rows. Multiplying moves every term into the place of the next one, so the middle cancels. */
export default function SumShift({ initialQ = 3 }: { initialQ?: number }) {
  const [q, setQ] = useState(initialQ); const [n, setN] = useState(4); const [t, setT] = useState(0); const { play, stop } = usePlay(setT);
  const slide = Math.min(1, t), gone = Math.max(0, t - 1); const S = geoSumReal(1, q, n);
  const reset = (f: () => void) => () => { stop(); f(); setT(0); };
  return (
    <Sim name="SumShift" title="להזיז ולמחוק" ask="למעלה $S$, למטה אותה רשימה. נחשו: מה יקרה לשורה התחתונה כשנכפול אותה ב־$q$?"
      stage={<Plot x={[-0.1, n + 1.1]} y={[-0.35, 2.75]} aspect={3.1 / (n + 1.2)} axes={false} grid={false} label="שתי שורות של איברי הסדרה">
        {Array.from({ length: n }, (_, k) => <Cell key={`s${k}`} x={k} y={1.4} text={pow(q, k)} on={k === 0 && gone > 0} fade={k ? 1 - 0.88 * gone : 1} />)}
        {Array.from({ length: n }, (_, k) => <Cell key={`q${k}`} x={k + slide} y={0} text={pow(q, slide > 0.5 ? k + 1 : k)} on={k === n - 1 && gone > 0} fade={k < n - 1 ? 1 - 0.88 * gone : 1} />)}
        {gone > 0.5 && Array.from({ length: n - 1 }, (_, k) => <Seg key={k} a={p(k + 1.5, 0.95)} b={p(k + 1.5, 1.32)} stroke={C.muted} width={2} dash="3 4" />)}
      </Plot>}>
      <Readout lines={[
        t < 1 ? 'השורה התחתונה עדיין זהה לעליונה.' : t < 2 ? 'כל איבר הפך לאיבר שאחריו. נוצר רק מספר חדש אחד.' : `נשאר: $\\;qS-S=${fmt(q ** n, 4)}-1$`,
        t >= 2 && `$S=\\dfrac{${fmt(q ** n, 4)}-1}{${fmt(q)}-1}=${fmt(S, 4)}$`,
      ]} />
      <Controls>
        <Row><Btn primary onClick={() => play(0, 1, 900)}>כפלו ב־$q$</Btn><Btn onClick={() => play(1, 2, 900)}>מחקו זוגות שווים</Btn></Row>
        <Row label="$q$">{[3, 2, 0.5, -2].map((v) => <Btn key={v} on={v === q} onClick={reset(() => setQ(v))}>{`$${v === 0.5 ? '\\frac12' : v}$`}</Btn>)}</Row>
        <Slider label="מספר האיברים $n$" value={n} min={2} max={7} onChange={(v) => reset(() => setN(v))()} />
      </Controls>
    </Sim>
  );
}
