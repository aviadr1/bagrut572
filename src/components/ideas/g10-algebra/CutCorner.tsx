import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { rect } from './shapes';
import { area, CUTS, cutReply, SIDE, type CutGuess } from './01-factoring.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/CutCorner.json';

const wording = bindMoment(wordingData, 'g10-algebra/CutCorner', ['square', 'rect', 'no'], 3);

/** Moment 1: a square without a corner is a rectangle of a-b by a+b. */
export default function CutCorner() {
  const [guess, setGuess] = useState<CutGuess | ''>(''); const [b, setB] = useState(3); const [moved, setMoved] = useState(false); const [seen, add] = useSeen<number>([]);
  const h = SIDE - b;
  return (
    <Sim name="CutCorner" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.8, 15.8]} y={[-1.6, 11]} aspect={0.72} axes={false} grid={false} label={moved ? `מלבן של ${h} על ${SIDE + b}` : `ריבוע של 10 על 10 שחסרה בו פינה של ${b} על ${b}`}>
          <Poly pts={rect(0, 0, SIDE, h)} close stroke={C.a} fill={C.a} fillOpacity={0.22} width={2.5} />
          {!moved && <Poly pts={rect(h, h, b, b)} close stroke={C.muted} dash="5 5" />}
          <Poly pts={moved ? rect(SIDE, 0, b, h) : rect(0, h, h, b)} close stroke={C.b} fill={C.b} fillOpacity={0.3} width={2.5} />
          <Label at={p(moved ? (SIDE + b) / 2 : SIDE / 2, 0)} text={moved ? `10+${b}` : '10'} dx={0} dy={22} anchor="middle" size={18} />
          <Label at={p(0, h / 2)} text={String(h)} dx={-8} dy={5} anchor="end" size={18} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => { if (!moved) add(b); setMoved(!moved); }}>{moved ? 'להחזיר למקום' : 'להזיז את הרצועה'}</Btn></Row>
        <Slider label="צלע הפינה" value={b} min={1} max={9} onChange={(v) => { setB(v); if (moved) add(v); }} />
      </Controls>
      <Live items={[{ text: `$10^2-${b}^2=${area(b)}$` }, { text: moved ? `$${h}\\cdot${SIDE + b}=${h * (SIDE + b)}$` : 'עוד לא מלבן', tone: C.b, strong: true }]} />
      <Reply {...cutReply(guess, seen.includes(3))} />
      <Found caption={wording.caption} head={wording.headers} rows={CUTS.map((c) => ({ key: String(c), seen: seen.includes(c), now: moved && b === c, cells: [`$${c}$`, `$${area(c)}$`, `$${SIDE - c}\\cdot${SIDE + c}$`] }))} />
    </Sim>
  );
}
