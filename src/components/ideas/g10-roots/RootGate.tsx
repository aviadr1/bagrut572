import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { gateReply, inside, type GateGuess } from './01-meet-root.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/RootGate.json';

const wording = bindMoment(wordingData, 'g10-roots/RootGate', ['zero', 'nine', 'never'], 0);

/** The line 9 - x feeds the root; the curve is drawn as x moves, and stops where the line dives under the axis. */
export default function RootGate() {
  const [guess, setGuess] = useState<GateGuess | ''>(''); const [x, setX] = useState(-7); const [far, setFar] = useState(-7);
  const go = (v: number) => { setX(v); setFar((f) => Math.max(f, v)); }; const u = inside(x); const ok = u >= 0;
  return (
    <Sim name="RootGate" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-8.5, 13.5]} y={[-5, 18]} aspect={0.8} label={`הישר 9 פחות x והגרף של השורש שלו. ב x=${x} מתחת לשורש יש ${u}`}>
          <Fn f={inside} stroke={C.b} width={2} dash="6 5" />
          <Fn f={(t) => Math.sqrt(9 - t)} from={-7} to={Math.min(far, 9)} stroke={C.a} />
          <Seg a={p(x, 0)} b={p(x, u)} stroke={C.b} width={2.5} />
          <Dot at={p(x, u)} r={5.5} fill={C.b} />{ok && <Dot at={p(x, Math.sqrt(u))} r={5.5} fill={C.a} />}
          <Label at={p(x, u)} text={fmt(u)} dx={10} dy={ok ? -8 : 20} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="$x$" value={x} min={-7} max={13} onChange={go} /></Controls>
      <Live items={[{ text: `מתחת לשורש: $${u}$`, tone: C.b }, { text: ok ? `השורש: $${fmt(Math.sqrt(u))}$` : 'אין שורש', tone: C.a, strong: true }]} />
      <Reply {...gateReply(guess, far > 9)} />
    </Sim>
  );
}
