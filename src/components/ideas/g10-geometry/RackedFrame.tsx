import { useState } from 'react';
import { Arc, C, Handle, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { Corner, Line, Shape } from './draw';
import { diagonals, frame, frameReply, type FrameGuess } from './01-toolbox.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/RackedFrame.json';

const wording = bindMoment(wordingData, 'g10-geometry/RackedFrame', ['both', 'swap', 'same'], 0);

/** Moment 1: a frame of hinged bars is pushed. The sides stay, the diagonals trade length. */
export default function RackedFrame() {
  const [g, setG] = useState<FrameGuess | ''>(''); const [t, setT] = useState(60); const [lo, setLo] = useState(60); const [hi, setHi] = useState(60);
  const move = (v: number) => { const n = clamp(Math.round(v), 40, 140); setT(n); setLo((x) => Math.min(x, n)); setHi((x) => Math.max(x, n)); };
  const [A, B, Cc, D] = frame(t), [ac, bd] = diagonals(t), o = p((A.x + Cc.x) / 2, (A.y + Cc.y) / 2);
  return (
    <Sim name="RackedFrame" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-2.9, 7]} y={[-0.7, 3.7]} aspect={0.444} axes={false} grid={false} label={`מסגרת ABCD עם זווית ${t} מעלות בפינה A, ושני אלכסונים`}>
          <Shape pts={[A, B, Cc, D]} width={5} /><Line a={A} b={Cc} color={C.b} /><Line a={B} b={D} color={C.c} />
          <Arc at={A} rpx={20} a={0} b={t} stroke={C.d} />
          <Corner at={A} name="A" from={o} /><Corner at={B} name="B" from={o} /><Corner at={Cc} name="C" from={o} />
          <Handle at={D} name="D" label="D" color={C.a} ldx={-18} ldy={-8} valueText={`זווית ${t} מעלות`} onMove={(z) => move((Math.atan2(Math.max(z.y, 0), z.x) * 180) / Math.PI)} onArrow={(dx, dy) => move(t - (dx + dy) * 2)} />
        </Plot></>}>
      <Controls><Slider label="הזווית בפינה $A$" value={t} min={40} max={140} step={1} show={`${t}^\\circ`} onChange={move} /></Controls>
      <Live items={[{ text: `$AC=${fmt(ac, 2)}$`, tone: C.b }, { text: `$BD=${fmt(bd, 2)}$`, tone: C.c }, { text: `$AC^2+BD^2=${fmt(ac * ac + bd * bd, 1)}$`, strong: true }]} />
      <Reply {...frameReply(g, lo <= 75 && hi >= 105)} />
    </Sim>
  );
}
