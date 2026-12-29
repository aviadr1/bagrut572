import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { best, LIMITS, limitReply, prod, slope, type LimitGuess } from './01-method.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-extremum/ShortRange.json';

const wording = bindMoment(wordingData, 'g10-extremum/ShortRange', ['mid', 'three', 'five'], 4);

/** The best cut when the first part is limited: at the edge the derivative need not be 0. */
export default function ShortRange() {
  const [guess, setGuess] = useState<LimitGuess | ''>(''); const [m, setM] = useState(1); const [seen, see] = useSeen<number>([1]); const x = best(m); const s = slope(x);
  return (
    <Sim name="ShortRange" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1, 10.8]} y={[-3, 30]} aspect={0.85} yName="" label={`מכפלת החלקים, מותר עד ${m}, הטוב ביותר ב ${x}`}>
          <Fn f={prod} from={0} to={10} stroke={C.muted} width={1.5} dash="4 5" /><Fn f={prod} from={0} to={m} stroke={C.a} width={4} />
          <Seg a={p(m, 0)} b={p(m, 28)} stroke={C.d} width={2} dash="6 5" />
          <Seg a={p(x - 1.4, prod(x) - 1.4 * s)} b={p(x + 1.4, prod(x) + 1.4 * s)} stroke={C.b} width={2.25} />
          <Dot at={p(x, prod(x))} r={7} fill={C.b} /><Label at={p(m, 28)} text="הגבול" dx={8} dy={4} fill={C.d} />
        </Plot></>}>
      <Controls><Slider label="$x$ מותר עד" value={m} min={1} max={9} onChange={(v) => { setM(v); see(v); }} /></Controls>
      <Live items={[{ text: `הטוב ביותר: $x=${x}$`, tone: C.b, strong: true }, { text: `מכפלה $${prod(x)}$`, tone: C.a }, { text: `הנגזרת שם $${s}$` }]} />
      <Reply {...limitReply(guess, seen.some((v) => v === 3) && seen.some((v) => v > 5))} />
      <Found caption={wording.caption} head={wording.headers} rows={LIMITS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === m, cells: [`$${v}$`, `$${best(v)}$`, `$${fmt(prod(best(v)))}$`, `$${slope(best(v))}$`] }))} />
    </Sim>
  );
}
