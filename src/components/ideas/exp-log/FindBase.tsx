import { useState } from 'react';
import { C, Fn, Label, Plot, Seg, Dot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Reply } from '../Story';
import { meetReply, ratio, type MeetGuess } from './01-exponential.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/FindBase.json';

const wording = bindMoment(wordingData, 'exp-log/FindBase', ['2.3', '2.5', '2.7'], 0);

/** Moment 3: look for the base in which slope and height are equal. */
export default function FindBase() {
  const [guess, setGuess] = useState<MeetGuess>(''); const [a, setA] = useState(2); const k = ratio(a); const reply = meetReply(guess, a); const set = (v: number) => setA(snap(clamp(v, 2, 3), 0.001));
  return (
    <Sim name="FindBase" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={(g) => { setGuess(g as MeetGuess); set(Number(g)); }} options={wording.options} />
        <Plot x={[-1.1, 1.9]} y={[-0.35, 2.65]} aspect={0.95} label={`הגרף של ${fmt(a, 3)} בחזקת x ליד x=0, עם הגובה 1 והשיפוע`}>
          <Seg a={p(-2, 1 - 2 * k)} b={p(3, 1 + 3 * k)} stroke={C.muted} width={1.25} dash="5 5" />
          <Fn f={(t) => a ** t} stroke={C.a} />
          <Seg a={p(0, 0)} b={p(0, 1)} stroke={C.b} width={5} /><Seg a={p(0, 1)} b={p(1, 1)} stroke={C.fg} width={2} />
          <Seg a={p(1, 1)} b={p(1, 1 + k)} stroke={reply.done ? C.b : C.c} width={5} /><Seg a={p(0.93, 2)} b={p(1.07, 2)} stroke={C.fg} width={2} />
          <Label at={p(0, 0.5)} text="1" anchor="end" dx={-9} dy={5} fill={C.b} />
          <Label at={p(1, 1 + k / 2)} text={fmt(k, 3)} dx={11} dy={5} fill={reply.done ? C.b : C.c} size={17} />
          <Dot at={p(0, 1)} r={6} fill={C.a} />
        </Plot></>}>
      <Controls>
        <Slider label="הבסיס $a$" value={a} min={2} max={3} step={0.01} show={fmt(a, 3)} onChange={set} />
        <Row label="כיוון עדין">{[-0.01, -0.001, 0.001, 0.01].map((d) => <Btn key={d} onClick={() => set(a + d)}>{`$${d > 0 ? '+' : '-'}${Math.abs(d)}$`}</Btn>)}</Row>
      </Controls>
      <Reply {...reply} />
    </Sim>
  );
}
