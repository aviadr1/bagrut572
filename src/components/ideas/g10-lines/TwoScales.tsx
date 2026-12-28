import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { gap, MARKS, scaleReply, toF, type ScaleGuess } from './02-line-equation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/TwoScales.json';

const wording = bindMoment(wordingData, 'g10-lines/TwoScales', ['never', 'zero', 'cold'], 3);

/** Moment 2: Fahrenheit as a line over Celsius, and the one place where both thermometers show the same number. */
export default function TwoScales() {
  const [guess, setGuess] = useState<ScaleGuess | ''>(''); const [c, setC] = useState(20); const [seen, see] = useSeen<number>([]);
  const move = (v: number) => { const n = clamp(Math.round(v / 5) * 5, -50, 100); setC(n); if ((MARKS as readonly number[]).includes(n)) see(n); };
  return (
    <Sim name="TwoScales" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-62, 112]} y={[-75, 232]} aspect={0.9} xName="C" yName="" label={`${c} מעלות צלזיוס הן ${fmt(toF(c), 0)} מעלות פרנהייט`}>
          <Fn f={(x) => x} stroke={C.muted} width={2.5} dash="7 5" /><Fn f={toF} stroke={C.a} width={3.5} />
          <Seg a={p(c, c)} b={p(c, toF(c))} stroke={C.b} width={4} />
          <Dot at={p(c, c)} r={6} fill={C.muted} /><Label at={p(66, toF(66))} text="F" anchor="end" dx={-10} dy={-8} fill={C.a} size={18} />
          <Handle at={p(c, toF(c))} name="הטמפרטורה" color={C.a} step={5} valueText={`${c} צלזיוס, ${fmt(toF(c), 0)} פרנהייט`} onMove={(q) => move(q.x)} onArrow={(dx, dy) => move(c + 5 * (dx || dy))} />
        </Plot></>}>
      <Controls><Slider label="צלזיוס" value={c} min={-50} max={100} step={5} onChange={move} /></Controls>
      <Live items={[{ text: `צלזיוס $${c}$` }, { text: `פרנהייט $${fmt(toF(c), 0)}$`, tone: C.a }, { text: `הפרש $${fmt(gap(c), 0)}$`, tone: C.b, strong: true }]} />
      <Reply {...scaleReply(guess, seen.length === MARKS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={MARKS.map((v) => ({ key: `${v}`, seen: seen.includes(v), now: v === c, cells: [`$${v}$`, `$${fmt(toF(v), 0)}$`, `$${fmt(gap(v), 0)}$`] }))} />
    </Sim>
  );
}
