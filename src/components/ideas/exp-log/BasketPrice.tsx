import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { basket, basketReply, RATES, type BasketGuess } from './05-derivative-graphs.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/BasketPrice.json';

const wording = bindMoment(wordingData, 'exp-log/BasketPrice', ['down', 'half', 'up'], 3);

/** Inflation is the rate; the price goes on rising while the rate falls. */
export default function BasketPrice() {
  const [guess, setGuess] = useState<BasketGuess | ''>(''); const [r, setR] = useState(10); const [seen, see] = useSeen<number>([10]); const go = (v: number) => { setR(v); see(v); };
  const now = basket(r); const bars = [[0, 100], [1, 110], [2, now]] as const; const top = (v: number) => v / 128;
  return (
    <Sim name="BasketPrice" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.65, 2.65]} y={[-0.16, 1.12]} aspect={0.62} axes={false} grid={false} label={`מחיר הסל: 100, 110, ואחרי אינפלציה של ${r} אחוזים ${fmt(now)}`}>
          <Seg a={p(-0.6, 0)} b={p(2.6, 0)} stroke={C.axis} width={1.5} />
          <Seg a={p(0.7, top(110))} b={p(2.6, top(110))} stroke={C.muted} width={1.25} dash="5 5" />
          {bars.map(([x, v]) => <Poly key={x} close pts={[p(x - 0.3, 0), p(x + 0.3, 0), p(x + 0.3, top(v)), p(x - 0.3, top(v))]} stroke={x === 2 ? C.b : C.a} fill={x === 2 ? C.b : C.a} fillOpacity={0.35} />)}
          {bars.map(([x, v]) => <Label key={`v${x}`} at={p(x, top(v))} text={fmt(v)} anchor="middle" dx={0} dy={-9} fill={x === 2 ? C.b : C.a} size={17} />)}
          {['בהתחלה', 'אחרי שנה', 'אחרי שנתיים'].map((t, i) => <Label key={t} at={p(i, 0)} text={t} anchor="middle" dx={0} dy={20} fill={C.muted} size={15} />)}
        </Plot></>}>
      <Controls><Slider label="אינפלציה בשנה השנייה" value={r} min={-5} max={10} show={`${r}\\%`} onChange={go} /></Controls>
      <Live items={[{ text: `קצב $${r}\\%$` }, { text: `מחיר $${fmt(now)}$`, tone: C.b, strong: true }, { text: r > 0 ? 'עדיין מתייקר' : r === 0 ? 'לא משתנה' : 'מוזל' }]} />
      <Reply {...basketReply(guess, seen.includes(5))} />
      <Found caption={wording.caption} head={wording.headers} rows={RATES.map((v) => ({ key: String(v), cells: [`$${v}\\%$`, `$${fmt(basket(v))}$`, `$${v > 0 ? '+' : ''}${fmt(basket(v) - 110)}$`], seen: seen.includes(v), now: v === r }))} />
    </Sim>
  );
}
