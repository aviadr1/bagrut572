import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Reply } from '../Story';
import { doubleReply, reach, reachReply, type DoubleGuess, type ReachGuess } from './01-exponential.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/TangentReach1.json';
import otherWordingData from '../../../data/moments/exp-log/TangentReach2.json';

const wording = bindMoment(wordingData, 'exp-log/TangentReach1', ['more', 'same', 'less'], 0);
const otherWording = bindMoment(otherWordingData, 'exp-log/TangentReach2', ['half', 'one', 'two', 'show'], 0);

/** Moment 4: how far to the left the tangent of e^{cx} meets the axis. */
export default function TangentReach({ c = 1 }: { c?: 1 | 2 }) {
  const lo = c === 1 ? -2 : -1.4; const hi = c === 1 ? 1.8 : 0.9; const start = c === 1 ? 0 : 0.6;
  const [x, setX] = useState(start); const [g1, setG1] = useState<ReachGuess>(''); const [g2, setG2] = useState<DoubleGuess>(''); const [moved, setMoved] = useState(false);
  const y = Math.exp(c * x); const m = c * y; const foot = p(x - reach(c), 0); const show = c === 1 || g2 !== ''; const move = (v: number) => { const t = snap(clamp(v, lo, hi), 0.1); setX(t); if (Math.abs(t - start) >= 0.95) setMoved(true); };
  return (
    <Sim name={`TangentReach${c}`} title={c === 1 ? wording.title : otherWording.title} ask={c === 1 ? wording.instructions : otherWording.instructions}
      stage={<>
        {c === 1 ? <Guess ask={wording.question} value={g1} onChange={setG1} options={wording.options} />
          : <Guess ask={otherWording.question} value={g2} onChange={setG2} options={otherWording.options} />}
        <Plot x={[-3.2, 3]} y={[-0.8, 6.6]} aspect={0.95} label={`הגרף של e בחזקת ${c === 1 ? '' : '2'}x, נקודה עליו והמשיק בה`}>
          <Fn f={(t) => Math.exp(c * t)} stroke={C.a} />
          <Seg a={p(x, 0)} b={p(x, y)} stroke={C.c} width={3} dash="5 5" />
          {show && <><Seg a={p(x - 6, y - 6 * m)} b={p(x + 6, y + 6 * m)} stroke={C.b} width={2.25} /><Seg a={foot} b={p(x, 0)} stroke={C.d} width={6} /><Dot at={foot} r={5} fill={C.b} />
            <Label at={p(x - reach(c) / 2, 0)} text={c === 1 ? '1' : '½'} anchor="middle" dx={0} dy={24} fill={C.d} size={19} /></>}
          {y < 0.8 ? <Label at={p(x, y)} text={fmt(y)} anchor="middle" dx={0} dy={-18} fill={C.c} /> : <Label at={p(x, y / 2)} text={fmt(y)} dx={9} dy={5} fill={C.c} />}
          <Handle at={p(x, y)} name="נקודה על הגרף" color={C.a} valueText={`גובה ${fmt(y)}${show ? `, שיפוע ${fmt(m)}, מרחק ${fmt(reach(c))}` : ''}`} onMove={(q) => move(q.x)} onArrow={(dx, dy) => move(x + (dx + dy) * 0.1)} />
        </Plot></>}>
      <Controls><Slider label="המקום $x$" value={x} min={lo} max={hi} step={0.1} show={fmt(x)} onChange={move} /></Controls>
      {show && <Readout lines={[`גובה $${fmt(y)}$, שיפוע $${fmt(m)}$`, `גובה חלקי שיפוע הוא המרחק: $${c === 1 ? '1' : '\\frac12'}$`]} />}
      <Reply {...(c === 1 ? reachReply(g1, moved) : doubleReply(g2))} />
    </Sim>
  );
}
