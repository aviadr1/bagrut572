import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { brake, FREE, react, SPEEDS, stop, stopReply, type StopGuess } from './05-inequalities.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/StopSpeed.json';

const wording = bindMoment(wordingData, 'g10-algebra/StopSpeed', ['80', '130', '160'], 3);

/** Moment 1: one part of the way doubles, the other grows four times. */
export default function StopSpeed() {
  const [guess, setGuess] = useState<StopGuess | ''>(''); const [v, setV] = useState(20); const [seen, setSeen] = useState<number[]>([]);
  const go = (n: number) => { setSeen((s) => join(s, passed(SPEEDS, v, n))); setV(n); };
  return (
    <Sim name="StopSpeed" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-8, 112]} y={[-14, 142]} aspect={0.85} xName="v" yName="m" label={`במהירות ${v} דרך העצירה היא ${stop(v)} מטר`}>
          <Seg a={p(0, FREE)} b={p(112, FREE)} stroke={C.muted} dash="6 5" /><Seg a={p(0, 0)} b={p(50, 0)} stroke={C.c} width={8} opacity={0.6} />
          <Fn f={stop} from={0} stroke={C.fg} />
          <Seg a={p(v, 0)} b={p(v, react(v))} stroke={C.a} width={6} /><Seg a={p(v, react(v))} b={p(v, stop(v))} stroke={C.b} width={6} />
          <Dot at={p(v, stop(v))} r={6} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="מהירות בקמ״ש" value={v} min={0} max={100} step={10} onChange={go} /></Controls>
      <Live items={[{ text: `עד הבלם: $${react(v)}$`, tone: C.a }, { text: `בלימה: $${brake(v)}$`, tone: C.b }, { text: `יחד $${stop(v)}$ מטר`, strong: true }]} />
      <Reply {...stopReply(guess, seen.includes(100))} />
      <Found caption={wording.caption} head={wording.headers} rows={SPEEDS.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === v, cells: [`$${q}$`, `$${react(q)}+${brake(q)}$`, `$${stop(q)}$`] }))} />
    </Sim>
  );
}
