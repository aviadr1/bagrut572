import { useState } from 'react';
import { Arc, C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { STREET, WALKS, angleOf, rise, walkReply, type WalkGuess } from './01-ratios.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-trig/StreetClimb.json';

const wording = bindMoment(wordingData, 'g10-trig/StreetClimb', ['up', 'same', 'down'], 3);

/** Walking up the street: both lengths grow, their quotient does not. */
export default function StreetClimb() {
  const [guess, setGuess] = useState<WalkGuess | ''>(''); const [d, setD] = useState(2); const [seen, see] = useSeen<number>([2]);
  const go = (v: number) => { const n = clamp(snap(v, 0.5), 1, 10); WALKS.filter((w) => w >= Math.min(d, n) && w <= Math.max(d, n)).forEach(see); setD(n); };
  const h = rise(d);
  return (
    <Sim name="StreetClimb" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.2, 12.2]} y={[-1.1, 5.2]} aspect={0.47} axes={false} grid={false} label={`רחוב בעלייה. התקדמנו ${fmt(d)} מטרים אופקית ועלינו ${fmt(h)} מטרים`}>
          <Seg a={p(0, 0)} b={p(11.4, 11.4 * STREET)} stroke={C.muted} width={2} />
          <Poly pts={[p(0, 0), p(d, 0), p(d, h)]} close stroke="none" fill={C.a} fillOpacity={0.14} />
          <Seg a={p(0, 0)} b={p(d, 0)} stroke={C.b} width={4} /><Seg a={p(d, 0)} b={p(d, h)} stroke={C.c} width={4} />
          <Arc at={p(0, 0)} rpx={26} a={0} b={angleOf(STREET)} stroke={C.fg} />
          <Label at={p(d / 2, 0)} text={fmt(d)} anchor="middle" dx={0} dy={19} fill={C.b} /><Label at={p(d, h / 2)} text={h.toFixed(2)} dx={9} dy={5} fill={C.c} />
          <Handle at={p(d, h)} name="מקום ברחוב" color={C.a} valueText={`${fmt(d)} מטרים אופקית, ${fmt(h)} מטרים למעלה`} onMove={(q) => go(q.x)} onArrow={(dx, dy) => go(d + (dx + dy) * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="המרחק האופקי" value={d} min={1} max={10} step={0.5} show={`${fmt(d)}`} onChange={go} /></Controls>
      <Live items={[{ text: `מרחק $${fmt(d)}$`, tone: C.b }, { text: `עלייה $${h.toFixed(2)}$`, tone: C.c }, { text: `העלייה חלקי המרחק $${(h / d).toFixed(2)}$`, strong: true }]} />
      <Reply {...walkReply(guess, seen.includes(10))} />
      <Found caption={wording.caption} head={wording.headers} rows={WALKS.map((w) => ({ key: String(w), cells: [`$${w}$`, `$${rise(w).toFixed(2)}$`, `$${(rise(w) / w).toFixed(2)}$`], seen: seen.includes(w), now: w === d }))} />
    </Sim>
  );
}
