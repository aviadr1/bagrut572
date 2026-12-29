import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Ring } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { cis, p, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { FAR, farReply, place, term, type FarGuess } from './03-roots-as-sequence.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/FarTerm.json';

const wording = bindMoment(wordingData, 'complex-sequences/FarTerm', ['new', 'three', 'four'], 3);

const O = p(0, 0); const six = [1, 2, 3, 4, 5, 6].map((m) => toP(term(m)));
/** Moment 3: a far term of a closed sequence is read like an hour. */
export default function FarTerm() {
  const [guess, setGuess] = useState<FarGuess | ''>(''); const [m, setM] = useState(1); const [seen, setSeen] = useState<number[]>([]); const go = (v: number) => { setM(v); if ((FAR as readonly number[]).includes(v)) setSeen((s) => join(s, [v])); };
  return (
    <Sim name="FarTerm" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3.1, 3.1]} aspect={0.9} xName="Re" yName="Im" label={`האיבר ${m} נמצא במקום של האיבר ${place(m)}`}>
          <Ring at={O} r={2} dash="5 5" /><Poly close pts={six} stroke={C.a} width={2} />
          {six.map((q, i) => <g key={i}><Dot at={q} r={5.5} /><Label at={toP({ r: 2.45, deg: 60 * i + (i % 3 ? 0 : 9) })} text={`a_${i + 1}`} anchor="middle" dx={0} dy={5} fill={C.a} /></g>)}
          <Dot at={six[place(m) - 1]!} r={9} fill={C.b} />
        </Plot></>}>
      <Controls>
        <Slider label="מספר האיבר" value={Math.min(m, 24)} min={1} max={24} show={String(m)} onChange={go} />
        <Row label="לקפוץ אל">{FAR.map((v) => <Btn key={v} on={v === m} onClick={() => go(v)}>{`$a_{${v}}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `מ $a_1$ יש $${m - 1}$ צעדים` }, { text: `$a_{${m}}=${cis(term(m))}$`, tone: C.b, strong: true }]} />
      <Reply {...farReply(guess, seen.includes(100))} />
      <Found caption={wording.caption} head={wording.headers} rows={FAR.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === m, cells: [`$a_{${v}}$`, `$${v - 1}$`, `$${(v - 1) % 6}$`] }))} />
    </Sim>
  );
}
