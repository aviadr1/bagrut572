import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { farText, kindOf, NAMES, orbitE, orbitR, SPEEDS, speedReply, type SpeedGuess } from './topic.story';

const path = (v: number) => Array.from({ length: 361 }, (_, i) => ((i - 180) * Math.PI) / 180).filter((f) => 1 + orbitE(v) * Math.cos(f) > 0.02).map((f) => { const r = orbitR(v, f); return p(r * Math.cos(f), r * Math.sin(f)); });
/** Moment 2: the same four curves as paths around the sun. Only the launch speed changes. */
export default function OrbitSpeed() {
  const [guess, setGuess] = useState<SpeedGuess>(''); const [v, setV] = useState(1); const [seen, setSeen] = useState<number[]>([1]); const reply = speedReply(guess, seen); const kind = kindOf(orbitE(v));
  const move = (n: number) => { setV(n); setSeen((s) => [...new Set([...s, ...SPEEDS.filter((k) => k >= Math.min(n, v) - 1e-9 && k <= Math.max(n, v) + 1e-9)])]); };
  return (
    <Sim name="OrbitSpeed" title="מסלול סביב השמש לפי מהירות הזריקה" ask="במהירות $1$ הגוף נע סביב השמש במעגל שרדיוסו $1$. (העיגול הכתום הוא השמש.) זרקו אותו מאותה נקודה מהר יותר."
      stage={<>
        <Guess ask="פי כמה צריך להגביר את המהירות כדי שלא יחזור לעולם?" value={guess} onChange={setGuess} options={[['half', 'פחות מפי $1.5$'], ['double', 'פי $2$'], ['ten', 'פי $10$']]} />
        <Plot x={[-8.5, 3]} y={[-4.8, 4.8]} aspect={0.835} axes={false} label={`מסלול במהירות ${fmt(v)}: ${NAMES[kind]}`}>
          {seen.filter((s) => s !== v).map((s) => <Poly key={s} pts={path(s)} stroke={C.muted} width={1.25} opacity={0.6} />)}
          <Poly pts={path(v)} stroke={C.a} width={3} /><Dot at={p(0, 0)} r={8} fill={C.b} />
          <Arrow a={p(1, 0)} b={p(1, 1.3 * v)} stroke={C.c} width={3} /><Dot at={p(1, 0)} r={5} fill={C.c} />
          <Label at={p(1, 1.3 * v)} text={fmt(v)} dx={9} dy={4} fill={C.c} />
        </Plot></>}>
      <Controls><Slider label="המהירות" value={v} min={1} max={1.6} step={0.05} show={fmt(v)} onChange={move} />
        {reply.done && <Row><Btn on={v === Math.SQRT2} onClick={() => move(Math.SQRT2)}>{'בדיוק $\\sqrt2$'}</Btn></Row>}</Controls>
      <Live items={[{ text: NAMES[kind], tone: C.a, strong: true }, { text: `הכי רחוק: ${farText(v)}`, tone: C.b }]} />
      <Reply {...reply} />
      <Found caption="המרחק הגדול ביותר מהשמש לפי המהירות" head={['המהירות', 'הכי רחוק מהשמש']} rows={SPEEDS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === v, cells: [`$${s}$`, farText(s)] }))} />
    </Sim>
  );
}
