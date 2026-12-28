import { useState } from 'react';
import { C, Plot, usePlot } from '../../../lib/plot/Plot';
import { Check, Controls, Sim, Slider } from '../../../lib/plot/ui';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { chance, people, RATES, testReply, type TestGuess } from './03-conditional.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/PositiveOnly.json';

const wording = bindMoment(wordingData, 'g10-probability/PositiveOnly', ['high', 'half', 'low'], 3);

/** Dots number `from` to `to` of a thousand, in columns of 25, as one path. */
function Dots({ from, to, tone, faint, big }: { from: number; to: number; tone: string; faint?: boolean; big?: boolean }) {
  const { X, Y, ux } = usePlot(); if (to <= from) return null;
  const d = Array.from({ length: to - from }, (_, i) => { const k = from + i; return `M${X(Math.floor(k / 25) + 0.5).toFixed(1)} ${Y(24.5 - (k % 25)).toFixed(1)}h0`; }).join('');
  return <path d={d} stroke={tone} strokeWidth={(ux * (big ? 0.85 : 0.6)).toFixed(1)} strokeLinecap="round" fill="none" opacity={faint ? 0.1 : 1} />;
}
/** A thousand people take a test. Keeping only the positive answers changes the whole. */
export default function PositiveOnly() {
  const [guess, setGuess] = useState<TestGuess | ''>(''); const [i, setI] = useState(0); const [keep, setKeep] = useState(false); const [seen, see] = useSeen<number>([]);
  const r = RATES[i]!, v = people(r);
  return (
    <Sim name="PositiveOnly" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.3, 40.3]} y={[-0.3, 25.3]} aspect={0.63} axes={false} grid={false} label={`${v.sick} חולים, מהם ${v.hit} קיבלו תשובה חיובית. ${1000 - v.sick} בריאים, מהם ${v.alarm} קיבלו תשובה חיובית`}>
          <Dots from={0} to={v.hit} tone={C.b} big /><Dots from={v.hit} to={v.sick} tone={C.d} faint={keep} big />
          <Dots from={v.sick} to={v.sick + v.alarm} tone={C.a} big /><Dots from={v.sick + v.alarm} to={1000} tone={C.muted} faint={keep} />
        </Plot></>}>
      <Live items={[{ text: `חולים, חיובי: $${v.hit}$`, tone: C.b, strong: true }, { text: `חולים, שלילי: $${v.miss}$`, tone: C.d }, { text: `בריאים, חיובי: $${v.alarm}$`, tone: C.a, strong: true }, { text: `בריאים, שלילי: $${v.clear}$` }]} />
      <Controls>
        <Check label="להשאיר רק תשובות חיוביות" on={keep} set={(on) => { setKeep(on); if (on) see(r); }} />
        <Slider label="כמה מהנבדקים חולים" value={i} min={0} max={RATES.length - 1} show={`${r}\\%`} onChange={(k) => { setI(k); if (keep) see(RATES[k]!); }} />
      </Controls>
      <Reply {...testReply(guess, seen.includes(1))} />
      <Found caption={wording.caption} head={wording.headers} rows={RATES.map((x) => { const q = people(x); return { key: String(x), cells: [`$${x}\\%$`, `$${q.positive}$`, `$${chance(x)}\\%$`], seen: seen.includes(x), now: x === r }; })} />
    </Sim>
  );
}
