import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { FIRST, meetReply, SECOND, SPOTS, walk, type MeetGuess } from './05-absolute-value.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/MeetingSpot.json';

const wording = bindMoment(wordingData, 'g10-functions/MeetingSpot', ['mean', 'middle', 'half'], 3);

/** Moment 1: the sum of three distances is smallest at the middle friend. */
export default function MeetingSpot() {
  const [guess, setGuess] = useState<MeetGuess | ''>(''); const [x, setX] = useState(7); const [far, setFar] = useState(9); const [seen, see] = useSeen<number>([]);
  const go = (v: number) => { const n = clamp(snap(v, 0.5), 0, 12); setX(n); if (far === 9) see(n); }; const homes = [FIRST, SECOND, far]; const reply = meetReply(guess, seen.includes(2) && seen.includes(4));
  return (
    <Sim name="MeetingSpot" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.8, 13]} y={[-5.5, 26]} aspect={0.95} grid={false} yName="" label={`מפגש בבית ${fmt(x)}: ביחד ${fmt(walk(x, far))}`}>
          <Fn f={(t) => walk(t, far)} from={0} to={12} stroke={C.a} width={3} /><Seg a={p(x, 0)} b={p(x, walk(x, far))} stroke={C.b} width={2} dash="4 4" /><Dot at={p(x, walk(x, far))} r={7} fill={C.b} />
          {homes.map((h, i) => <g key={i}><Seg a={p(h, -1.7 - i * 1.2)} b={p(x, -1.7 - i * 1.2)} stroke={[C.c, C.d, C.e][i]} width={5} /><Dot at={p(h, 0)} r={6} fill={[C.c, C.d, C.e][i]} /></g>)}
          <Handle at={p(x, 0)} name="מקום המפגש" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.5)} /><Label at={p(x, walk(x, far))} text={fmt(walk(x, far))} dy={-14} anchor="middle" fill={C.fg} size={17} />
        </Plot></>}>
      <Controls><Slider label="מקום המפגש" value={x} min={0} max={12} step={0.5} show={fmt(x)} onChange={go} /><Slider label="הבית של החבר הרחוק" value={far} min={3} max={12} step={1} show={fmt(far)} onChange={setFar} /></Controls>
      <Live items={[{ text: `$${homes.map((h) => fmt(Math.abs(x - h))).join('+')}=${fmt(walk(x, far))}$`, tone: C.a, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={SPOTS.map((s) => ({ key: String(s), cells: [`$${s}$`, `$${[FIRST, SECOND, 9].map((h) => Math.abs(s - h)).join('+')}$`, `$${walk(s, 9)}$`], seen: seen.includes(s), now: far === 9 && s === x }))} />
    </Sim>
  );
}
