import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { AGAIN, again, againReply, cube, type AgainGuess } from './03-tangent.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/SecondMeeting.json';

const wording = bindMoment(wordingData, 'g10-derivative/SecondMeeting', ['never', 'one', 'two'], 2);

/** The tangent of x^3 at a meets the graph again at -2a. */
export default function SecondMeeting() {
  const [guess, setGuess] = useState<AgainGuess | ''>(''); const [a, setA] = useState(0.75); const [seen, see] = useSeen<number>([]); const b = again(a), t = (x: number) => 3 * a * a * (x - a) + a ** 3;
  const cut = (y: number) => a + (y - a ** 3) / (3 * a * a); const lo = Math.max(-3.4, cut(-32)), hi = Math.min(2.6, cut(12));
  return (
    <Sim name="SecondMeeting" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3.4, 2.6]} y={[-32, 12]} aspect={0.85} yName="" label={`הגרף של x בשלישית והמשיק ב־${fmt(a)}, שפוגש אותו שוב ב־${fmt(b)}`}>
          <Seg a={p(lo, t(lo))} b={p(hi, t(hi))} stroke={C.b} width={2.25} /><Fn f={cube} stroke={C.a} />
          <Dot at={p(a, cube(a))} r={6.5} fill={C.c} /><Dot at={p(b, cube(b))} r={6.5} fill={C.d} />
        </Plot></>}>
      <Controls><Slider label="נקודת ההשקה $a$" value={a} min={0.5} max={1.5} step={0.25} show={fmt(a)} onChange={(v) => { const s = snap(v, 0.25); setA(s); see(s); }} /></Controls>
      <Live items={[{ text: `השקה ב־$${fmt(a)}$`, tone: C.c }, { text: `פגישה נוספת ב־$${fmt(b)}$`, tone: C.d, strong: true }]} />
      <Reply {...againReply(guess, AGAIN.every((s) => seen.includes(s)))} />
      <Found caption={wording.caption} head={wording.headers} rows={AGAIN.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === a, cells: [`$${s}$`, `$${fmt(again(s))}$`] }))} />
    </Sim>
  );
}
