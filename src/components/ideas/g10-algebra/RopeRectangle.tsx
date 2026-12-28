import { useState } from 'react';
import { C, Dot, Fn, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { rect, short } from './shapes';
import { AREAS, HALF, ropeReply, sides, type RopeGuess } from './04-systems.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-algebra/RopeRectangle.json';

const wording = bindMoment(wordingData, 'g10-algebra/RopeRectangle', ['yes', 'one', 'no'], 2);

const COUNT = ['אין', 'מפגש אחד', 'שני מפגשים'];
/** Moment 2: two conditions are two lines on the plane, and the solutions are where they meet. */
export default function RopeRectangle() {
  const [guess, setGuess] = useState<RopeGuess | ''>(''); const [s, setS] = useState(16); const [seen, setSeen] = useState<number[]>([]);
  const at = sides(s); const go = (v: number) => { setSeen((q) => join(q, passed(AREAS, s, v))); setS(v); };
  return (
    <Sim name="RopeRectangle" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1, 11]} y={[-1, 11]} aspect={0.95} label={`שטח ${s}: ${COUNT[at.length]}`}>
          {at[0] !== undefined && <Poly pts={rect(0, 0, at[0], HALF - at[0])} close stroke={C.b} fill={C.b} fillOpacity={0.18} />}
          <Fn f={(x) => HALF - x} from={0} to={10} stroke={C.a} /><Fn f={(x) => (x > 0 ? s / x : NaN)} from={0.5} stroke={C.c} />
          {at.map((x) => <Dot key={x} at={p(x, HALF - x)} r={7} fill={C.b} />)}
        </Plot></>}>
      <Controls><Slider label="השטח הנדרש" value={s} min={9} max={30} onChange={go} /></Controls>
      <Live items={[{ text: '$x+y=10$', tone: C.a }, { text: `$xy=${s}$`, tone: C.c }, { text: at.length === 0 ? 'אין מפגש' : at.length === 1 ? 'מפגש אחד' : `הצלעות: $${short(at[0]!, 1)}$ ו־$${short(at[1]!, 1)}$`, tone: C.b, strong: true }]} />
      <Reply {...ropeReply(guess, seen.includes(25) && seen.includes(30))} />
      <Found caption={wording.caption} head={wording.headers} rows={AREAS.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === s, cells: [`$${q}$`, `$${sides(q).length}$`] }))} />
    </Sim>
  );
}
