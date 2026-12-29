import { useState } from 'react';
import { C, Handle, Label, Plot, Seg, Dot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Cells } from '../../sims/g10-lines/grid';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { bird, ratio, STOPS, taxi, taxiReply, type TaxiGuess } from './01-points.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/TaxiBird.json';

const wording = bindMoment(wordingData, 'g10-lines/TaxiBird', ['small', 'two', 'none'], 4);

/** Moment 1: along the streets and in a straight line. The ratio never passes the square root of 2. */
export default function TaxiBird() {
  const [guess, setGuess] = useState<TaxiGuess | ''>(''); const [q, setQ] = useState(p(3, 1)); const [seen, see] = useSeen<string>([]);
  const move = (x: number, y: number) => { const n = p(clamp(Math.round(x), 1, 8), clamp(Math.round(y), 0, 6)); setQ(n); if (STOPS.some((s) => s.x === n.x && s.y === n.y)) see(`${n.x},${n.y}`); };
  return (
    <Sim name="TaxiBird" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.9, 9]} y={[-1, 7]} aspect={0.808} axes={false} grid={false} label={`יעד ${q.x} רחובות ימינה ו ${q.y} למעלה`}>
          <Cells x={[-0.9, 9]} y={[-1, 7]} />
          <Seg a={p(0, 0)} b={p(q.x, 0)} stroke={C.a} width={5} /><Seg a={p(q.x, 0)} b={q} stroke={C.a} width={5} />
          <Seg a={p(0, 0)} b={q} stroke={C.b} width={3} dash="7 5" />
          <Label at={p(q.x / 2, 0)} text={`${q.x}`} anchor="middle" dx={0} dy={22} fill={C.a} />{q.y > 0 && <Label at={p(q.x, q.y / 2)} text={`${q.y}`} dx={11} dy={5} fill={C.a} />}
          <Dot at={p(0, 0)} r={6} fill={C.fg} /><Label at={p(0, 0)} text="A" anchor="end" dx={-8} dy={-8} size={18} />
          <Handle at={q} name="B" label="B" color={C.c} step={1} valueText={`${q.x} ימינה, ${q.y} למעלה`} onMove={(z) => move(z.x, z.y)} />
        </Plot></>}>
      <Controls><Slider label="רחובות ימינה" value={q.x} min={1} max={8} onChange={(v) => move(v, q.y)} /><Slider label="רחובות למעלה" value={q.y} min={0} max={6} onChange={(v) => move(q.x, v)} /></Controls>
      <Live items={[{ text: `מונית $${taxi(q.x, q.y)}$`, tone: C.a }, { text: `ציפור $${fmt(bird(q.x, q.y))}$`, tone: C.b }, { text: `יחס $${fmt(ratio(q.x, q.y))}$`, strong: true }]} />
      <Reply {...taxiReply(guess, seen.length === STOPS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((s) => ({ key: `${s.x},${s.y}`, seen: seen.includes(`${s.x},${s.y}`), now: s.x === q.x && s.y === q.y, cells: [`$(${s.x},${s.y})$`, `$${taxi(s.x, s.y)}$`, `$${fmt(bird(s.x, s.y))}$`, `$${fmt(ratio(s.x, s.y))}$`] }))} />
    </Sim>
  );
}
