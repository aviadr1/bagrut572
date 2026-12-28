import { useState } from 'react';
import { Arrow, C, Dot, Plot } from '../../../lib/plot/Plot';
import { usePlay } from '../../../lib/plot/hooks';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { cTex, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from '../sequences/talk';
import { CENTRE, COUNTS, endReply, gap, SHORT, walk, type EndGuess } from './02-sums.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/ShorterSteps.json';

const wording = bindMoment(wordingData, 'complex-sequences/ShorterSteps', ['start', 'point', 'never'], 2);

/** Moment 3: steps that also get shorter lead to one point. */
export default function ShorterSteps() {
  const [guess, setGuess] = useState<EndGuess | ''>(''); const [n, setN] = useState(3); const [seen, setSeen] = useState<number[]>([1]); const pts = walk(SHORT.deg, n, SHORT.r); const done = seen.includes(40);
  const go = (v: number) => { setN(v); setSeen((s) => join(s, passed(COUNTS, 1, v))); }; const { play, stop } = usePlay((v) => go(Math.round(v)));
  return (
    <Sim name="ShorterSteps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.75, 1.95]} y={[-0.45, 1.9]} aspect={2.35 / 2.7} xName="Re" yName="Im" label={`${n} צעדים מתקצרים`}>
          {pts.slice(1).map((q, i) => <Arrow key={i} a={pts[i]!} b={q} stroke={i % 2 ? C.d : C.a} width={Math.max(1.5, 3 * SHORT.r ** i)} head={10 * SHORT.r ** (i / 2)} />)}
          <Dot at={p(0, 0)} r={6} fill={C.fg} />
          {done ? <Dot at={CENTRE} r={7} fill={C.b} /> : <Dot at={pts[n]!} r={6} fill={C.b} />}
        </Plot></>}>
      <Controls>
        <Slider label="צעדים" value={n} min={1} max={40} onChange={(v) => { stop(); go(v); }} />
        <Row><Btn primary onClick={() => play(1, 40, 6000)}>לכו $40$ צעדים</Btn></Row>
      </Controls>
      <Live items={[{ text: `אורך הצעד $${fmt(SHORT.r ** (n - 1), 3)}$`, tone: C.a }, { text: `$S_{${n}}\\approx${cTex(pts[n]!)}$`, tone: C.b, strong: true }]} />
      <Reply {...endReply(guess, done)} />
      {done && <Found caption={wording.caption} head={wording.headers} rows={COUNTS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === n, cells: [`$${k}$`, `$${fmt(gap(k), 3)}$`] }))} />}
    </Sim>
  );
}
