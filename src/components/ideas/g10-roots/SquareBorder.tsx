import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { grow, growReply, SIDES, strip, type GrowGuess } from './03-derivative.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-roots/SquareBorder.json';

const wording = bindMoment(wordingData, 'g10-roots/SquareBorder', ['one', 'tenth', 'twentieth'], 3);

const f3 = (v: number) => String(Math.round(v * 1000) / 1000);
/** One unit of area is spread along two sides of a square; the longer the side, the thinner the strip. */
export default function SquareBorder() {
  const [guess, setGuess] = useState<GrowGuess | ''>(''); const [s, setS] = useState(1); const [seen, see] = useSeen<number>([1]);
  const go = (v: number) => { setS(v); see(v); }; const d = grow(s), w = s + d;
  const box = (x: number, y: number, a: number, b: number) => [p(x, y), p(x + a, y), p(x + a, y + b), p(x, y + b)];
  return (
    <Sim name="SquareBorder" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.6, 11.4]} y={[-0.6, 11.4]} aspect={0.9} axes={false} grid={false} label={`ריבוע שצלעו ${s}, ומסביבו פס בעובי ${f3(d)} ששטחו יחידה אחת`}>
          <Poly close pts={box(0, 0, w, w)} stroke={C.b} fill={C.b} opacity={0.75} /><Poly close pts={box(0, 0, s, s)} stroke={C.a} fill="var(--surface)" />
          <Label at={p(s / 2, s / 2)} text={String(s * s)} dx={0} dy={5} fill={C.a} />
        </Plot></>}>
      <Controls><Slider label="הצלע" value={s} min={1} max={10} onChange={go} /></Controls>
      <Live items={[{ text: `עובי הפס: $${f3(d)}$`, tone: C.b, strong: true }, { text: `$\\frac1{2\\cdot${s}}=${f3(strip(s))}$`, tone: C.a }]} />
      <Reply {...growReply(guess, seen.includes(10))} />
      <Found caption={wording.caption} head={wording.headers} rows={SIDES.map((v) => ({ key: String(v), cells: [`$${v}$`, `$${f3(grow(v))}$`, `$${f3(strip(v))}$`], seen: seen.includes(v), now: v === s }))} />
    </Sim>
  );
}
