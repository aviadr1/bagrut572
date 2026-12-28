import { useState } from 'react';
import { C, Dot, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { alwaysReply, FIRST, PRODUCTS, SECOND, ways, type AlwaysGuess } from './01-algebraic-form.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/SquaresOnCircle.json';

const wording = bindMoment(wordingData, 'complex/SquaresOnCircle', ['never', 'some', 'always'], 3);

const GRID = Array.from({ length: 14 * 14 }, (_, k) => p(1 + (k % 14), 1 + Math.floor(k / 14)));
const text = ([x, y]: [number, number]) => `$${x}^2+${y}^2$`;
/** x^2+y^2=n goes through whole points exactly when n is a sum of two squares. */
export default function SquaresOnCircle() {
  const [guess, setGuess] = useState<AlwaysGuess | ''>(''); const [a, setA] = useState<number>(5); const [b, setB] = useState<number>(13); const [seen, setSeen] = useState<number[]>([65]);
  const n = a * b; const w = ways(n); const go = (x: number, y: number) => { setA(x); setB(y); setSeen((s) => join(s, [x * y])); };
  return (
    <Sim name="SquaresOnCircle" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.1, 14.6]} y={[-1.1, 14.6]} aspect={1} grid={false} label={`המעגל שעליו x בריבוע ועוד y בריבוע הם ${n}, והנקודות השלמות שעליו`}>
          {GRID.map((q) => <Dot key={`${q.x},${q.y}`} at={q} r={2} fill={C.muted} stroke="none" opacity={0.55} />)}
          <Ring at={p(0, 0)} r={Math.sqrt(n)} stroke={C.a} width={2.5} />
          {w.map(([x, y], i) => { const c = i ? C.c : C.b; return <g key={x}><Seg a={p(0, y)} b={p(x, y)} stroke={c} width={3} /><Seg a={p(x, 0)} b={p(x, y)} stroke={c} width={3} /><Dot at={p(y, x)} r={5} fill={c} opacity={0.5} /><Dot at={p(x, y)} r={6.5} fill={c} /></g>; })}
          {w.map(([x, y], i) => <Label key={x} at={p(x, y)} text={`(${x},${y})`} dx={8} dy={-10} fill={i ? C.c : C.b} />)}
        </Plot></>}>
      <Controls>
        <Row label="מספר ראשון">{FIRST.map((x) => <Btn key={x} on={x === a} onClick={() => go(x, b)}>{`$${x}$`}</Btn>)}</Row>
        <Row label="מספר שני">{SECOND.map((x) => <Btn key={x} on={x === b} onClick={() => go(a, x)}>{`$${x}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `$${a}\\cdot${b}=${n}$`, tone: C.a }, { text: `מספר הדרכים: $${w.length}$`, strong: true }]} />
      <Reply {...alwaysReply(guess, seen.length === PRODUCTS.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={PRODUCTS.map((q) => ({ key: String(q.n), seen: seen.includes(q.n), now: q.n === n, cells: [`$${q.a}\\cdot${q.b}$`, ...ways(q.n).map(text)] }))} />
    </Sim>
  );
}
