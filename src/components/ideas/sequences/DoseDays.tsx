import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { DAILY, DAYS, dose, doseReply, FIRST, LEVEL, STAY, type DoseGuess } from './04-recursion-and-subsequences.story';

/** Moment 3: the first dose changes the way, not the level at the end. */
export default function DoseDays() {
  const [guess, setGuess] = useState<DoseGuess | ''>(''); const [f, setF] = useState(100); const [went, setWent] = useState<Record<number, number>>({ 100: 1 }); const [ends, setEnds] = useState<number[]>([]); const d = went[f] ?? 1;
  const go = (v: number) => { setWent((w) => ({ ...w, [f]: v })); if (v === DAYS) setEnds((e) => (e.includes(f) ? e : [...e, f])); }; const done = ends.includes(100) && ends.includes(200);
  return (
    <Sim name="DoseDays" title="כמות התרופה בגוף" ask="בכל יממה נשארים בגוף $0.435$ מהתרופה, ואז לוקחים עוד $100$ מ״ג. בחרו כמה לוקחים ביום הראשון."
      stage={<>
        <Guess ask="אם ביום הראשון לוקחים $200$ מ״ג ולא $100$, כמה תרופה תהיה בגוף ביום השמיני?" value={guess} onChange={setGuess} options={[['double', 'פי $2$'], ['hundred', '$100$ מ״ג יותר'], ['none', 'כמעט אותו דבר']]} />
        <Plot x={[-0.9, 9.4]} y={[-45, 450]} aspect={0.8} xName="n" yName="" label={`הכמות מיד אחרי הנטילה ביום ${d}, כשביום הראשון לקחו ${f}`}>
          <Label at={p(0, 450)} text="מ״ג" anchor="start" dx={8} dy={16} fill={C.muted} size={15} />
          {done && <Seg a={p(0, LEVEL)} b={p(9.4, LEVEL)} stroke={C.fg} width={1.5} dash="6 5" />}
          {FIRST.filter((v) => went[v] !== undefined).map((v) => { const pts = Array.from({ length: went[v]! }, (_, i) => p(i + 1, dose(v, i + 1))); const on = v === f; return <g key={v} opacity={on ? 1 : 0.45}><Poly pts={pts} stroke={on ? C.b : C.a} width={2} />{pts.map((q) => <Dot key={q.x} at={q} r={4} fill={on ? C.b : C.a} />)}</g>; })}
          <Dot at={p(d, dose(f, d))} r={6.5} fill={C.b} /><Label at={p(d, dose(f, d))} text={fmt(dose(f, d), 0)} anchor="middle" dx={0} dy={f === 100 ? 25 : -14} fill={C.b} size={17} />
        </Plot></>}>
      <Controls>
        <Row label="ביום הראשון">{FIRST.map((v) => <Btn key={v} on={v === f} onClick={() => { setF(v); setWent((w) => ({ ...w, [v]: w[v] ?? 1 })); }}>{`$${v}$`}</Btn>)}</Row>
        <Slider label="יום" value={d} min={1} max={DAYS} onChange={go} />
      </Controls>
      <Live items={[{ text: d > 1 ? `$${STAY}\\cdot${fmt(dose(f, d - 1), 0)}+${DAILY}$` : 'היום הראשון' }, { text: `בגוף: $${fmt(dose(f, d), 0)}$ מ״ג`, tone: C.b, strong: true }]} />
      <Reply {...doseReply(guess, done)} />
      <Found caption="הכמות בגוף לפי הכמות ביום הראשון" head={['יום $1$', 'יום $3$', 'יום $8$']} rows={FIRST.map((v) => ({ key: String(v), seen: ends.includes(v), now: v === f, cells: [`$${v}$`, `$${fmt(dose(v, 3), 1)}$`, `$${fmt(dose(v, 8), 1)}$`] }))} />
    </Sim>
  );
}
