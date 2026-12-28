import { useState } from 'react';
import { C, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { SHIFTS, sumLen, waveReply, type WaveGuess } from './03-polar-form.story';
import { join, passed } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/WavePair.json';

const wording = bindMoment(wordingData, 'complex/WavePair', ['two', 'one', 'zero'], 2);

/** Two equal waves, one shifted: how high is their sum? */
export default function WavePair() {
  const [guess, setGuess] = useState<WaveGuess | ''>(''); const [deg, setDeg] = useState(0); const [seen, setSeen] = useState<number[]>([0]);
  const top = sumLen(1, 1, deg); const one = (t: number) => Math.sin(2 * Math.PI * t); const two = (t: number) => Math.sin(2 * Math.PI * (t - deg / 360));
  const set = (v: number) => { setSeen((s) => join(s, passed(SHIFTS, deg, v))); setDeg(v); };
  return (
    <Sim name="WavePair" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.12, 2.05]} y={[-2.5, 2.5]} aspect={0.8} axes={false} label={`שני גלים שווים באיחור של ${deg} מעלות, והסכום שגובהו ${fmt(top)}`}>
          <Seg a={p(-1, 0)} b={p(3, 0)} stroke={C.axis} width={1.5} /><Seg a={p(0, -3)} b={p(0, 3)} stroke={C.axis} width={1.5} />
          {Math.abs(top - 1) > 0.3 && <Label at={p(0, 1)} text="1" anchor="end" dx={-6} dy={5} fill={C.muted} />}
          <Seg a={p(-1, top)} b={p(3, top)} stroke={C.b} width={1.5} dash="5 5" />
          <Fn f={one} from={0} to={2} stroke={C.a} width={2} /><Fn f={two} from={0} to={2} stroke={C.c} width={2} dash="6 4" />
          <Fn f={(t) => one(t) + two(t)} from={0} to={2} stroke={C.b} width={4} />
          <Label at={p(2.05, top)} text={fmt(top)} anchor="end" dx={-5} dy={-8} fill={C.b} size={18} />
          <Label at={p(2.05, -2.5)} text="מחזורים" anchor="end" dx={-5} dy={-10} fill={C.muted} />
        </Plot></>}>
      <Controls>
        <Slider label="האיחור של הגל השני" value={deg} min={0} max={180} step={5} show={`${deg}^\\circ`} onChange={set} />
        <Row>{SHIFTS.map((s) => <Btn key={s} on={s === deg} onClick={() => { setSeen((o) => join(o, [s])); setDeg(s); }}>{`$${s}^\\circ$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: 'כל גל לבדו $1$', tone: C.a }, { text: `גובה הסכום $${fmt(top)}$`, tone: C.b, strong: true }]} />
      <Reply {...waveReply(guess, seen.includes(120))} />
      <Found caption={wording.caption} head={wording.headers} rows={SHIFTS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === deg, cells: [`$${s}^\\circ$`, `$${fmt(sumLen(1, 1, s))}$`] }))} />
    </Sim>
  );
}
