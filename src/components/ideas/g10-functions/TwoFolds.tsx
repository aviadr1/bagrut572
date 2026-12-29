import { useState } from 'react';
import { C, Dot, Plot, Poly } from '../../../lib/plot/Plot';
import { Check, Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { FLAG, foldX, foldY, turn, turnReply, type TurnGuess } from './03-powers-and-parity.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/TwoFolds.json';

const wording = bindMoment(wordingData, 'g10-functions/TwoFolds', ['back', 'quarter', 'half'], 0);

/** Moment 2: folding along both axes, one after the other, is half a turn. */
export default function TwoFolds() {
  const [guess, setGuess] = useState<TurnGuess | ''>(''); const [fy, setFy] = useState(false); const [fx, setFx] = useState(false); const [deg, setDeg] = useState(0); const [met, setMet] = useState(false);
  const look = (y: boolean, x: boolean, d: number) => { if (y && x && d === 180) setMet(true); }; const shape = FLAG.map((q) => { const a = fy ? foldY(q) : q; return fx ? foldX(a) : a; });
  const tip = shape[2]!; const reply = turnReply(guess, met);
  return (
    <Sim name="TwoFolds" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-5, 5]} y={[-5, 5]} aspect={0.95} label={`דגל צבעוני, קודקודו ב (${tip.x},${tip.y}), ודגל מקווקו שהסתובב ${deg} מעלות`}>
          <Poly pts={FLAG} close stroke={C.muted} width={1.25} fill={C.muted} fillOpacity={0.12} /><Poly pts={shape} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.3} />
          <Poly pts={FLAG.map((q) => turn(q, deg))} close stroke={C.b} width={3} dash="6 5" /><Dot at={tip} r={6} fill={C.a} /><Dot at={p(0, 0)} r={5} fill={C.fg} />
        </Plot></>}>
      <Controls>
        <Check label="קיפול לאורך ציר $y$" on={fy} set={(v) => { setFy(v); look(v, fx, deg); }} /><Check label="קיפול לאורך ציר $x$" on={fx} set={(v) => { setFx(v); look(fy, v, deg); }} />
        <Slider label="סיבוב הדגל המקווקו" value={deg} min={0} max={180} step={15} show={`${deg}^\\circ`} onChange={(d) => { setDeg(d); look(fy, fx, d); }} />
      </Controls>
      <Live items={[{ text: `קצה הדגל: $(3.6,3.1)\\to(${tip.x},${tip.y})$`, tone: C.a, strong: true }]} />
      <Reply {...reply} />
    </Sim>
  );
}
