import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { HOUSE, path, PLACES, riverReply, TENT, type RiverGuess } from './03-two-lines.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/RiverWalk.json';

const wording = bindMoment(wordingData, 'g10-lines/RiverWalk', ['under', 'middle', 'other'], 2);

/** Moment 2: the shortest way from the house to the river and on to the tent, by a mirror image. */
export default function RiverWalk() {
  const [guess, setGuess] = useState<RiverGuess | ''>(''); const [x, setX] = useState(7); const [mirror, setMirror] = useState(false); const [seen, see] = useSeen<number>([]);
  const move = (n: number) => { const s = clamp(Math.round(n * 2) / 2, 0, 9); setX(s); if ((PLACES as readonly number[]).includes(s)) see(s); };
  const c = p(x, 0), back = p(TENT.x, -TENT.y);
  return (
    <Sim name="RiverWalk" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.2, 10.4]} y={[-5.2, 5.4]} aspect={10.6 / 11.6} axes={false} grid={false} label={`בית, אוהל, ונקודת מילוי במרחק ${x} לאורך הנחל`}>
          <Seg a={p(-1.2, 0)} b={p(10.4, 0)} stroke={C.a} width={7} opacity={0.45} />
          {mirror && <><Seg a={c} b={back} stroke={C.c} width={3} dash="7 5" /><Seg a={TENT} b={back} stroke={C.muted} width={1.5} dash="4 5" /><Dot at={back} r={6} fill={C.c} /><Label at={back} text="B'" anchor="end" dx={-10} dy={4} fill={C.c} size={18} /></>}
          <Seg a={HOUSE} b={c} stroke={C.b} width={4} /><Seg a={c} b={TENT} stroke={C.b} width={4} />
          <Dot at={HOUSE} r={6} fill={C.fg} /><Label at={HOUSE} text="A" dx={-4} dy={-12} anchor="middle" size={18} /><Dot at={TENT} r={6} fill={C.fg} /><Label at={TENT} text="B" dx={0} dy={-12} anchor="middle" size={18} />
          <Handle at={c} name="C" label="C" color={C.b} step={0.5} ldx={-22} ldy={24} valueText={`${x}`} onMove={(q) => move(q.x)} onArrow={(dx, dy) => move(x + (dx || dy) / 2)} />
        </Plot></>}>
      <Controls><Slider label="מקום המילוי" value={x} min={0} max={9} step={0.5} onChange={move} /><Row><Btn on={mirror} onClick={() => setMirror(!mirror)}>תמונת ראי של האוהל</Btn></Row></Controls>
      <Live items={[{ text: `$AC+CB=${fmt(path(x))}$`, tone: C.b, strong: true }]} />
      <Reply {...riverReply(guess, seen.length === PLACES.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={PLACES.map((s) => ({ key: `${s}`, seen: seen.includes(s), now: s === x, cells: [`$${s}$`, `$${fmt(path(s))}$`] }))} />
    </Sim>
  );
}
