import { useState } from 'react';
import { C, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { Corner, Line, Shape } from './draw';
import { fromDiagonals, INNER, inner, middles, squareReply, type Inner, type SquareGuess } from './02-midsegment.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/SquareInside.json';

const wording = bindMoment(wordingData, 'g10-geometry/SquareInside', ['only', 'equal', 'both'], 2);

/** Moment 2: the diagonals of the outer shape decide what the inner one is. */
export default function SquareInside() {
  const [g, setG] = useState<SquareGuess | ''>(''); const [a, setA] = useState(8); const [b, setB] = useState(5); const [t, setT] = useState(60); const [seen, see] = useSeen<Inner>(['par']);
  const move = (x: number, y: number, z: number) => { setA(x); setB(y); setT(z); see(inner(x, y, z)); };
  const q = fromDiagonals(a, b, t), k = inner(a, b, t), [A, B, Cc, D] = q, o = p(0, 0);
  return (
    <Sim name="SquareInside" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-4.6, 6.8]} y={[-5.3, 3.9]} aspect={0.807} axes={false} grid={false} label={`מרובע עם אלכסונים ${a} ו־${b} וזווית ${t} מעלות ביניהם. בפנים ${INNER.find(([x]) => x === k)![2]}`}>
          <Shape pts={q} /><Shape pts={middles(q)} color={C.b} fill={0.25} /><Line a={A} b={Cc} color={C.c} dash="6 5" /><Line a={B} b={D} color={C.d} dash="6 5" />
          {([[A, 'A'], [B, 'B'], [Cc, 'C'], [D, 'D']] as const).map(([at, n]) => <Corner key={n} at={at} name={n} from={o} />)}
        </Plot></>}>
      <Controls>
        <Slider label="$AC$" value={a} min={4} max={8} step={1} show={`${a}`} onChange={(v) => move(v, b, t)} />
        <Slider label="$BD$" value={b} min={4} max={8} step={1} show={`${b}`} onChange={(v) => move(a, v, t)} />
        <Slider label="הזווית ביניהם" value={t} min={50} max={130} step={10} show={`${t}^\\circ`} onChange={(v) => move(a, b, v)} />
      </Controls>
      <Live items={[{ text: `הצלעות הפנימיות: $${a / 2}$ ו־$${b / 2}$`, tone: C.b }, { text: `עכשיו בפנים: ${INNER.find(([x]) => x === k)![2]}`, strong: true }]} />
      <Reply {...squareReply(g, seen.includes('square'))} />
      <Found caption={wording.caption} head={wording.headers} rows={INNER.map(([id, d, what]) => ({ key: id, cells: [d, what], seen: seen.includes(id), now: id === k }))} />
    </Sim>
  );
}
