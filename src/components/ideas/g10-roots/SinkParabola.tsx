import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { gap, LEVELS, sinkReply, type SinkGuess } from './01-meet-root.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/SinkParabola.json';

const wording = bindMoment(wordingData, 'g10-roots/SinkParabola', ['below', 'axis', 'torn'], 2);

/** A parabola sinks under the axis and tears the graph of its root. */
export default function SinkParabola() {
  const [guess, setGuess] = useState<SinkGuess | ''>(''); const [c, setC] = useState(4); const [seen, see] = useSeen<number>([4]);
  const go = (v: number) => { setC(v); see(v); }; const e = gap(c) / 2; const f = (x: number) => x * x + c; const g = (x: number) => Math.sqrt(f(x));
  return (
    <Sim name="SinkParabola" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-5.5, 5.5]} y={[-10, 9]} aspect={0.95} label={`פרבולה שקודקודה בגובה ${c}, והגרף של השורש שלה. רוחב הרווח ${fmt(gap(c))}`}>
          <Fn f={f} stroke={C.b} width={2} dash="6 5" />
          <Fn f={g} to={-e} stroke={C.a} width={3.5} /><Fn f={g} from={e} stroke={C.a} width={3.5} />
          <Dot at={p(0, c)} r={5} fill={C.b} />
          {e > 0 && <><Seg a={p(-e, 0)} b={p(e, 0)} stroke={C.d} width={5} /><Dot at={p(-e, 0)} r={5} fill={C.a} /><Dot at={p(e, 0)} r={5} fill={C.a} /></>}
        </Plot></>}>
      <Controls><Slider label="גובה הקודקוד" value={c} min={-9} max={4} onChange={go} /></Controls>
      <Live items={[{ text: `קודקוד הפרבולה בגובה $${c}$`, tone: C.b }, { text: e ? `רווח ברוחב $${fmt(gap(c))}$` : 'אין רווח', tone: C.d, strong: true }]} />
      <Reply {...sinkReply(guess, seen.some((v) => v < 0))} />
      <Found caption={wording.caption} head={wording.headers} rows={LEVELS.map((v) => ({ key: String(v), cells: [`$${v}$`, `$${fmt(gap(v))}$`], seen: seen.includes(v), now: v === c }))} />
    </Sim>
  );
}
