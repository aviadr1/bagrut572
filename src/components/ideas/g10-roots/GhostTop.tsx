import { useState } from 'react';
import { C, Dot, Fn, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { topReply, under, type GhostGuess } from './04-investigation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/GhostTop.json';

const wording = bindMoment(wordingData, 'g10-roots/GhostTop', ['min', 'max', 'none'], 0);

/** The derivative is zero at x = 4, where the graph does not exist. */
export default function GhostTop() {
  const [guess, setGuess] = useState<GhostGuess | ''>(''); const [x, setX] = useState(0); const [seen, see] = useSeen<number>([0]);
  const go = (v: number) => { setX(v); see(v); }; const u = under(x), ok = u >= 0; const g = (t: number) => Math.sqrt(under(t));
  return (
    <Sim name="GhostTop" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1, 9]} y={[-5.5, 13]} aspect={0.85} label={`הפרבולה והשורש שלה. ב־x=${x} מתחת לשורש ${u}`}>
          <Fn f={under} stroke={C.b} width={2} dash="6 5" /><Fn f={g} to={2} stroke={C.a} width={3.5} /><Fn f={g} from={6} stroke={C.a} width={3.5} />
          <Dot at={p(2, 0)} r={4.5} fill={C.a} /><Dot at={p(6, 0)} r={4.5} fill={C.a} />
          <Dot at={p(x, u)} r={6} fill={C.b} />{ok && <Dot at={p(x, g(x))} r={6} fill={C.d} />}
        </Plot></>}>
      <Controls><Slider label="$x$" value={x} min={0} max={8} onChange={go} /></Controls>
      <Live items={[{ text: `מתחת לשורש: $${u}$`, tone: C.b }, { text: ok ? `גובה הגרף: $${fmt(g(x))}$` : 'אין גרף', tone: C.d, strong: true }]} />
      <Reply {...topReply(guess, seen.includes(4))} />
    </Sim>
  );
}
