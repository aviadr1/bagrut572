import { useState } from 'react';
import { C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from './talk';
import { bounce, COUNTS, time, timeReply, type TimeGuess } from './03-infinite-sum.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/BounceTime.json';

const wording = bindMoment(wordingData, 'sequences/BounceTime', ['never', 'long', 'short'], 3);

const arc = (n: number) => { const s = time(n - 1), w = bounce(n); return Array.from({ length: 13 }, (_, i) => p(s + (w * i) / 12, w * w * 4 * (i / 12) * (1 - i / 12))); };
/** Moment 1: more and more bounces, and a time that is never passed. */
export default function BounceTime() {
  const [guess, setGuess] = useState<TimeGuess | ''>(''); const [n, setN] = useState(1); const [seen, setSeen] = useState<number[]>([1]); const t = time(n);
  const go = (v: number) => { setN(v); setSeen((s) => join(s, passed(COUNTS, 1, v))); }; const { play, stop } = usePlay((v) => go(Math.round(v)));
  const digits = n < 30 ? 2 : 4;
  return (
    <Sim name="BounceTime" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.5, 10.9]} y={[-0.3, 1.45]} aspect={0.62} xName="" yName="" grid={false} label={`${n} קפיצות, ${fmt(t, digits)} שניות`}>
          {Array.from({ length: n }, (_, i) => <Poly key={i} pts={arc(i + 1)} stroke={C.a} width={2.25} />)}
          <Dot at={p(t, 0)} r={6} fill={C.b} /><Label at={p(t, 0)} text={fmt(t, digits)} anchor="start" dx={8} dy={-12} fill={C.b} size={17} />
          <Label at={p(10.9, 0)} text="שניות" anchor="end" dx={-4} dy={-10} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls>
        <Slider label="מספר הקפיצות" value={n} min={1} max={40} onChange={(v) => { stop(); go(v); }} />
        <Row><Btn primary onClick={() => play(1, 40, 5000)}>הפילו את הכדור</Btn></Row>
      </Controls>
      <Live items={[{ text: `הקפיצה האחרונה: $${fmt(bounce(n), digits)}$`, tone: C.a }, { text: `עברו $${fmt(t, digits)}$ שניות`, tone: C.b, strong: true }]} />
      <Reply {...timeReply(guess, seen.includes(40))} />
      <Found caption={wording.caption} head={wording.headers} rows={COUNTS.map((c) => ({ key: String(c), seen: seen.includes(c), now: c === n, cells: [`$${c}$`, `$${fmt(bounce(c), c < 30 ? 2 : 4)}$`, `$${fmt(time(c), c < 30 ? 2 : 4)}$`] }))} />
    </Sim>
  );
}
