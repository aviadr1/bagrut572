import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { doorReply, percent, play, START, type DoorGuess } from './04-tree.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/ThreeDoors.json';

const wording = bindMoment(wordingData, 'g10-probability/ThreeDoors', ['same', 'swap', 'stay'], 3);

/** Every game is played by both plans at once. Exactly one of them wins it. */
export default function ThreeDoors() {
  const [guess, setGuess] = useState<DoorGuess | ''>(''); const [s, setS] = useState(START);
  const g = s.last, stay = s.n - s.swap, share = s.n ? s.swap / s.n : 0.5;
  const bar = (a: number, b: number) => [p(a, 0.35), p(b, 0.35), p(b, 1.25), p(a, 1.25)];
  return (
    <Sim name="ThreeDoors" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[0, 10]} y={[0, 6.9]} aspect={0.68} axes={false} grid={false} label={g ? `אחרי ${s.n} משחקים: החלפה ניצחה ${s.swap} פעמים, הישארות ${stay}` : 'שלוש דלתות סגורות'}>
          {[0, 1, 2].map((d) => { const x = 0.3 + 3.2 * d, car = g?.car === d, mine = g?.pick === d, tone = car ? C.b : C.muted; return <g key={d}>
            <Poly close pts={[p(x, 2.9), p(x + 3, 2.9), p(x + 3, 6.7), p(x, 6.7)]} stroke={tone} fill={tone} fillOpacity={car ? 0.28 : 0.1} width={car ? 2.5 : 1.5} />
            <Label at={p(x + 1.5, 5.6)} text={g ? (car ? 'מכונית' : 'עז') : `${d + 1}`} anchor="middle" dx={0} dy={5} size={18} fill={car ? C.b : C.fg} />
            {g && (mine || g.open === d) && <Label at={p(x + 1.5, 3.8)} text={mine ? 'בחרתם' : 'נפתחה'} anchor="middle" dx={0} dy={5} size={15} fill={mine ? C.a : C.muted} />}</g>; })}
          {s.n > 0 && <><Poly close pts={bar(0.3, 0.3 + 9.4 * share)} stroke={C.b} fill={C.b} fillOpacity={0.45} /><Poly close pts={bar(0.3 + 9.4 * share, 9.7)} stroke={C.a} fill={C.a} fillOpacity={0.45} /></>}
          <Label at={p(0.3, 1.75)} text="החלפה מנצחת" anchor="start" dx={0} dy={5} fill={C.b} size={15} /><Label at={p(9.7, 1.75)} text="הישארות מנצחת" anchor="end" dx={0} dy={5} fill={C.a} size={15} />
        </Plot></>}>
      <Controls><Row><Btn onClick={() => setS((v) => play(v, 1))}>משחק אחד</Btn><Btn onClick={() => setS((v) => play(v, 100))}>עוד 100 משחקים</Btn></Row></Controls>
      <Live items={[{ text: `משחקים: $${s.n}$` }, ...(g && s.n > 0 ? [{ text: `באחרון ניצחה ה${g.car === g.pick ? 'הישארות' : 'החלפה'}`, tone: g.car === g.pick ? C.a : C.b, strong: true }] : [])]} />
      <Reply {...doorReply(guess, s)} />
      <Found caption={wording.caption} head={wording.headers} rows={([['להחליף', s.swap], ['להישאר', stay]] as const).map(([t, k]) => ({ key: t, cells: [t, `$${k}$`, s.n ? `$${percent(k, s.n)}\\%$` : ''], seen: s.n > 0 }))} />
    </Sim>
  );
}
