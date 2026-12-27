import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { join, passed } from '../answer';
import { Found, Guess, Live, Reply } from '../Story';
import { short } from './shapes';
import { average, BACK, backReply, hours, WANT, type BackGuess } from './06-fractions.story';

const num = (n: number, d: number) => (Math.abs(n - Number(n.toFixed(d))) < 1e-9 ? `$${short(n, d)}$` : `בערך $${short(n, d)}$`);
/** Moment 1: the average climbs towards 60 and never gets there. */
export default function ReturnTrip() {
  const [guess, setGuess] = useState<BackGuess | ''>(''); const [v, setV] = useState(30); const [seen, setSeen] = useState<number[]>([]);
  const go = (n: number) => { setSeen((s) => join(s, passed(BACK, v, n))); setV(n); };
  return (
    <Sim name="ReturnTrip" title="הלוך וחזור" ask="הלוך: 60 ק״מ ב־30 קמ״ש. בוחרים את מהירות החזור."
      stage={<>
        <Guess ask="באיזו מהירות צריך לחזור כדי שהממוצע של כל הדרך יהיה $60$ קמ״ש?" value={guess} onChange={setGuess} options={[['90', '$90$ קמ״ש'], ['120', '$120$ קמ״ש'], ['never', 'אי אפשר']]} />
        <Plot x={[-42, 330]} y={[-8, 72]} aspect={0.75} xName="v" yName="" label={`בחזור ${v} קמ״ש, הממוצע ${average(v).toFixed(1)}`}>
          <Seg a={p(0, WANT)} b={p(330, WANT)} stroke={C.muted} dash="6 5" />
          <Fn f={(t) => (t > 0 ? average(t) : NaN)} from={1} stroke={C.a} /><Seg a={p(v, 0)} b={p(v, average(v))} stroke={C.b} dash="4 4" /><Dot at={p(v, average(v))} r={7} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="מהירות החזור בקמ״ש" value={v} min={30} max={300} step={30} onChange={go} /></Controls>
      <Live items={[{ text: `שעות בסך הכול: ${num(hours(v), 2)}` }, { text: `ממוצע: ${num(average(v), 1)}`, tone: C.b, strong: true }]} />
      <Reply {...backReply(guess, seen.includes(300))} />
      <Found caption="הזמן והממוצע לפי מהירות החזור" head={['חזור', 'שעות', 'ממוצע']} rows={BACK.map((q) => ({ key: String(q), seen: seen.includes(q), now: q === v, cells: [`$${q}$`, `$${short(hours(q))}$`, `$${short(average(q), 1)}$`] }))} />
    </Sim>
  );
}
