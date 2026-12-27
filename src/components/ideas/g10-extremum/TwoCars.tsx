import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { carReply, gap, racer, racerSpeed, steady, TIMES, type CarGuess } from './03-on-graphs.story';

const Tangent = ({ t, y, m, c }: { t: number; y: number; m: number; c: string }) => <Seg a={p(t - 0.45, y - 0.45 * m)} b={p(t + 0.45, y + 0.45 * m)} stroke={c} width={5} opacity={0.45} />;
/** The gap between two cars grows while the one in front is faster, and is largest when the speeds are equal. */
export default function TwoCars() {
  const [guess, setGuess] = useState<CarGuess | ''>(''); const [t, setT] = useState(0.4); const [seen, see] = useSeen<number>([0.4]);
  return (
    <Sim name="TwoCars" title="מרדף של מכוניות צעצוע" ask="הזיזו את הזמן. הקטע המקווקו הוא הפער בין המכוניות."
      stage={<>
        <Guess ask="שתי מכוניות יוצאות יחד. הראשונה נוסעת במהירות קבועה. השנייה מתחילה לאט, מאיצה, ומשיגה אותה אחרי בערך $3.5$ שניות. מתי הפער ביניהן הגדול ביותר?" value={guess} onChange={setGuess} options={[['half', 'באמצע הזמן'], ['equal', 'כשהמהירויות שוות'], ['late', 'סמוך לפגישה']]} />
        <Plot x={[-0.35, 3.8]} y={[-5, 47]} aspect={0.95} xName="t" yName="" label={`המרחקים של שתי המכוניות לפי הזמן, הפער ברגע ${fmt(t)} הוא ${fmt(gap(t))}`}>
          <Fn f={steady} from={0} stroke={C.a} /><Fn f={racer} from={0} stroke={C.c} />
          <Tangent t={t} y={steady(t)} m={12} c={C.a} /><Tangent t={t} y={racer(t)} m={racerSpeed(t)} c={C.c} />
          <Seg a={p(t, racer(t))} b={p(t, steady(t))} stroke={C.b} width={3} dash="6 4" />
          <Dot at={p(t, steady(t))} r={6} fill={C.a} /><Dot at={p(t, racer(t))} r={6} fill={C.c} />
        </Plot></>}>
      <Controls><Slider label="הזמן $t$" value={t} min={0} max={3.2} step={0.1} show={fmt(t)} onChange={(v) => { const n = snap(v, 0.1); setT(n); see(n); }} /></Controls>
      <Live items={[{ text: `פער $${fmt(gap(t))}$ ס״מ`, tone: C.b, strong: true }, { text: 'מהירות ראשונה $12$', tone: C.a }, { text: `מהירות שנייה $${fmt(racerSpeed(t))}$`, tone: C.c }]} />
      <Reply {...carReply(guess, seen.some((v) => v >= 1.5 && v <= 2) && seen.some((v) => v >= 3))} />
      <Found caption="הפער והמהירות בכל רגע" head={['$t$', 'פער', 'מהירות שנייה']} rows={TIMES.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === t, cells: [`$${v}$`, `$${fmt(gap(v))}$`, `$${fmt(racerSpeed(v))}$`] }))} />
    </Sim>
  );
}
