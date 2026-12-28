import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { catchReply, catchTime, HEAD, SPEEDS, WALK, type CatchGuess } from './03-two-lines.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/CatchUp.json';

const wording = bindMoment(wordingData, 'g10-lines/CatchUp', ['bit', 'double', 'never'], 3);

const say = (t: number | null) => (t === null ? 'אין' : `$${fmt(t)}$ שעות`);
/** Moment 1: two walkers on a distance-time graph. The difference of the slopes closes the gap. */
export default function CatchUp() {
  const [guess, setGuess] = useState<CatchGuess | ''>(''); const [v, setV] = useState(8); const [seen, see] = useSeen<number>([]);
  const move = (n: number) => { const s = clamp(Math.round(n * 2) / 2, 3, 10); setV(s); if ((SPEEDS as readonly number[]).includes(s)) see(s); };
  const t = catchTime(v); const inside = t !== null && t <= 8;
  return (
    <Sim name="CatchUp" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 8.4]} y={[-5, 43]} aspect={0.85} xName="t" yName="" label={`דנה במהירות 4 ויואב במהירות ${v}`}>
          <Seg a={p(0, HEAD)} b={p(8.4, HEAD + WALK * 8.4)} stroke={C.a} width={3.5} /><Seg a={p(0, 0)} b={p(8.4, v * 8.4)} stroke={C.b} width={3.5} />
          {inside && <><Seg a={p(t, 0)} b={p(t, v * t)} stroke={C.muted} width={2} dash="6 5" /><Dot at={p(t, v * t)} r={7} fill={C.c} /></>}
          <Label at={p(1.2, HEAD + WALK * 1.2)} text="דנה" anchor="end" dx={-4} dy={-10} fill={C.a} />
          <Handle at={p(2, 2 * v)} name="יואב" color={C.b} step={1} valueText={`${v} קמ״ש`} onMove={(q) => move(q.y / 2)} onArrow={(dx, dy) => move(v + (dx || dy) / 2)} />
        </Plot></>}>
      <Controls><Slider label="מהירות של יואב" value={v} min={3} max={10} step={0.5} onChange={move} /></Controls>
      <Live items={[{ text: `הפרש המהירויות $${fmt(v - WALK)}$`, tone: C.b }, { text: `משיג אחרי: ${say(t)}`, tone: C.c, strong: true }]} />
      <Reply {...catchReply(guess, seen.length === SPEEDS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={SPEEDS.map((s) => ({ key: `${s}`, seen: seen.includes(s), now: s === v, cells: [`$${s}$`, `$${s - WALK}$`, say(catchTime(s))] }))} />
    </Sim>
  );
}
