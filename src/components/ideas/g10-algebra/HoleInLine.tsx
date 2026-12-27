import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { short } from './shapes';
import { bottom, holeReply, NEAR, quotient, top, type HoleGuess } from './06-fractions.story';

/** Moment 2: the reduced fraction agrees everywhere except at one point. */
export default function HoleInLine() {
  const [guess, setGuess] = useState<HoleGuess | ''>(''); const [x, setX] = useState(0.5); const [seen, setSeen] = useState<number[]>([]);
  const q = quotient(x); const go = (v: number) => { setSeen((s) => join(s, passed(NEAR, x, v))); setX(v); };
  return (
    <Sim name="HoleInLine" title="שבר שאחרי צמצום הוא ישר" ask="הזיזו את x, ועברו גם דרך 2."
      stage={<>
        <Guess ask="כמה שווה $\frac{x^2-4}{x-2}$ כאשר $x=2$?" value={guess} onChange={setGuess} options={[['four', '$4$'], ['zero', '$0$'], ['none', 'אין ערך']]} />
        <Plot x={[-1.2, 5]} y={[-1, 7.4]} aspect={0.9} label={q === null ? 'ב־2 אין לשבר ערך' : `כאשר x הוא ${x}, השבר שווה ${q}`}>
          <Fn f={(t) => t + 2} stroke={C.a} />{q !== null && <Seg a={p(x, 0)} b={p(x, q)} stroke={C.b} dash="4 4" />}
          {q !== null && <Dot at={p(x, q)} r={7} fill={C.b} />}{seen.includes(2) && <Dot at={p(2, 4)} r={7} fill={C.a} hollow />}
        </Plot></>}>
      <Controls><Slider label="$x$" value={x} min={0} max={4} step={0.5} onChange={go} /></Controls>
      <Live items={[{ text: `מונה: $${short(top(x))}$` }, { text: `מכנה: $${short(bottom(x))}$` }, { text: q === null ? 'אי אפשר לחלק' : `השבר: $${short(q)}$`, tone: C.b, strong: true }]} />
      <Reply {...holeReply(guess, seen.includes(2))} />
      <Found caption="המכנה והשבר" head={['$x$', 'מכנה', 'השבר']} rows={NEAR.map((n) => ({ key: String(n), seen: seen.includes(n), now: n === x, cells: [`$${n}$`, `$${short(bottom(n))}$`, quotient(n) === null ? 'אין' : `$${short(quotient(n)!)}$`] }))} />
    </Sim>
  );
}
