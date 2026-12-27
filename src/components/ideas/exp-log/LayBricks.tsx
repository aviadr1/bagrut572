import { useState } from 'react';
import { C, Fill, Fn, Handle, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { clamp, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { area, BRICKS, brickReply, harmonic, rest, type BrickGuess } from './04-integrals.story';

/** Lay rectangles of width 1 over 1/x. What sticks out above the curve slides into the first square, so it stays under 1. */
export default function LayBricks() {
  const [guess, setGuess] = useState<BrickGuess | ''>(''); const [n, setN] = useState(1); const [t, setT] = useState(0); const [seen, see] = useSeen<number>([1]); const { play, stop } = usePlay(setT);
  const go = (v: number) => { const k = clamp(Math.round(v), 1, 100); setN(k); BRICKS.forEach((b) => { if (b === k) see(b); }); }; const ks = Array.from({ length: n }, (_, i) => i + 1); const near = ks.filter((k) => k <= 11);
  return (
    <Sim name="LayBricks" title="מלבנים מעל הגרף של 1 חלקי x" ask="הניחו מלבנים זה ליד זה. כל אחד ברוחב $1$, והפינה השמאלית שלו על הגרף."
      stage={<>
        <Guess ask="מעל הגרף נשארת מכל מלבן שארית קטנה. כמה יהיו כל השאריות יחד אחרי $100$ מלבנים?" options={[['big', 'יותר מ־$10$'], ['mid', 'בין $1$ ל־$10$'], ['small', 'פחות מ־$1$']]} value={guess} onChange={setGuess} />
        <Plot x={[-0.7, 11.7]} y={[-0.17, 1.2]} aspect={0.72} yName="" xName="" label={`${n} מלבנים. סכום ${fmt(harmonic(n), 3)}, שטח מתחת לגרף ${fmt(area(n + 1), 3)}`}>
          {near.map((k) => <Poly key={k} close pts={[p(k, 0), p(k + 1, 0), p(k + 1, 1 / k), p(k, 1 / k)]} stroke={C.a} width={1.25} fill={C.a} fillOpacity={0.16} />)}
          <Fn f={(x) => (x > 0 ? 1 / x : NaN)} from={1} stroke={C.fg} width={2.25} />
          {t > 0 && <Poly close pts={[p(0, 0), p(1, 0), p(1, 1), p(0, 1)]} stroke={C.fg} width={1.75} dash="5 4" />}
          {(t > 0 ? ks : near).map((k) => { const s = t * k; return <Fill key={k} f={() => 1 / k} g={(x) => 1 / (x + s)} a={k - s} b={k + 1 - s} fill={C.b} opacity={0.75} />; })}
          <Handle at={p(Math.min(n + 1, 11), 0)} name="קצה השורה" color={C.a} valueText={`${n} מלבנים`} onMove={(q) => go(Math.min(q.x - 1, 10))} onArrow={(dx, dy) => go(n + dx + dy)} />
        </Plot></>}>
      <Controls>
        <Slider label="מלבנים" value={n} min={1} max={100} onChange={go} />
        <Row><Btn onClick={() => go(10)}>$10$</Btn><Btn onClick={() => go(100)}>$100$</Btn></Row>
        <Row><Btn primary onClick={() => (t > 0 ? (stop(), setT(0)) : play(0, 1, 1800))}>{t > 0 ? 'החזירו את השאריות' : 'החליקו את השאריות שמאלה'}</Btn></Row>
      </Controls>
      <Live items={[{ text: `כל המלבנים: $${fmt(harmonic(n), 3)}$`, tone: C.a }, { text: `מתחת לגרף: $${fmt(area(n + 1), 3)}$` }, { text: `השאריות: $${fmt(rest(n), 3)}$`, tone: C.b, strong: true }]} />
      <Reply {...brickReply(guess, seen.includes(100))} />
      <Found caption="סכום המלבנים מול השטח שמתחת לגרף" head={['מלבנים', 'סכום', 'מתחת לגרף', 'שאריות']} rows={BRICKS.map((k) => ({ key: String(k), cells: [`$${k}$`, `$${fmt(harmonic(k), 3)}$`, `$${fmt(area(k + 1), 3)}$`, `$${fmt(rest(k), 3)}$`], seen: seen.includes(k), now: k === n }))} />
    </Sim>
  );
}
