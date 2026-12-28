import { useState } from 'react';
import { Arc, Arrow, C, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, clamp, fmt, lerp, p, snap, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { GAPS, gapLen, VOLT, wireReply, type WireGuess } from './03-polar-form.story';
import { join, passed } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/BetweenWires.json';

const wording = bindMoment(wordingData, 'complex/BetweenWires', ['sum', 'gap', 'one'], 2);

/** Voltage between two wires: the distance between the tips of two arrows of 230. */
export default function BetweenWires() {
  const [guess, setGuess] = useState<WireGuess | ''>(''); const [deg, setDeg] = useState(60); const [seen, setSeen] = useState<number[]>([60]);
  const a = p(1, 0); const b = toP({ r: 1, deg }); const gap = gapLen(VOLT, VOLT, deg); const set = (v: number) => { const d = snap(clamp(v, 0, 180), 5); setSeen((s) => join(s, passed(GAPS, deg, d))); setDeg(d); };
  return (
    <Sim name="BetweenWires" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.35, 1.35]} y={[-0.35, 1.35]} aspect={0.63} axes={false} grid={false} label={`שני חצים באורך 230 בזווית ${deg} מעלות, המרחק בין הקצוות ${fmt(gap, 0)}`}>
          {deg > 0 && <Arc at={p(0, 0)} rpx={30} a={0} b={deg} stroke={C.muted} />}
          <Seg a={a} b={b} stroke={C.b} width={4} dash="8 6" /><Arrow a={p(0, 0)} b={a} stroke={C.a} width={3.5} /><Arrow a={p(0, 0)} b={b} stroke={C.c} width={3.5} />
          <Label at={p(0.55, 0)} text="230" anchor="middle" dx={0} dy={22} fill={C.a} />
          {deg > 25 && <Label at={lerp(a, b, 0.5)} text={fmt(gap, 0)} anchor="middle" dx={14} dy={-14} fill={C.b} size={19} />}
          <Handle at={b} name="המוליך השני" color={C.c} valueText={`זווית ${deg}, מרחק ${fmt(gap, 0)}`} onMove={(z) => { const d = argDeg(z) ?? 0; set(d > 270 ? 0 : d); }} onArrow={(dx, dy) => set(deg + 5 * (dy - dx))} />
        </Plot></>}>
      <Controls><Slider label="הזווית בין החצים" value={deg} min={0} max={180} step={5} show={`${deg}^\\circ`} onChange={set} /></Controls>
      <Live items={[{ text: 'כל חץ $230$', tone: C.a }, { text: `בין הקצוות $${fmt(gap, 0)}$`, tone: C.b, strong: true }]} />
      <Reply {...wireReply(guess, seen.includes(120))} />
      <Found caption={wording.caption} head={wording.headers} rows={GAPS.map((g) => ({ key: String(g), seen: seen.includes(g), now: g === deg, cells: [`$${g}^\\circ$`, `$${fmt(gapLen(VOLT, VOLT, g), 0)}$`] }))} />
    </Sim>
  );
}
