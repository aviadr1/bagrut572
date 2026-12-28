import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { short } from './shapes';
import { countReply, POINTS, type CountGuess } from './03-equations.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/LostZero.json';

const wording = bindMoment(wordingData, 'g10-algebra/LostZero', ['one', 'two', 'all'], 3);

/** Moment 2: x^2 = 5x holds twice, and dividing by x forgets one of them. */
export default function LostZero() {
  const [guess, setGuess] = useState<CountGuess | ''>(''); const [x, setX] = useState(2); const [seen, setSeen] = useState<number[]>([]);
  const go = (v: number) => { setSeen((s) => join(s, passed(POINTS, x, v))); setX(v); }; const same = x * x === 5 * x;
  return (
    <Sim name="LostZero" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.5, 6.5]} y={[-7, 38]} aspect={0.85} label={`כאשר x הוא ${x}, הריבוע הוא ${x * x} ופי חמישה הוא ${5 * x}`}>
          <Fn f={(t) => t * t} stroke={C.a} /><Fn f={(t) => 5 * t} stroke={C.c} />
          {!same && <Seg a={p(x, x * x)} b={p(x, 5 * x)} stroke={C.b} width={3} dash="5 4" />}
          <Dot at={p(x, x * x)} r={6} fill={C.a} /><Dot at={p(x, 5 * x)} r={6} fill={C.c} />{same && <Dot at={p(x, x * x)} r={9} fill={C.b} />}
        </Plot></>}>
      <Controls><Slider label="$x$" value={x} min={-1} max={6} step={0.5} show={short(x)} onChange={go} /></Controls>
      <Live items={[{ text: `$x^2=${short(x * x)}$`, tone: C.a }, { text: `$5x=${short(5 * x)}$`, tone: C.c }, { text: same ? 'שווים' : 'לא שווים', tone: same ? C.b : undefined, strong: true }]} />
      <Reply {...countReply(guess, seen.includes(0) && seen.includes(5))} />
      <Found caption={wording.caption} head={wording.headers} rows={POINTS.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === x, cells: [`$${q}$`, `$${q * q}$`, `$${5 * q}$`] }))} />
    </Sim>
  );
}
