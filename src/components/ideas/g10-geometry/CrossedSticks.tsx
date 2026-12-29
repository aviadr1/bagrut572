import { useState } from 'react';
import { C, Dot, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { Corner, Line, Shape } from './draw';
import { crossed, kind, KINDS, STICK, stickReply, type Kind, type StickGuess } from './01-toolbox.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/CrossedSticks.json';

const wording = bindMoment(wordingData, 'g10-geometry/CrossedSticks', ['always', 'middle', 'never'], 2);

/** Moment 2: two equal sticks are the diagonals. Equal is not enough, they must also halve each other. */
export default function CrossedSticks() {
  const [g, setG] = useState<StickGuess | ''>(''); const [u, setU] = useState(1.5); const [v, setV] = useState(2.5); const [seen, see] = useSeen<Kind>(['none']);
  const move = (a: number, b: number) => { setU(a); setV(b); see(kind(a, b)); };
  const q = crossed(u, v), [A, B, Cc, D] = q, o = p(0, 0), k = kind(u, v);
  return (
    <Sim name="CrossedSticks" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-5.4, 5.4]} y={[-3.3, 3.3]} aspect={0.611} axes={false} grid={false} label={`מרובע ABCD שאלכסוניו שווים. עכשיו הוא ${KINDS.find(([x]) => x === k)![2]}`}>
          <Shape pts={q} /><Line a={A} b={Cc} color={C.b} /><Line a={B} b={D} color={C.c} />
          {([[A, 'A'], [B, 'B'], [Cc, 'C'], [D, 'D']] as const).map(([at, n]) => <Corner key={n} at={at} name={n} from={o} />)}<Dot at={o} r={5} fill={C.fg} />
        </Plot></>}>
      <Controls>
        <Slider label="מ $A$ עד החיתוך" value={u} min={1} max={5} step={0.5} show={`${u}`} onChange={(n) => move(n, v)} />
        <Slider label="מ $B$ עד החיתוך" value={v} min={1} max={5} step={0.5} show={`${v}`} onChange={(n) => move(u, n)} />
      </Controls>
      <Live items={[{ text: `$AC=BD=${STICK}$` }, { text: `עכשיו: ${KINDS.find(([x]) => x === k)![2]}`, strong: true }]} />
      <Reply {...stickReply(g, seen.includes('rect') && seen.length > 1)} />
      <Found caption={wording.caption} head={wording.headers} rows={KINDS.map(([id, where, what]) => ({ key: id, cells: [where, what], seen: seen.includes(id), now: id === k }))} />
    </Sim>
  );
}
