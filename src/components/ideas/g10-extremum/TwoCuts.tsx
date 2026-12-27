import { useState } from 'react';
import { C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { cut, LEN, LEVELS, mergeReply, type MergeGuess } from './01-method.story';

const Stick = ({ y, at }: { y: number; at: number }) => <><Seg a={p(0, y)} b={p(at, y)} stroke={C.b} width={9} /><Seg a={p(at, y)} b={p(LEN, y)} stroke={C.c} width={9} /></>;
/** Two cuts of one stick give the same product. As the product grows they move together, and then there is none. */
export default function TwoCuts() {
  const [guess, setGuess] = useState<MergeGuess | ''>(''); const [k, setK] = useState(9); const [seen, see] = useSeen<number>([9]); const a = cut(k);
  return (
    <Sim name="TwoCuts" title="שני חיתוכים, מכפלה אחת" ask="למעלה: כל נקודה היא מקום חיתוך, והגובה שלה הוא המכפלה. למטה: שני המקלות החתוכים."
      stage={<>
        <Guess ask="מקל באורך $10$. מכפלת החלקים היא $9$ בשני מקומות חיתוך: $1$ ו־$9$. מה יקרה לשני המקומות כשנדרוש מכפלה גדולה יותר?" value={guess} onChange={setGuess} options={[['apart', 'יתרחקו'], ['two', 'תמיד יהיו שניים'], ['merge', 'יתקרבו וייפגשו']]} />
        <Plot x={[-1.2, 11]} y={[-9, 30]} aspect={0.95} axes={false} grid={false} label={a === null ? `אין חיתוך עם מכפלה ${k}` : `חיתוכים ב־${fmt(a)} וב־${fmt(LEN - a)}, מכפלה ${k}`}>
          <Seg a={p(0, 0)} b={p(LEN, 0)} stroke={C.axis} width={1.5} />
          {seen.filter((v) => v !== k && v <= 25).flatMap((v) => [cut(v)!, LEN - cut(v)!].map((x, i) => <Dot key={`${v}${i}`} at={p(x, v)} r={3.5} fill={C.muted} />))}
          <Seg a={p(0, k)} b={p(LEN, k)} stroke={C.a} width={1.75} dash="5 5" />
          <Label at={p(0, k)} text={String(k)} dx={-6} dy={5} anchor="end" fill={C.a} size={17} />
          {a === null ? <Label at={p(5, 12)} text="אין חיתוך כזה" dx={0} dy={0} anchor="middle" /> : <>
            {[a, LEN - a].map((x, i) => <Seg key={i} a={p(x, 0)} b={p(x, k)} stroke={C.muted} width={1.5} dash="3 4" />)}
            <Dot at={p(a, k)} r={7} fill={C.a} /><Dot at={p(LEN - a, k)} r={7} fill={C.a} /><Stick y={-3.2} at={a} /><Stick y={-6.4} at={LEN - a} /></>}
        </Plot></>}>
      <Controls><Slider label="המכפלה שדורשים" value={k} min={9} max={27} onChange={(v) => { setK(v); see(v); }} /></Controls>
      <Live items={a === null ? [{ text: `מכפלה $${k}$`, tone: C.a }, { text: 'אין חיתוך כזה', strong: true }] : [{ text: `מכפלה $${k}$`, tone: C.a }, { text: `חיתוך ב־$${fmt(a)}$ או ב־$${fmt(LEN - a)}$`, strong: true }]} />
      <Reply {...mergeReply(guess, seen.some((v) => v >= 26))} />
      <Found caption="מקומות החיתוך לכל מכפלה" head={['מכפלה', 'מקומות החיתוך']} rows={LEVELS.map((v) => { const c = cut(v); return { key: String(v), seen: seen.includes(v), now: v === k, cells: [`$${v}$`, c === null ? 'אין' : c === 5 ? '$5$ בלבד' : `$${fmt(c)}$ ו־$${fmt(LEN - c)}$`] }; })} />
    </Sim>
  );
}
