import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { LENGTHS, swing, swingReply, type SwingGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/PendulumSwing.json';

const wording = bindMoment(wordingData, 'g10-roots/PendulumSwing', ['two', 'three', 'four'], 2);

const bob = (x: number, length: number, t: number) => { const a = 0.24 * Math.cos((2 * Math.PI * t) / swing(length)); return p(x + length * Math.sin(a), -length * Math.cos(a)); };
/** How long must a pendulum be to swing twice as slowly? */
export default function PendulumSwing() {
  const [guess, setGuess] = useState<SwingGuess | ''>(''); const [len, setLen] = useState(1); const [seen, see] = useSeen<number>([1]); const [t, setT] = useState(0); const { play, playing } = usePlay(setT);
  const go = (v: number) => { setLen(v); see(v); };
  const a = bob(-1.3, 1, t); const b = bob(1.3, len, t);
  return (
    <Sim name="PendulumSwing" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-3, 3]} y={[-4.6, 0.4]} aspect={0.8} axes={false} grid={false} label={`שתי מטוטלות. האחת באורך 1 מטר, השנייה באורך ${fmt(len)} מטר`}>
          <Seg a={p(-2.2, 0)} b={p(2.2, 0)} stroke={C.muted} width={3} />
          <Seg a={p(-1.3, 0)} b={a} stroke={C.muted} /><Dot at={a} r={9} fill={C.muted} />
          <Seg a={p(1.3, 0)} b={b} stroke={C.a} /><Dot at={b} r={9} fill={C.a} />
          <Label at={p(-1.3, -1)} text="1 m" anchor="middle" dx={0} dy={34} fill={C.muted} />
          <Label at={p(1.3, -len)} text={`${fmt(len)} m`} anchor="end" dx={-34} dy={0} fill={C.a} />
        </Plot></>}>
      <Controls>
        <Slider label="אורך החוט במטרים" value={len} min={0.25} max={4} step={0.25} show={fmt(len)} onChange={go} />
        <Row><Btn primary onClick={() => play(0, 4, 4000)}>{playing ? 'מתנדנד' : 'נדנדו 4 שניות'}</Btn></Row>
      </Controls>
      <Live items={[{ text: `אורך $${fmt(len)}$ מטר`, tone: C.a }, { text: `הלוך חזור: $${fmt(swing(len))}$ שניות`, strong: true }]} />
      <Reply {...swingReply(guess, seen.includes(4))} />
      <Found caption={wording.caption} head={wording.headers} rows={LENGTHS.map((l) => ({ key: String(l), cells: [`$${l}$`, `$${fmt(swing(l))}$`], seen: seen.includes(l), now: l === len }))} />
    </Sim>
  );
}
