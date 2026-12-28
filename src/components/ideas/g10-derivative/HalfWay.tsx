import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { FEET, foot, footReply, type FootGuess } from './03-tangent.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/HalfWay.json';

const wording = bindMoment(wordingData, 'g10-derivative/HalfWay', ['zero', 'two', 'three'], 2);

/** The tangent of x^2 always meets the x axis half way to the touching point. */
export default function HalfWay() {
  const [guess, setGuess] = useState<FootGuess | ''>(''); const [a, setA] = useState(3); const [seen, see] = useSeen<number>([3]); const b = foot(a);
  return (
    <Sim name="HalfWay" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.8, 4.8]} y={[-3, 19]} aspect={0.8} yName="" label={`פרבולה ומשיק ב־${fmt(a)}, שחותך את ציר x ב־${fmt(b)}`}>
          <Seg a={p(a, 0)} b={p(a, a * a)} stroke={C.muted} width={1.5} dash="4 4" />
          <Seg a={p(b - 3 / (2 * a), -3)} b={p(a + 0.7, a * a + 1.4 * a)} stroke={C.b} width={2.25} /><Fn f={(x) => x * x} stroke={C.a} />
          <Dot at={p(a, a * a)} r={6.5} fill={C.c} /><Dot at={p(b, 0)} r={6} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="נקודת ההשקה $a$" value={a} min={0.5} max={4} step={0.5} show={fmt(a)} onChange={(v) => { const s = snap(v, 0.5); setA(s); see(s); }} /></Controls>
      <Live items={[{ text: `גובה $${fmt(a * a)}$` }, { text: `שיפוע $${fmt(2 * a)}$` }, { text: `חיתוך ב־$${fmt(b)}$`, tone: C.b, strong: true }]} />
      <Reply {...footReply(guess, seen.includes(4) && seen.length > 1)} />
      <Found caption={wording.caption} head={wording.headers} rows={FEET.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === a, cells: [`$${s}$`, `$${fmt(foot(s))}$`] }))} />
    </Sim>
  );
}
