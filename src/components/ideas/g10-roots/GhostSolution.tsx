import { useState } from 'react';
import { C, Dot, Fn, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { ghostReply, left, PLACES, right, state, type GhostGuess } from './02-equations.story';

const SAY = { equal: 'שווים', opposite: 'נגדיים', none: 'שונים' };
/** The root, its mirror and a line: the squared equation cannot tell the two curves apart. */
export default function GhostSolution() {
  const [guess, setGuess] = useState<GhostGuess | ''>(''); const [x, setX] = useState(-3); const [seen, see] = useSeen<number>([-3]);
  const go = (v: number) => { setX(v); see(v); }; const a = left(x), b = right(x), s = state(x);
  return (
    <Sim name="GhostSolution" title="שורש, שיקוף וישר" ask="הקו המלא הוא $\sqrt{x+3}$, המקווקו הוא השיקוף שלו, $-\sqrt{x+3}$, והישר הוא $x-3$. הזיזו את $x$ והשוו גבהים."
      stage={<>
        <Guess ask="אחרי העלאה בריבוע קיבלנו $1$ ו־$6$. מי מהם פותר את $\sqrt{x+3}=x-3$?" options={[['one', 'רק אחד מהם'], ['two', 'שניהם'], ['moves', 'אף אחד']]} value={guess} onChange={setGuess} />
        <Plot x={[-4.5, 9.5]} y={[-6.8, 6.8]} aspect={0.9} label={`ב־x=${x} השורש הוא ${fmt(a)} והישר בגובה ${b}. הגבהים ${SAY[s]}`}>
          <Fn f={left} from={-3} stroke={C.a} width={3} /><Fn f={(t) => -left(t)} from={-3} stroke={C.a} width={2} dash="6 5" /><Fn f={right} stroke={C.b} />
          <Seg a={p(x, a)} b={p(x, b)} stroke={C.d} width={3} dash="3 4" />
          <Dot at={p(x, a)} r={6} fill={C.a} /><Dot at={p(x, b)} r={6} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="$x$" value={x} min={-3} max={9} onChange={go} /></Controls>
      <Live items={[{ text: `השורש: $${fmt(a)}$`, tone: C.a }, { text: `הישר: $${b}$`, tone: C.b }, { text: `הגבהים ${SAY[s]}`, tone: C.d, strong: true }]} />
      <Reply {...ghostReply(guess, seen.includes(1) && seen.includes(6))} />
      <Found caption="הגבהים והריבועים שלהם" head={['$x$', 'השורש', 'הישר', 'הריבועים']} rows={PLACES.map((v) => ({ key: String(v), cells: [`$${v}$`, `$${left(v)}$`, `$${right(v)}$`, `$${left(v) ** 2},\\ ${right(v) ** 2}$`], seen: seen.includes(v), now: v === x }))} />
    </Sim>
  );
}
