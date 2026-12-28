import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { ARM, STOPS, areaReply, armArea, armHeight, type AreaGuess } from './03-shapes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/TwoArms.json';

const wording = bindMoment(wordingData, 'g10-trig/TwoArms', ['grows', 'turns', 'shrinks'], 3);

/** Two sticks on a hinge. The area grows until the right angle and then comes back. */
export default function TwoArms() {
  const [guess, setGuess] = useState<AreaGuess | ''>(''); const [t, setT] = useState(30); const [seen, see] = useSeen<number>([30]);
  const go = (v: number) => { const n = clamp(Math.round(v / 5) * 5, 5, 175); STOPS.filter((s) => s >= Math.min(t, n) && s <= Math.max(t, n)).forEach(see); setT(n); };
  const h = armHeight(t); const B = p(ARM.side * Math.cos((t * Math.PI) / 180), h); const O = p(0, 0), A = p(ARM.base, 0); const out = t > 90 && t < 155;
  return (
    <Sim name="TwoArms" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-8.4, 11]} y={[-1.6, 7]} aspect={0.443} axes={false} grid={false} label={`שני מקלות באורך 10 ו־6, זווית ${t} מעלות ביניהם, והגובה ${fmt(h)}`}>
          <Seg a={p(-8.4, 0)} b={O} stroke={C.muted} width={1} dash="3 5" />
          <Seg a={p(-8.4, 3)} b={p(11, 3)} stroke={C.muted} width={1} dash="3 5" />
          <Poly pts={[O, A, B]} close stroke={C.a} width={1.5} fill={C.a} fillOpacity={0.16} />
          <Seg a={B} b={p(B.x, 0)} stroke={C.b} width={2.5} dash="6 5" />
          <Seg a={O} b={A} stroke={C.a} width={4} /><Seg a={O} b={B} stroke={C.c} width={4} /><Arc at={O} rpx={20} a={0} b={t} stroke={C.fg} />
          <Label at={p(5, 0)} text="10" anchor="middle" dx={0} dy={20} fill={C.a} />
          {h > 1.4 && <Label at={p(B.x, h / 2)} text={fmt(h)} anchor={out ? 'end' : 'start'} dx={out ? -8 : 8} dy={5} fill={C.b} />}
          <Handle at={B} name="המקל הקצר" color={C.c} valueText={`${t} מעלות`} onMove={(q) => { const a = argDeg(q) ?? 0; go(a > 270 ? 0 : a); }} onArrow={(dx, dy) => go(t + (dy - dx) * 5)} />
        </Plot></>}>
      <Controls><Slider label="הזווית" value={t} min={5} max={175} step={5} show={`${t}°`} onChange={go} /></Controls>
      <Live items={[{ text: `הגובה $${fmt(h)}$`, tone: C.b }, { text: `השטח $${fmt(armArea(t))}$`, strong: true }]} />
      <Reply {...areaReply(guess, seen.includes(150))} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((s) => ({ key: String(s), cells: [`$${s}^\\circ$`, `$${armHeight(s).toFixed(2)}$`, `$${armArea(s).toFixed(2)}$`], seen: seen.includes(s), now: s === t }))} />
    </Sim>
  );
}
