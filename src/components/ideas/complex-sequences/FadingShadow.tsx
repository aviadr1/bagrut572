import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from '../sequences/talk';
import { fade, LAPS, lapReply, R, SHRINK, TURN, type LapGuess } from './01-spirals.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/FadingShadow.json';

const wording = bindMoment(wordingData, 'complex-sequences/FadingShadow', ['minus', 'ratio', 'half'], 3);

/** Moment 2: the shadow of a shrinking spiral, against time. */
export default function FadingShadow() {
  const [guess, setGuess] = useState<LapGuess | ''>(''); const [n, setN] = useState(12); const [seen, setSeen] = useState<number[]>([0, 12]); const done = seen.includes(24);
  const move = (v: number) => { setSeen((s) => join(s, passed(LAPS, n, v))); setN(v); }; const env = (t: number) => R * SHRINK ** t;
  return (
    <Sim name="FadingShadow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-4.5, 38]} y={[-11, 12]} aspect={0.75} xName="n" yName="Re" label={`הצל אחרי ${n} צעדים: ${fmt(fade(n), 1)}`}>
          {done && <><Fn f={env} from={0} to={36} stroke={C.b} width={1.75} dash="6 5" /><Fn f={(t) => -env(t)} from={0} to={36} stroke={C.b} width={1.75} dash="6 5" /></>}
          <Poly pts={Array.from({ length: n + 1 }, (_, k) => p(k, fade(k)))} stroke={C.a} width={1.5} opacity={0.6} />
          {Array.from({ length: n + 1 }, (_, k) => <Dot key={k} at={p(k, fade(k))} r={k % 12 ? 3.5 : 6} fill={k % 12 ? C.a : C.b} />)}
          {n > 0 && <Label at={p(n, fade(n))} text={fmt(fade(n), 1)} anchor="middle" dx={0} dy={fade(n) < 0 ? 24 : -13} fill={n % 12 ? C.a : C.b} size={17} />}
        </Plot></>}>
      <Controls><Slider label="צעדים" value={n} min={0} max={36} onChange={move} /></Controls>
      <Live items={[{ text: `המרחק מהמרכז $${fmt(env(n), 1)}$`, tone: C.b, strong: true }, { text: `הזווית $${TURN * n}^\\circ$` }]} />
      <Reply {...lapReply(guess, done)} />
      <Found caption={wording.caption} head={wording.headers} rows={LAPS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === n, cells: [`$${k / 12}$`, `$${fmt(fade(k))}$`, k && done ? `פי $${fmt(fade(k) / fade(k - 12))}$` : ''] }))} />
    </Sim>
  );
}
