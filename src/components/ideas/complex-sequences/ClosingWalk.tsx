import { useState } from 'react';
import { Arrow, C, Dot, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { ANGLES, closeReply, closes, walk, type CloseGuess } from './02-sums.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/ClosingWalk.json';

const wording = bindMoment(wordingData, 'complex-sequences/ClosingWalk', ['never', 'three', 'five'], 3);

/** Moment 2: when does a path of equal steps close. */
export default function ClosingWalk() {
  const [guess, setGuess] = useState<CloseGuess | ''>(''); const [deg, setDeg] = useState(90); const [n, setN] = useState(1); const [seen, setSeen] = useState<number[]>([]); const all = closes(deg); const pts = walk(deg, n);
  const go = (v: number) => { setN(v); if (v === all.n) setSeen((s) => join(s, [deg])); }; const shut = n === all.n;
  return (
    <Sim name="ClosingWalk" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.85, 1.85]} y={[-0.6, 2.05]} aspect={2.65 / 2.7} axes={false} grid={false} label={`${n} צעדים עם פנייה של ${deg} מעלות`}>
          {pts.slice(1).map((q, i) => <Arrow key={i} a={pts[i]!} b={q} stroke={i % 2 ? C.d : C.a} width={3} head={11} />)}
          <Dot at={p(0, 0)} r={7} fill={C.fg} /><Dot at={pts[n]!} r={6} fill={C.b} />
        </Plot></>}>
      <Controls>
        <Row label="פנייה">{ANGLES.map((a) => <Btn key={a} on={a === deg} onClick={() => { setDeg(a); setN(1); }}>{`$${a}^\\circ$`}</Btn>)}</Row>
        <Row><Btn primary onClick={() => go(shut ? 1 : n + 1)}>{shut ? 'מההתחלה' : 'עוד צעד'}</Btn><Btn onClick={() => go(all.n)}>עד שנסגר</Btn></Row>
      </Controls>
      <Live items={[{ text: `צעדים: $${n}$` }, { text: `סך הפניות: $${n * deg}^\\circ$`, tone: C.b, strong: true }]} />
      <Reply {...closeReply(guess, seen.includes(144))} />
      <Found caption={wording.caption} head={wording.headers} rows={ANGLES.map((a) => ({ key: String(a), seen: seen.includes(a), now: a === deg, cells: [`$${a}^\\circ$`, `$${closes(a).n}$`, `$${closes(a).turns}$`] }))} />
    </Sim>
  );
}
