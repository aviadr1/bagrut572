import { useState } from 'react';
import { Arrow, C, Dot, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { clamp, eq, fmt, near, p, snap } from '../../lib/plot/math';
import { turnover } from '../../lib/plot/functions';

const TMAX = 20;
export default function GrowthDecay({ initialM = 80, initialRate = -20, initialT = 1, show = 'all', ...embed }: { show?: 'model' | 'halflife' | 'all'; initialM?: number; initialRate?: number; initialT?: number } & Embed) {
  const [m0, setM0] = useState(initialM); const [rate, setRate] = useState(initialRate); const [t, setT] = useState(initialT); const model = show === 'model'; const q = 1 + rate / 100; const M = (x: number) => m0 * q ** x; const T = turnover(q); const now = M(t); const up = q > 1;
  const top = useGlide(up ? Math.min(m0 * 8, M(TMAX)) * 1.12 : m0 * 1.18); const steps: number[] = []; if (T && !model) for (let x = t; x + T <= TMAX && steps.length < 6 && M(x) < top; x += T) steps.push(x);
  return (
    <Sim embed={{ ...(model ? { lines: [1, 2, 3] } : show === 'halflife' ? { lines: [2, 3, 4, 5] } : {}), ...embed }} name="GrowthDecay" title="גדילה ודעיכה" ask={model ? 'בכל יחידת זמן הכמות מוכפלת באותו מספר. מה קובע מאיפה הגרף מתחיל, ומה קובע את צורתו?' : up ? 'כמה זמן עובר עד שהכמות מוכפלת? האם זה תלוי ברגע שבו מתחילים למדוד?' : 'כמה זמן עובר עד שנשאר חצי? האם זה תלוי ברגע שבו מתחילים למדוד?'}
      stage={
        <Plot x={[-1, TMAX + 1]} y={[-top * 0.09, top]} aspect={0.78} label="גרף הכמות לפי הזמן" xName="t" yName="M">
          <Fn f={M} from={0} to={TMAX} stroke={C.a} width={3} />
          {T && steps.map((x, i) => { const a = p(x, M(x)); const c = p(x + T, M(x + T)); const k = up ? p(x + T, M(x)) : p(x, M(x + T)); const col = i % 2 ? C.d : C.b; return <g key={i}>{up ? <><Seg a={a} b={k} stroke={col} width={2} /><Arrow a={k} b={c} stroke={col} width={2.5} /></> : <><Arrow a={a} b={k} stroke={col} width={2.5} /><Seg a={k} b={c} stroke={col} width={2} /></>}<Dot at={c} r={4.5} fill={col} />
            {i < 3 && T > 1.6 && <Label at={p(x + T / 2, up ? M(x) : M(x + T))} text="T" anchor="middle" dx={0} dy={up ? 18 : -7} fill={col} size={15} />}</g>; })}
          <Seg a={p(t, 0)} b={p(t, now)} stroke={C.muted} dash="4 4" width={1.25} />
          <Handle at={p(0, m0)} name="M0" label="M_0" ldy={up ? -24 : -12} square r={7} color={C.a} step={5} onMove={(v) => setM0(clamp(snap(v.y, 5), 10, 100))} />
          <Handle at={p(t, now)} name="t" color={C.b} onMove={(v) => setT(clamp(snap(v.x, 0.1), 0, TMAX))} onArrow={(dx, dy) => setT(clamp(snap(t + (dx + dy) * 0.1, 0.1), 0, TMAX))} />
        </Plot>
      }>
      <Readout lines={[
        rate === 0 ? 'שינוי של $0\\%$: הכמות קבועה.' : `${up ? 'גדילה' : 'דעיכה'} של $${Math.abs(rate)}\\%$ בכל יחידת זמן: $\\;q=1${up ? '+' : '-'}${fmt(Math.abs(rate) / 100)}=${fmt(q)}$`, `$M(t)=${fmt(m0)}\\cdot ${fmt(q)}^{\\,t}$${rate && show === 'all' ? `$\\;=${fmt(m0)}\\,e^{kt}$, $\\;k=\\ln ${fmt(q)} ${eq(Math.log(q), 4)}$`.replace('$\\;=', ', או $M(t)=') : ''}`,
        `$M(${fmt(t)}) ${eq(now)}$, שהם $${fmt((now / m0) * 100, 1)}\\%$ מהכמות ההתחלתית`, T !== null && `$${fmt(q)}^{T}=${up ? '2' : '\\tfrac12'}$, ולכן $T=\\dfrac{\\ln ${up ? '2' : '0.5'}}{\\ln ${fmt(q)}} ${eq(T)}$`, T !== null && `כל מדרגה בציור: **אותו $T$**, וכל פעם הכמות ${up ? 'מוכפלת' : 'נחצית'}.`,
      ]} />
      <Controls>
        <Slider k="rate" label="שינוי באחוזים ליחידת זמן" value={rate} min={-50} max={50} onChange={setRate} show={`${rate > 0 ? '+' : ''}${rate}\\%`} /><Slider k="M0" label="כמות התחלתית $M_0$" value={m0} min={10} max={100} step={5} onChange={setM0} /><Slider k="t" label="הזמן $t$" value={t} min={0} max={TMAX} step={0.1} onChange={setT} show={fmt(t)} />
        <Row k="presets"><Btn onClick={() => setRate(-20)}>דעיכה $20\%$</Btn><Btn onClick={() => setRate(12)}>גדילה $12\%$</Btn></Row>
      </Controls>
      <Tasks key={show} items={model ? [
        { ask: 'הכמות נכפלת ב־$0.75$ בכל יחידת זמן. קבעו את אחוז השינוי המתאים.', ok: rate === -25, why: '$q=0.75=1-0.25$, ולכן זו דעיכה של $25\\%$. נשארים $75\\%$, אבל **השינוי** הוא $-25\\%$.' },
        { ask: 'שנו רק את $M_0$. האם $q$ משתנה? הביאו את הכמות ההתחלתית ל־$60$.', ok: m0 === 60, why: '$q$ לא השתנה: $M_0$ קובע את הגובה ב־$t=0$, ו־$q$ קובע פי כמה הכמות משתנה בכל יחידת זמן.' },
        { ask: 'כמות של $80$ קטנה ל־$40$ ביחידת זמן אחת, וממשיכה באותו קצב. הביאו את הנקודה אל הכמות ב־$t=2$.', ok: m0 === 80 && rate === -50 && near(t, 2), why: '$q=\\frac{40}{80}=0.5$, ולכן $M(2)=80\\cdot0.5^2=20$ ולא $0$. בכל פעם נחצה מה שנשאר.' },
      ] : [
        { ask: 'בדעיכה של $20\\%$: מצאו מתי נשאר **רבע** מהכמות (עד חצי אחוז).', ok: rate === -20 && Math.abs(now / m0 - 0.25) < 0.005, why: 'רבע הוא חצי של חצי, ולכן $t=2T\\approx6.2$. אפשר גם ישירות: $0.8^t=0.25$, $\\;t=\\frac{\\ln0.25}{\\ln0.8}$.' },
        { ask: 'מצאו אחוז **גדילה** שלם שמכפיל את הכמות בערך כל $10$ יחידות זמן.', ok: rate === 7, why: '$q^{10}=2$ נותן $q=2^{0.1}\\approx1.072$, כלומר כ־$7\\%$. לא $10\\%$: האחוזים מצטברים גם על התוספות.' },
        { ask: 'ירידה של $50\\%$ ואחריה עלייה של $50\\%$ לא מחזירות לכמות ההתחלתית. קבעו שינוי של $-50\\%$ ו־$t=1$, ובדקו באיזה $q$ צריך לכפול כדי לחזור.', ok: rate === -50 && near(t, 1), why: 'אחרי יחידה אחת נשאר $0.5M_0$, ולכן צריך $q=2$, כלומר עלייה של $100\\%$. בשינוי יחסי מכפילים, לא מחברים.' },
      ]} />
    </Sim>
  );
}
