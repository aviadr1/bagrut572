import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { abs, cTex, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { BY, LAST, pathReply, powers, type PathGuess } from './topic.story';

/** Multiply by the same number again and again: each time the same turn and the same stretch. */
export default function RepeatTimes() {
  const [guess, setGuess] = useState<PathGuess | ''>(''); const [i, setI] = useState(0); const [n, setN] = useState(1); const [reached, setReached] = useState(false);
  const w = BY[i]!; const pts = powers(w.z, n); const at = pts[n]!; const R = i === 0 ? 9.2 : 1.45; const m = abs(w.z); const turn = i === 0 ? 45 : 90;
  const to = (k: number) => { setN(k); if (i === 0 && k >= 4) setReached(true); };
  return (
    <Sim name="RepeatTimes" title="כפל חוזר באותו מספר" ask="מתחילים ב־$1$ וכופלים."
      stage={<>
        <Guess ask="נתחיל ב־$1$ ונכפול שוב ושוב ב־$1+i$. איפה יהיו הנקודות?" value={guess} onChange={setGuess} options={[['line', 'על קו ישר'], ['circle', 'על מעגל'], ['spiral', 'יסתובבו ויתרחקו']]} />
        <Plot x={[-R, R]} aspect={0.95} xName="Re" yName="Im" label={`${n} כפלים, הגענו ל־${cTex(at)}`}>
          {pts.slice(1).map((q, k) => <Seg key={k} a={pts[k]!} b={q} stroke={C.muted} width={1.75} dash="5 5" />)}
          <Seg a={p(0, 0)} b={pts[n - 1] ?? p(1, 0)} stroke={C.a} width={2} /><Arrow a={p(0, 0)} b={at} stroke={C.b} width={3.5} />
          {pts.map((q, k) => <Dot key={k} at={q} r={k === n ? 6.5 : 4.5} fill={k === n ? C.b : C.a} />)}
          <Label at={at} text={cTex(at, 3).replaceAll('-', '−')} fill={C.b} size={18} />
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => to(n < LAST ? n + 1 : 0)}>{n < LAST ? 'כפלו שוב' : 'מההתחלה'}</Btn></Row>
        <Row label="כופלים ב־">{BY.map((b, j) => <Btn key={b.id} on={i === j} onClick={() => { setI(j); setN(1); }}>{`$${b.tex}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `כל כפל מסובב ב־$${turn}^\\circ$`, tone: C.b, strong: true }, { text: `ומכפיל את המרחק ב־$${fmt(m)}$`, strong: true }]} />
      <Reply {...pathReply(guess, reached)} />
      <Found caption="המספר, המרחק והזווית אחרי כל כפל" head={['כפלים', 'המספר', 'מרחק', 'זווית']} rows={powers(w.z, LAST).slice(1).map((q, k) => ({ key: String(k), seen: k + 1 <= n, now: k + 1 === n, cells: [`$${k + 1}$`, `$${cTex(q, 3)}$`, `$${fmt(m ** (k + 1))}$`, `$${turn * (k + 1)}^\\circ$`] }))} />
    </Sim>
  );
}
