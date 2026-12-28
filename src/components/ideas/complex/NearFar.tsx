import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { abs, argDeg, fmt, lerp, mod, p, rad, sub } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { CENTRE, nearReply, RAD, ride, type NearGuess } from './07-loci.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/NearFar.json';

const wording = bindMoment(wordingData, 'complex/NearFar', ['radius', 'three', 'centre'], 0);

/** z on the circle |z-(3+4i)| = 2: how close to the origin can it get? */
export default function NearFar() {
  const [guess, setGuess] = useState<NearGuess | ''>(''); const [deg, setDeg] = useState(90); const z = ride(deg); const d = abs(z); const [low, setLow] = useState(d); const [high, setHigh] = useState(d);
  const set = (v: number) => { const n = Math.round(mod(v, 360)) % 360; const q = abs(ride(n)); setDeg(n); setLow((o) => Math.min(o, q)); setHigh((o) => Math.max(o, q)); }; const done = low < 3.0005;
  return (
    <Sim name="NearFar" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.3, 6.7]} y={[-0.9, 7.1]} aspect={1} xName="Re" yName="Im" label={`z על המעגל, במרחק ${fmt(d)} מהראשית`}>
          {done && <Seg a={p(0, 0)} b={ride(53.13)} stroke={C.muted} width={2} dash="5 5" />}
          <Ring at={CENTRE} r={RAD} stroke={C.a} width={3} /><Seg a={CENTRE} b={z} stroke={C.c} width={2.5} /><Seg a={p(0, 0)} b={z} stroke={C.b} width={4} />
          <Dot at={CENTRE} r={5} fill={C.c} /><Label at={lerp(CENTRE, z, 0.5)} text="2" anchor="middle" dx={-14 * Math.sin(rad(deg))} dy={6 - 14 * Math.cos(rad(deg))} fill={C.c} />
          <Label at={lerp(p(0, 0), z, 0.45)} text={fmt(d)} anchor="end" dx={-10} dy={-4} fill={C.b} size={18} />
          <Handle at={z} name="z" label="z" ldx={z.x < 2.9 ? -25 : 13} ldy={z.y < 3.9 ? 14 : -12} color={C.a} valueText={`המרחק מהראשית ${fmt(d)}`} onMove={(q) => { const a = argDeg(sub(q, CENTRE)); if (a !== null) set(Math.abs(a - 233) < 4 ? 233 : Math.abs(a - 53) < 4 ? 53 : a); }} onArrow={(dx, dy) => set(deg + 5 * (dy - dx))} />
        </Plot></>}>
      <Controls><Slider label="המקום על המעגל" value={deg} min={0} max={359} show={`${deg}^\\circ`} onChange={set} /></Controls>
      <Live items={[{ text: `עכשיו $|z|=${fmt(d)}$`, tone: C.b, strong: true }, { text: `הקטן ביותר עד עכשיו $${fmt(low)}$` }, { text: `הגדול ביותר עד עכשיו $${fmt(high)}$` }]} />
      <Reply {...nearReply(guess, low)} />
    </Sim>
  );
}
