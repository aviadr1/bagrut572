import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { edges, overhang, STACKS, stackReply, type StackGuess } from './04-integrals.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/BookStack.json';

const wording = bindMoment(wordingData, 'exp-log/BookStack', ['one', 'two', 'any'], 2);

/** Books that hang past the table: 1/2, 1/4, 1/6 ... of a length each. */
export default function BookStack() {
  const [guess, setGuess] = useState<StackGuess | ''>(''); const [n, setN] = useState(1); const [seen, see] = useSeen<number>([1]); const go = (v: number) => { setN(v); see(v); };
  const h = Math.min(0.24, 1.75 / n); const far = overhang(n); const cm = (k: number) => fmt(overhang(k), k > 100 ? 3 : 2);
  return (
    <Sim name="BookStack" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1.1, 3.5]} y={[-0.75, 2.2]} aspect={0.62} axes={false} grid={false} label={`${n} ספרים. העליון מגיע ${fmt(far)} אורכי ספר מעבר לשולחן`}>
          <Poly close pts={[p(-1.1, 0), p(0, 0), p(0, -0.75), p(-1.1, -0.75)]} stroke={C.muted} width={1.5} fill={C.muted} fillOpacity={0.3} />
          {edges(n).map((x, i) => { const y = (n - 1 - i) * h; return <Poly key={i} close pts={[p(x - 1, y), p(x, y), p(x, y + h), p(x - 1, y + h)]} stroke={i === 0 ? C.b : C.a} width={n > 60 ? 0.6 : 1.5} fill={i === 0 ? C.b : C.a} fillOpacity={0.35} />; })}
          <Seg a={p(0, -0.35)} b={p(far, -0.35)} stroke={C.b} width={4} />
          <Seg a={p(far, -0.45)} b={p(far, n * h)} stroke={C.b} width={1.25} dash="4 4" />
          <Label at={p(far, -0.35)} text={cm(n)} dx={9} dy={5} fill={C.b} size={17} />
          {[1, 2, 3].map((k) => <Seg key={k} a={p(k, -0.44)} b={p(k, -0.26)} stroke={C.fg} width={2} />)}
        </Plot></>}>
      <Controls><Row label="ספרים">{STACKS.map((k) => <Btn key={k} on={k === n} onClick={() => go(k)}>{`$${k}$`}</Btn>)}</Row></Controls>
      <Live items={[{ text: `בליטה: $${cm(n)}$ אורכי ספר`, tone: C.b, strong: true }]} />
      <Reply {...stackReply(guess, seen.includes(227))} />
      <Found caption={wording.caption} head={wording.headers} rows={STACKS.map((k) => ({ key: String(k), cells: [`$${k}$`, `$${cm(k)}$`], seen: seen.includes(k), now: k === n }))} />
    </Sim>
  );
}
