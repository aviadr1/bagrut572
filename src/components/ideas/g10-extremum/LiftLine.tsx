import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { bowl, LIFTS, line, POSTS, room, touchReply, type TouchGuess } from './03-on-graphs.story';

const TONES = [C.b, C.c, C.d];
/** Lifting a line shortens every vertical segment by the same amount, so the shortest one vanishes first. */
export default function LiftLine() {
  const [guess, setGuess] = useState<TouchGuess | ''>(''); const [k, setK] = useState(0); const [seen, see] = useSeen<number>([0]);
  return (
    <Sim name="LiftLine" title="ישר שעולה אל פרבולה" ask="הרימו את הישר בלי לשנות את השיפוע, ועקבו אחרי שלושת הקטעים האנכיים."
      stage={<>
        <Guess ask="מרימים את הישר $y=2x$ לאט אל הפרבולה $y=x^2+3$. איפה הוא ייגע בה לראשונה?" value={guess} onChange={setGuess} options={[['low', 'בתחתית הפרבולה'], ['short', 'איפה שהקטע הכי קצר'], ['both', 'בשתי נקודות יחד']]} />
        <Plot x={[-2.2, 3.6]} y={[-3, 11]} aspect={0.95} label={`פרבולה וישר שהורם ב־${fmt(k)}`}>
          <Fn f={bowl} stroke={C.a} /><Fn f={(x) => line(x, 0)} stroke={C.muted} width={1.5} dash="4 5" /><Fn f={(x) => line(x, k)} stroke={C.fg} width={2.5} />
          {POSTS.map((x, i) => <Seg key={x} a={p(x, line(x, k))} b={p(x, bowl(x))} stroke={TONES[i]} width={4} />)}
          {POSTS.map((x, i) => <Dot key={x} at={p(x, bowl(x))} r={5} fill={TONES[i]} />)}
        </Plot></>}>
      <Controls><Slider label="כמה הרמנו" value={k} min={0} max={2} step={0.25} show={fmt(k)} onChange={(v) => { setK(v); see(v); }} /></Controls>
      <Live items={POSTS.map((x, i) => ({ text: `ב־$x=${x}$: $${fmt(room(x, k))}$`, tone: TONES[i], strong: i === 1 }))} />
      <Reply {...touchReply(guess, seen.includes(2))} />
      <Found caption="אורכי הקטעים לכל הרמה" head={['הרמנו', '$x=0$', '$x=1$', '$x=2$']} rows={LIFTS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === k, cells: [`$${v}$`, ...POSTS.map((x) => `$${fmt(room(x, v))}$`)] }))} />
    </Sim>
  );
}
