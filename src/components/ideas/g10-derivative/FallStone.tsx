import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Pick, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { fallen, fallReply, meanSpeed, STEPS, type FallGuess } from './01-rate-of-change.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/FallStone.json';

const wording = bindMoment(wordingData, 'g10-derivative/FallStone', ['ten', 'twenty', 'twentyfive'], 3);

/** Average speed of a falling stone over shorter and shorter measurements that start at t = 2. */
export default function FallStone() {
  const [guess, setGuess] = useState<FallGuess | ''>(''); const [id, setId] = useState('1'); const [seen, see] = useSeen<number>([1]); const h = Number(id); const m = meanSpeed(h); const t = 2 + h;
  return (
    <Sim name="FallStone" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.3, 3.4]} y={[-5, 52]} aspect={0.85} xName="t" yName="" label={`המרחק שהאבן נפלה לפי הזמן, וישר דרך הזמנים 2 ו־${fmt(t)}`}>
          <Seg a={p(0, fallen(2) - 2 * m)} b={p(3.4, fallen(2) + 1.4 * m)} stroke={C.b} width={2.25} />
          <Fn f={fallen} from={0} stroke={C.a} />
          {h > 0.3 && <><Seg a={p(2, 20)} b={p(t, 20)} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={p(t, 20)} b={p(t, fallen(t))} stroke={C.muted} width={1.5} dash="4 4" /></>}
          <Dot at={p(t, fallen(t))} r={6} fill={C.b} /><Dot at={p(2, 20)} r={6.5} fill={C.c} />
          <Label at={p(2, 20)} text="t=2" dx={12} dy={22} fill={C.c} />
        </Plot></>}>
      <Pick label="זמן המדידה:" value={id} onChange={(v) => { setId(v); see(Number(v)); }} options={STEPS.map((s) => [String(s), `$${s}$`] as const)} />
      <Live items={[{ text: `מ־$2$ עד $${fmt(t)}$ שניות` }, { text: `עברה $${fmt(fallen(t) - 20, 4)}$ מ׳` }, { text: `מהירות ממוצעת $${fmt(m)}$`, tone: C.b, strong: true }]} />
      <Reply {...fallReply(guess, seen.includes(0.01))} />
      <Found caption={wording.caption} head={wording.headers} rows={STEPS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === h, cells: [`$${s}$`, `$${fmt(fallen(2 + s) - 20, 4)}$`, `$${fmt(meanSpeed(s))}$`] }))} />
    </Sim>
  );
}
