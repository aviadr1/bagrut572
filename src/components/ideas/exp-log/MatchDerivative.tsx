import { useState } from 'react';
import { C, Fn, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { INNER, innerReply, kTex, type InnerGuess } from './04-integrals.story';

/** Guess the antiderivative up to a number, differentiate it, and tune the number until both curves meet. */
export default function MatchDerivative() {
  const [guess, setGuess] = useState<InnerGuess | ''>(''); const [i, setI] = useState(0); const [k, setK] = useState(1); const [seen, see] = useSeen<string>([]);
  const f = INNER[i]!; const ok = k === f.k; const set = (v: number) => { setK(v); if (v === f.k) see(f.id); };
  return (
    <Sim name="MatchDerivative" title="לזהות נגזרת פנימית" ask="הקו המלא הוא מה שרוצים לקבל. המקווקו הוא הנגזרת של מה שניחשנו. שנו את $k$ עד שיתלכדו."
      stage={<>
        <Guess ask="$\int xe^{x^2}dx$ הוא $k\cdot e^{x^2}+C$. מהו $k$?" options={[['half', '$\\frac12$'], ['one', '$1$'], ['two', '$2$']]} value={guess} onChange={setGuess} />
        <Plot x={[-1.9, 1.9]} y={[-f.top, f.top]} aspect={0.74} label={`הנגזרת של הניחוש עם k=${k} ${ok ? 'מתלכדת עם הפונקציה' : 'לא מתלכדת עם הפונקציה'}`}>
          <Fn f={f.f} stroke={C.a} width={5} opacity={0.55} />
          <Fn f={(x) => (k / f.k) * f.f(x)} stroke={ok ? C.c : C.b} width={2.75} dash="7 5" />
        </Plot></>}>
      <Controls>
        <Slider label="$k$" value={k} min={-4} max={4} step={0.5} show={kTex(k)} onChange={set} />
        <Row label="רוצים לקבל">{INNER.map((x, n) => <Btn key={x.id} on={n === i} onClick={() => { setI(n); setK(1); }}>{`$${x.tex}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `רוצים: $${f.tex}$`, tone: C.a }, { text: `ניחשנו: $${kTex(k)}\\cdot ${f.outer}$` }, { text: `הנגזרת שלו: $${f.d(k)}$`, tone: ok ? C.c : C.b, strong: true }]} />
      <Reply {...innerReply(guess, seen.includes('exp'))} />
      <Found caption="המקדם שמתקן כל ניחוש" head={['רוצים', 'גוזרים את', '$k$']} rows={INNER.map((x, n) => ({ key: x.id, cells: [`$${x.tex}$`, `$${x.outer}$`, `$${kTex(x.k)}$`], seen: seen.includes(x.id), now: n === i }))} />
    </Sim>
  );
}
