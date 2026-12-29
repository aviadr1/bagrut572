import { useState } from 'react';
import { Arc, Arrow, C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, rad } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { LEANS, poleReply, withFloor, type PoleGuess } from './04-relations-and-angles.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/PoleAngle.json';

const wording = bindMoment(wordingData, 'vectors/PoleAngle', ['d30', 'd60', 'd150'], 3);

/** A pole on the floor: the angle with the normal and the angle with the floor add up to 90. */
export default function PoleAngle() {
  const [guess, setGuess] = useState<PoleGuess | ''>(''); const { v: lean, move, seen, has } = useStops(10, LEANS); const [flip, setFlip] = useState(false); const O = p(0, 0); const at = (deg: number, r: number) => p(r * Math.cos(rad(deg)), r * Math.sin(rad(deg)));
  const top = 90 - lean; const measured = flip ? 180 - lean : lean; const floor = withFloor(measured); const tip = flip ? at(top + 180, 1.6) : at(top, 3.4);
  return (
    <Sim name="PoleAngle" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.6, 4.4]} y={[-2.1, 4.1]} aspect={0.886} axes={false} grid={false} label={`מוט בזווית ${measured} מעלות לנורמל ו ${floor} מעלות לרצפה`}>
          <Poly pts={[p(-2.6, 0), p(4.4, 0), p(4.4, -2.1), p(-2.6, -2.1)]} close stroke="none" width={0} fill={C.muted} fillOpacity={0.12} /><Seg a={p(-2.6, 0)} b={p(4.4, 0)} stroke={C.fg} width={2.5} />
          {floor > 0 && <Arc at={O} rpx={58} a={0} b={top} stroke={C.b} width={3} fill={C.b} />}{lean > 0 && <Arc at={O} rpx={40} a={top} b={90} stroke={C.c} width={3} fill={C.c} />}
          <Arrow a={O} b={p(0, 3.4)} stroke={C.c} width={3} /><Seg a={at(top + 180, 1.6)} b={at(top, 3.4)} stroke={C.a} width={2} opacity={0.6} /><Arrow a={O} b={tip} stroke={C.a} width={4.5} />
          <Label at={p(0, 3.4)} text="\u{n}" anchor="end" dx={-10} dy={8} fill={C.c} size={20} /><Label at={tip} text="\u{u}" dx={10} dy={flip ? 14 : -6} fill={C.a} size={20} />
        </Plot></>}>
      <Controls><Slider label="הטיית המוט מהאנך" value={lean} min={0} max={90} step={10} show={`${lean}^\\circ`} onChange={move} /><Row><Btn on={flip} onClick={() => setFlip(!flip)}>להפוך את החץ $\underline u$</Btn></Row></Controls>
      <Live items={[{ text: `עם הנורמל $${measured}^\\circ$`, tone: C.c }, { text: `עם הרצפה $${floor}^\\circ$`, tone: C.b, strong: true }]} />
      <Reply {...poleReply(guess, has(30))} />
      <Found caption={wording.caption} head={wording.headers} rows={LEANS.map((d) => ({ key: String(d), seen: seen.includes(d), now: d === lean && !flip, cells: [`$${d}^\\circ$`, `$${fmt(Math.cos(rad(d)))}$`, `$${withFloor(d)}^\\circ$`] }))} />
    </Sim>
  );
}
