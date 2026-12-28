import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from './talk';
import { boxReply, fixed, MONTHS, share, type BoxGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/TwoBoxes.json';

const wording = bindMoment(wordingData, 'sequences/TwoBoxes', ['fixed', 'close', 'share'], 3);

/** A fixed addition against a share of what is already there. */
export default function TwoBoxes() {
  const [guess, setGuess] = useState<BoxGuess | ''>(''); const [n, setN] = useState(0); const [seen, setSeen] = useState<number[]>([0]);
  const move = (v: number) => { setSeen((s) => join(s, passed(MONTHS, n, v))); setN(v); };
  const line = (f: (n: number) => number, col: string, dy: number, anchor: 'start' | 'end') => <>
    <Poly pts={Array.from({ length: n + 1 }, (_, i) => p(i, f(i)))} stroke={col} width={2} opacity={0.6} />
    {Array.from({ length: n }, (_, i) => <Dot key={i} at={p(i, f(i))} r={3.5} fill={col} />)}
    <Dot at={p(n, f(n))} r={6.5} fill={col} />{n > 0 && <Label at={p(n, f(n))} text={fmt(f(n), 0)} anchor={anchor} dx={anchor === 'end' ? -13 : 8} dy={dy} fill={col} size={17} />}</>;
  const lead = share(n) > fixed(n);
  return (
    <Sim name="TwoBoxes" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3, 17.6]} y={[-130, 1700]} aspect={0.85} xName="n" yName="" label={`הסכום בשתי הקופות אחרי ${n} חודשים`}>
          {line(fixed, C.c, lead ? 20 : -8, lead ? 'start' : 'end')}{line(share, C.b, lead ? 2 : 20, lead ? 'end' : 'start')}
        </Plot></>}>
      <Controls><Slider label="חודשים" value={n} min={0} max={15} onChange={move} /></Controls>
      <Live items={n ? [{ text: `בחודש הזה נוספו לראשונה $50$`, tone: C.c }, { text: `ולשנייה $${fmt(share(n) - share(n - 1), 0)}$`, tone: C.b, strong: true }] : [{ text: 'עוד לא נוסף כלום.' }]} />
      <Reply {...boxReply(guess, seen.includes(15))} />
      <Found caption={wording.caption} head={wording.headers} rows={MONTHS.map((m) => ({ key: String(m), seen: seen.includes(m), now: m === n, cells: [`$${m}$`, `$${fmt(fixed(m), 0)}$`, `$${fmt(share(m), 0)}$`] }))} />
    </Sim>
  );
}
