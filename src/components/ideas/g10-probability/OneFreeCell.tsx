import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { ALL, cells, freeReply, MUSIC, possible, SPORT, STOPS, type FreeGuess } from './02-table.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/OneFreeCell.json';

const wording = bindMoment(wordingData, 'g10-probability/OneFreeCell', ['zero', 'one', 'two'], 4);

const num = (v: number) => String(v).replace('-', '\u2212');
/** All the sums are given. One number inside decides the other three. */
export default function OneFreeCell() {
  const [guess, setGuess] = useState<FreeGuess | ''>(''); const [m, setM] = useState(30); const [moved, setMoved] = useState(false); const [seen, setSeen] = useState<number[]>([]);
  const c = cells(m), ok = possible(m), go = (v: number) => { setSeen((s) => join(s, passed(STOPS, m, v))); setM(v); setMoved(true); };
  const at = { both: p(6.6, 4.5), music: p(3.8, 4.5), sport: p(6.6, 2.7), none: p(3.8, 2.7) } as const;
  return (
    <Sim name="OneFreeCell" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[0, 10.4]} y={[0, 6.6]} aspect={0.56} axes={false} grid={false} label={moved ? `גם וגם ${c.both}, רק ספורט ${c.sport}, רק מנגנים ${c.music}, אף אחד ${c.none}` : 'טבלה של ספורט ונגינה. ארבע המשבצות עוד ריקות'}>
          <Poly close pts={[p(5.2, 3.6), p(8, 3.6), p(8, 5.4), p(5.2, 5.4)]} stroke={C.b} fill={C.b} fillOpacity={0.18} width={2} />
          {[2.4, 5.2, 8].map((x) => <Seg key={x} a={p(x, 0.2)} b={p(x, 6.4)} stroke={C.muted} width={1.25} />)}{[1.8, 3.6, 5.4].map((y) => <Seg key={y} a={p(0.2, y)} b={p(10.2, y)} stroke={C.muted} width={1.25} />)}
          <Label at={p(6.6, 5.9)} text="ספורט" anchor="middle" dx={0} dy={5} /><Label at={p(3.8, 5.9)} text="בלי ספורט" anchor="middle" dx={0} dy={5} /><Label at={p(1.3, 5.9)} text="סכום" anchor="middle" dx={0} dy={5} fill={C.muted} />
          <Label at={p(9.15, 4.5)} text="מנגנים" anchor="middle" dx={0} dy={5} size={15} /><Label at={p(9.15, 2.7)} text="לא" anchor="middle" dx={0} dy={5} size={15} /><Label at={p(9.15, 1)} text="סכום" anchor="middle" dx={0} dy={5} fill={C.muted} size={15} />
          {([['both', C.b], ['music', C.a], ['sport', C.a], ['none', C.a]] as const).map(([k, tone]) => <Label key={k} at={at[k]} text={moved ? num(c[k]) : '?'} anchor="middle" dx={0} dy={7} fill={!moved ? C.muted : c[k] < 0 ? 'var(--bad)' : tone} size={20} />)}
          {([[1.3, 4.5, MUSIC], [1.3, 2.7, ALL - MUSIC], [6.6, 1, SPORT], [3.8, 1, ALL - SPORT], [1.3, 1, ALL]] as const).map(([x, y, v]) => <Label key={`${x}${y}`} at={p(x, y)} text={String(v)} anchor="middle" dx={0} dy={6} fill={C.muted} size={18} />)}
        </Plot></>}>
      <Controls><Slider label="גם ספורט וגם מנגנים" value={m} min={0} max={60} step={5} show={moved ? String(m) : '?'} onChange={go} /></Controls>
      <Live items={[!moved ? { text: 'הזיזו, והמשבצות יתמלאו' } : ok ? { text: 'כל המשבצות מתאימות לסכומים', strong: true } : { text: 'אי אפשר: יצאה כמות שלילית', tone: 'var(--bad)', strong: true }]} />
      <Reply {...freeReply(guess, seen.length > 1)} />
      <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((s) => { const v = cells(s); return { key: String(s), cells: [`$${s}$`, `$${v.sport}$`, `$${v.music}$`, `$${v.none}$`], seen: seen.includes(s), now: moved && s === m }; })} />
    </Sim>
  );
}
