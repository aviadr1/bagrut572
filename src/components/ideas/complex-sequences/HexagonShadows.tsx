import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, toP } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { hexReply, RADIUS, shadows, type HexGuess } from './04-exam-strategy.story';

const O = p(0, 0); const START = 10;
/** Moment 2: the rule of the list is a rule of arrows in a hexagon. */
export default function HexagonShadows() {
  const [guess, setGuess] = useState<HexGuess | ''>(''); const [phase, setPhase] = useState(START); const [moved, setMoved] = useState(false); const corners = Array.from({ length: 6 }, (_, k) => toP({ r: RADIUS, deg: phase + 60 * k })); const [x1, x2, x3] = shadows(phase);
  const name = (k: number) => toP({ r: 12.6, deg: phase + 60 * k + 8 });
  return (
    <Sim name="HexagonShadows" title="משושה והצללים של קודקודיו" ask="המספרים הם הצללים של קודקודי משושה על הציר הממשי. סובבו אותו."
      stage={<>
        <Guess ask="עכשיו הצל של $z_3$ הוא הצל של $z_2$ פחות הצל של $z_1$. ואם נסובב את המשושה?" value={guess} onChange={setGuess} options={[['always', 'זה יישאר נכון'], ['some', 'רק לפעמים'], ['never', 'זה יישבר']]} />
        <Plot x={[-14.5, 14.5]} aspect={0.95} xName="Re" yName="Im" label={`משושה מסובב ב־${phase} מעלות`}>
          <Poly close pts={corners} stroke={C.muted} width={1.75} />
          {[0, 1, 2].map((k) => <g key={k}><Seg a={corners[k]!} b={p(corners[k]!.x, 0)} stroke={C.muted} width={1.5} dash="5 5" /><Dot at={p(corners[k]!.x, 0)} r={5} fill={C.fg} /></g>)}
          <Arrow a={corners[0]!} b={corners[1]!} stroke={C.b} width={3.5} head={12} /><Arrow a={O} b={corners[2]!} stroke={C.b} width={3.5} head={12} />
          {[0, 1, 2].map((k) => <g key={k}><Dot at={corners[k]!} r={6} /><Label at={name(k)} text={`z_${k + 1}`} anchor="middle" dx={0} dy={5} fill={C.a} size={17} /></g>)}
        </Plot></>}>
      <Controls><Slider label="סיבוב המשושה" value={phase} min={0} max={180} step={5} show={`${phase}^\\circ`} onChange={(v) => { setPhase(v); if (Math.abs(v - START) >= 30) setMoved(true); }} /></Controls>
      <Live items={[{ text: `הצללים: $${fmt(x1, 1)}$ ואז $${fmt(x2, 1)}$` }, { text: `שני פחות ראשון: $${fmt(x2 - x1, 1)}$`, tone: C.b, strong: true }, { text: `השלישי: $${fmt(x3, 1)}$`, tone: C.b, strong: true }]} />
      <Reply {...hexReply(guess, moved)} />
    </Sim>
  );
}
