import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { DEPTHS, land, shore, shoreReply, type ShoreGuess } from './02-geometry.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-extremum/ShoreRope.json';

const wording = bindMoment(wordingData, 'g10-extremum/ShoreRope', ['square', 'wide', 'deep'], 3);

/** A rope of 20 with both ends on the shore. The mirror image turns the question into a rectangle with four sides. */
export default function ShoreRope() {
  const [guess, setGuess] = useState<ShoreGuess | ''>(''); const [x, setX] = useState(1); const [mirror, setMirror] = useState(false); const [seen, see] = useSeen<number>([1]);
  const w = shore(x), l = -w / 2, r = w / 2;
  return (
    <Sim name="ShoreRope" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-11, 11]} y={[-10.8, 10.8]} aspect={0.98} axes={false} grid={false} label={`מלבן ליד החוף, עומק ${fmt(x)} ורוחב ${fmt(w)}`}>
          <Poly pts={[p(-11, 0), p(11, 0), p(11, 10.8), p(-11, 10.8)]} close stroke="none" fill={C.a} fillOpacity={0.13} />
          <Seg a={p(-11, 0)} b={p(11, 0)} stroke={C.a} width={2} />
          <Poly pts={[p(l, 0), p(l, -x), p(r, -x), p(r, 0)]} stroke={C.b} width={4} fill={C.c} fillOpacity={0.28} />
          {mirror && <Poly pts={[p(l, 0), p(l, x), p(r, x), p(r, 0)]} stroke={C.b} width={2.5} dash="6 5" fill={C.c} fillOpacity={0.12} />}
          <Label at={p(-10.6, 9.6)} text="ים" dx={0} dy={0} fill={C.a} />
          <Label at={p(0, -x)} text={fmt(w)} dx={0} dy={x > 9 ? 16 : 20} anchor="middle" fill={C.b} size={17} />
          <Label at={p(r, -x / 2)} text={fmt(x)} dx={9} dy={x < 2 ? 12 : 5} fill={C.b} size={17} />
        </Plot></>}>
      <Controls><Slider label="העומק" value={x} min={1} max={9} step={0.5} show={fmt(x)} onChange={(v) => { setX(v); see(v); }} /></Controls>
      <Row><Btn on={mirror} onClick={() => setMirror(!mirror)}>להוסיף תמונת ראי בים</Btn></Row>
      <Live items={[{ text: `$${fmt(x)}\\times${fmt(w)}$`, tone: C.b }, { text: `שטח $${fmt(land(x))}$ מ״ר`, tone: C.c, strong: true }]} />
      <Reply {...shoreReply(guess, seen.includes(5) && seen.some((v) => v >= 7))} />
      <Found caption={wording.caption} head={wording.headers} rows={DEPTHS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === x, cells: [`$${v}$`, `$${shore(v)}$`, `$${land(v)}$`] }))} />
    </Sim>
  );
}
