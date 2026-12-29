import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim } from '../../../lib/plot/ui';
import { eq, fmt, p } from '../../../lib/plot/math';
import { Guess, Reply } from '../Story';
import { walk, walkReply, type WalkGuess } from './01-exponential.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/StraightSteps.json';

const wording = bindMoment(wordingData, 'exp-log/StraightSteps', ['below', 'on', 'above'], 0);

/** Moment 3, the reason: climb with slope = height, frozen during each step. The heights are the bank's money. */
export default function StraightSteps() {
  const [guess, setGuess] = useState<WalkGuess>(''); const [n, setN] = useState(2); const [k, setK] = useState(1); const pts = walk(n).map((q) => p(q.x, q.y)); const at = pts[k]!; const from = pts[k - 1]; const h = n === 1 ? '1' : `\\frac1{${n}}`;
  const next = k < n ? at.y : undefined;
  return (
    <Sim name="StraightSteps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.12, 1.28]} y={[-0.3, 3]} aspect={0.9} label={`${k} מתוך ${n} צעדים ישרים מגובה 1`}>
          <Fn f={Math.exp} from={0} to={1} stroke={C.a} dash="7 6" width={2.25} />
          {next !== undefined && <Seg a={at} b={pts[k + 1]!} stroke={C.muted} width={2} dash="2 5" />}
          <Poly pts={pts.slice(0, k + 1)} stroke={C.b} width={3.5} />
          {n <= 12 && pts.slice(0, k).map((q) => <Dot key={q.x} at={q} r={4} fill={C.b} />)}
          <Dot at={at} r={6.5} fill={C.b} /><Label at={at} text={fmt(at.y, 3)} anchor="start" dx={6} dy={24} fill={C.b} size={17} />
        </Plot></>}>
      <Controls>
        <Row label="צעדים">{[1, 2, 4, 12, 100].map((m) => <Btn key={m} on={m === n} onClick={() => { setN(m); setK(0); }}>{`$${m}$`}</Btn>)}</Row>
        <Row><Btn primary onClick={() => setK(k < n ? k + 1 : 0)}>{k < n ? 'עוד צעד' : 'מההתחלה'}</Btn><Btn onClick={() => setK(n)}>עד הסוף</Btn></Row>
      </Controls>
      <Readout lines={[
        k === 0 ? `אנחנו בגובה $1$, ולכן השיפוע $1$. אורך הצעד $${h}$.` : `בצעד ${fmt(k)} יצאנו מגובה $${fmt(from!.y, 3)}$, בשיפוע $${fmt(from!.y, 3)}$. עלינו $${fmt(from!.y, 3)}\\cdot${h}$, והגובה נכפל ב $1+${h}$.`,
        k > 0 && `$\\left(1+${h}\\right)^{${k}}${eq((1 + 1 / n) ** k, 3)}$`,
      ]} />
      <Reply {...walkReply(guess, n, k)} />
    </Sim>
  );
}
