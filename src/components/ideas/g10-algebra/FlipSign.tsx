import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { short } from './shapes';
import { FACTORS, flipReply, HIGH, LOW, sign, type FlipGuess } from './05-inequalities.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/FlipSign.json';

const wording = bindMoment(wordingData, 'g10-algebra/FlipSign', ['same', 'flip', 'equal'], 2);

const TOP = 2; const minus = (n: number) => short(n).replace('-', '\u2212');
/** Moment 2: multiplying by a negative number carries both points across zero. */
export default function FlipSign() {
  const [guess, setGuess] = useState<FlipGuess | ''>(''); const [k, setK] = useState(1.5); const [seen, setSeen] = useState<number[]>([]);
  const go = (v: number) => { setSeen((s) => join(s, passed(FACTORS, k, v))); setK(v); };
  const pair = (n: number) => (n === 0 ? '0=0' : `${short(LOW * n)}${sign(n)}${short(HIGH * n)}`);
  return (
    <Sim name="FlipSign" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-11.5, 11.5]} y={[-1, 3]} aspect={0.5} axes={false} grid={false} label={`אחרי כפל ב ${k}: ${LOW * k} ו ${HIGH * k}`}>
          {[TOP, 0].map((y) => <g key={y}><Seg a={p(-11, y)} b={p(11, y)} stroke={C.axis} /><Seg a={p(0, y - 0.14)} b={p(0, y + 0.14)} stroke={C.axis} width={3} /></g>)}
          <Seg a={p(LOW, TOP)} b={p(LOW * k, 0)} stroke={C.a} dash="5 4" /><Seg a={p(HIGH, TOP)} b={p(HIGH * k, 0)} stroke={C.b} dash="5 4" />
          <Dot at={p(LOW, TOP)} r={7} fill={C.a} /><Dot at={p(HIGH, TOP)} r={7} fill={C.b} /><Dot at={p(LOW * k, 0)} r={7} fill={C.a} /><Dot at={p(HIGH * k, 0)} r={7} fill={C.b} />
          <Label at={p(LOW, TOP)} text="2" dx={0} dy={-13} anchor="middle" fill={C.a} size={18} /><Label at={p(HIGH, TOP)} text="5" dx={0} dy={-13} anchor="middle" fill={C.b} size={18} />
          {k === 0 ? <Label at={p(0, 0)} text="0" dx={0} dy={26} anchor="middle" size={18} /> : <><Label at={p(LOW * k, 0)} text={minus(LOW * k)} dx={0} dy={26} anchor="middle" fill={C.a} size={18} /><Label at={p(HIGH * k, 0)} text={minus(HIGH * k)} dx={0} dy={26} anchor="middle" fill={C.b} size={18} /></>}
        </Plot></>}>
      <Controls><Slider label="הכופל" value={k} min={-2} max={2} step={0.5} show={short(k)} onChange={go} /></Controls>
      <Live items={[{ text: `כופלים ב $${short(k)}$` }, { text: `$${pair(k)}$`, tone: C.b, strong: true }]} />
      <Reply {...flipReply(guess, seen.includes(-1))} />
      <Found caption={wording.caption} head={wording.headers} rows={FACTORS.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === k, cells: [`$${q}$`, `$${pair(q)}$`] }))} />
    </Sim>
  );
}
