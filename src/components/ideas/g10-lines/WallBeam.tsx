import { useState } from 'react';
import { Arc, C, Dot, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { beamReply, FAR, height, slope, TILTS, type BeamGuess } from './05-slope-and-angle.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/WallBeam.json';

const wording = bindMoment(wordingData, 'g10-lines/WallBeam', ['double', 'more', 'seven'], 3);

const R = 24;
/** Moment 1: a torch 10 metres from a wall. Doubling the angle does far more than double the height. */
export default function WallBeam() {
  const [guess, setGuess] = useState<BeamGuess | ''>(''); const [a, setA] = useState(30); const [seen, see] = useSeen<number>([]);
  const move = (n: number) => { const s = clamp(Math.round(n / 5) * 5, 5, 85); setA(s); if ((TILTS as readonly number[]).includes(s)) see(s); };
  const h = height(a); const grip = p(R * Math.cos((a * Math.PI) / 180), R * Math.sin((a * Math.PI) / 180));
  return (
    <Sim name="WallBeam" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-8, 38]} y={[-3, 60]} aspect={63 / 46} axes={false} label={`אלומת אור בזווית ${a} מעלות אל קיר`}>
          <Seg a={p(-8, 0)} b={p(38, 0)} stroke={C.muted} width={3} /><Seg a={p(FAR, 0)} b={p(FAR, 60)} stroke={C.muted} width={7} opacity={0.5} />
          {R * Math.cos((a * Math.PI) / 180) > FAR && <Seg a={p(FAR, h)} b={grip} stroke={C.a} width={2} dash="4 5" opacity={0.5} />}
          <Seg a={p(0, 0)} b={h > 60 ? p(60 / slope(a), 60) : p(FAR, h)} stroke={C.a} width={4} /><Arc at={p(0, 0)} rpx={26} a={0} b={a} stroke={C.b} width={3} />
          {h <= 60 && <><Seg a={p(FAR, 0)} b={p(FAR, h)} stroke={C.c} width={4} /><Dot at={p(FAR, h)} r={7} fill={C.c} /></>}
          <Handle at={grip} name="הזווית של הפנס" color={C.b} step={5} valueText={`${a} מעלות`} onMove={(q) => move((Math.atan2(q.y, Math.max(q.x, 0.01)) * 180) / Math.PI)} onArrow={(dx, dy) => move(a + 5 * Math.sign(dy || -dx))} />
        </Plot></>}>
      <Controls><Slider label="זווית במעלות" value={a} min={5} max={85} step={5} onChange={move} /></Controls>
      <Live items={[{ text: `זווית $${a}^\\circ$`, tone: C.b }, { text: `שיפוע $${fmt(slope(a))}$`, tone: C.a }, { text: `גובה $${fmt(h)}$ מטר`, tone: C.c, strong: true }]} />
      <Reply {...beamReply(guess, seen.length === TILTS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={TILTS.map((t) => ({ key: `${t}`, seen: seen.includes(t), now: t === a, cells: [`$${t}^\\circ$`, `$${fmt(slope(t))}$`, `$${fmt(height(t))}$`] }))} />
    </Sim>
  );
}
