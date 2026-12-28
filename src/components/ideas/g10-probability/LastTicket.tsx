import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { stepsTex, TICKETS, ticketReply, type TicketGuess } from './04-tree.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/LastTicket.json';

const wording = bindMoment(wordingData, 'g10-probability/LastTicket', ['first', 'last', 'same'], 3);

const PLACES = [1, 2, 3, 4], NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי'], L = 0.3, R = 7.7;
/** One winning ticket out of four. A row shows all the draws: who won already, who wins now, and where it is still open. */
export default function LastTicket() {
  const [guess, setGuess] = useState<TicketGuess | ''>(''); const [k, setK] = useState(1); const [seen, see] = useSeen<number>([1]);
  const x = (part: number) => R - ((R - L) * part) / TICKETS, box = (a: number, b: number, y: number) => [p(x(a), y), p(x(b), y), p(x(b), y + 1), p(x(a), y + 1)];
  return (
    <Sim name="LastTicket" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[0, 10]} y={[-0.2, 5.8]} aspect={0.56} axes={false} grid={false} label={`עד המקום ה${NAMES[k - 1]}. בכל שורה החלק שבו זוכים עכשיו`}>
          {PLACES.map((n) => { const y = 4.6 - 1.45 * (n - 1), on = n <= k; return <g key={n}>
            <Label at={p(8.85, y + 0.5)} text={NAMES[n - 1]!} anchor="middle" dx={0} dy={5} fill={on ? C.fg : C.muted} size={15} />
            {on && <>{n > 1 && <Poly close pts={box(0, n - 1, y)} stroke={C.muted} fill={C.muted} fillOpacity={0.12} width={1.25} dash="5 4" />}
              <Poly close pts={box(n - 1, n, y)} stroke={C.b} fill={C.b} fillOpacity={0.45} width={2} />
              {n < TICKETS && <Poly close pts={box(n, TICKETS, y)} stroke={C.a} fill={C.a} fillOpacity={0.2} width={1.25} />}</>}</g>; })}
        </Plot></>}>
      <Controls><Slider label="המקום בתור" value={k} min={1} max={TICKETS} onChange={(v) => { setK(v); PLACES.filter((n) => n <= v).forEach(see); }} /></Controls>
      <Live items={[{ text: 'כבר זכו לפניו' }, { text: 'זוכה עכשיו', tone: C.b, strong: true }, ...(k < TICKETS ? [{ text: 'עוד פתוח', tone: C.a }] : [])]} />
      <Reply {...ticketReply(guess, seen.includes(TICKETS))} />
      <Found caption={wording.caption} head={wording.headers} rows={PLACES.map((n) => ({ key: String(n), cells: [NAMES[n - 1]!, `$${stepsTex(n)}$`, '$\\frac14$'], seen: seen.includes(n), now: n === k }))} />
    </Sim>
  );
}
