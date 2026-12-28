import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { angle, ROADS, roadReply, type RoadGuess } from './02-line-equation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/SteepRoad.json';

const wording = bindMoment(wordingData, 'g10-lines/SteepRoad', ['wall', 'half', 'mild'], 3);

/** Moment 1: a road sign in per cent. 100% is 45 degrees, and 200% is not twice as steep in degrees. */
export default function SteepRoad() {
  const [guess, setGuess] = useState<RoadGuess | ''>(''); const [s, setS] = useState(20); const [seen, see] = useSeen<number>([]);
  const move = (v: number) => { const n = clamp(Math.round(v / 5) * 5, 0, 200); setS(n); if ((ROADS as readonly number[]).includes(n)) see(n); };
  return (
    <Sim name="SteepRoad" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-70, 190]} y={[-26, 214]} aspect={240 / 260} axes={false} grid={false} label={`כביש שעולה ${s} מטר על 100 מטר`}>
          <Poly pts={[p(0, 0), p(100, 0), p(100, s)]} close stroke="none" fill={C.a} fillOpacity={0.16} />
          <Seg a={p(0, 0)} b={p(100, 0)} stroke={C.muted} width={2} /><Seg a={p(100, 0)} b={p(100, s)} stroke={C.b} width={3} dash="6 5" /><Seg a={p(0, 0)} b={p(100, s)} stroke={C.a} width={6} />
          <Arc at={p(0, 0)} rpx={34} a={0} b={angle(s)} stroke={C.c} />
          <Label at={p(50, 0)} text="100" anchor="middle" dx={0} dy={22} fill={C.muted} />{s > 20 && <Label at={p(100, s / 2)} text={`${s}`} dx={9} dy={5} fill={C.b} />}
          <Handle at={p(100, s)} name="סוף הכביש" color={C.a} step={5} valueText={`${s} אחוז`} onMove={(q) => move(q.y)} />
        </Plot></>}>
      <Controls><Slider label="אחוז" value={s} min={0} max={200} step={5} onChange={move} /></Controls>
      <Live items={[{ text: `השלט: $${s}\\%$`, tone: C.a }, { text: `$m=${fmt(s / 100)}$` }, { text: `הזווית: $${fmt(angle(s), 0)}^\\circ$`, tone: C.c, strong: true }]} />
      <Reply {...roadReply(guess, seen.length === ROADS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={ROADS.map((v) => ({ key: `${v}`, seen: seen.includes(v), now: v === s, cells: [`$${v}\\%$`, `$${fmt(v / 100)}$`, `$${fmt(angle(v), 0)}^\\circ$`] }))} />
    </Sim>
  );
}
