import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Ring } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { hour, HOURS, jumpReply, JUMPS, visits, type JumpGuess } from './03-roots-as-sequence.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/ClockJumps.json';

const wording = bindMoment(wordingData, 'complex-sequences/ClockJumps', ['three', 'six', 'all'], 2);

const at = (h: number, r = 1) => toP({ r, deg: 90 - 30 * h });
/** Moment 2: which jumps visit every hour. */
export default function ClockJumps() {
  const [guess, setGuess] = useState<JumpGuess | ''>(''); const [k, setK] = useState(3); const [n, setN] = useState(1); const [seen, setSeen] = useState<number[]>([]); const all = visits(k); const back = n === all;
  const go = (v: number) => { setN(v); if (v === all) setSeen((s) => join(s, [k])); }; const been = Array.from({ length: n + 1 }, (_, i) => hour(k, i));
  return (
    <Sim name="ClockJumps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.35, 1.35]} aspect={0.95} axes={false} grid={false} label={`קפיצות של ${k} שעות, עד עכשיו ${n}`}>
          <Ring at={p(0, 0)} r={1} />
          {been.slice(1).map((h, i) => <Arrow key={i} a={at(been[i]!)} b={at(h, 0.97)} stroke={i === n - 1 ? C.b : C.a} width={2.25} head={10} />)}
          {Array.from({ length: HOURS }, (_, i) => i + 1).map((h) => <g key={h}><Dot at={at(h)} r={been.includes(h) ? 7 : 4} fill={been.includes(h) ? C.a : C.muted} /><Label at={at(h, 1.18)} text={String(h)} anchor="middle" dx={0} dy={5} fill={been.includes(h) ? C.a : C.muted} size={17} /></g>)}
        </Plot></>}>
      <Controls>
        <Row label="קפיצה">{JUMPS.map((j) => <Btn key={j} on={j === k} onClick={() => { setK(j); setN(1); }}>{`$${j}$`}</Btn>)}</Row>
        <Row><Btn primary onClick={() => go(back ? 1 : n + 1)}>{back ? 'מההתחלה' : 'עוד קפיצה'}</Btn><Btn onClick={() => go(all)}>עד שחוזרים</Btn></Row>
      </Controls>
      <Live items={[{ text: `עברו $${n * k}$ שעות` }, { text: `ביקרנו ב־$${new Set(been).size}$ שעות`, tone: C.a, strong: true }]} />
      <Reply {...jumpReply(guess, seen.includes(5))} />
      <Found caption={wording.caption} head={wording.headers} rows={JUMPS.map((j) => ({ key: String(j), seen: seen.includes(j), now: j === k, cells: [`$${j}$`, `$${visits(j)}$`] }))} />
    </Sim>
  );
}
