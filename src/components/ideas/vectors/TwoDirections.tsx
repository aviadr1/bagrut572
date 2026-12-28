import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { add, fmt, lerp, near, p, scale } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { ALPHAS, arrive, GOAL, miss, TARGET, U, V, waysReply, type WaysGuess } from './01-geometric-vectors.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/TwoDirections.json';

const wording = bindMoment(wordingData, 'vectors/TwoDirections', ['one', 'few', 'many'], 2);

/** Reach P with alpha u and then beta v. The dashed line shows everything that some beta can reach. */
export default function TwoDirections() {
  const [guess, setGuess] = useState<WaysGuess | ''>(''); const { v: a, move, seen } = useStops(0.5, ALPHAS); const [b, setB] = useState(1); const [found, setFound] = useState(false);
  const O = p(0, 0); const mid = scale(U, a); const end = arrive(a, b); const check = (x: number, y: number) => { if (near(x, GOAL.a) && near(y, GOAL.b)) setFound(true); };
  return (
    <Sim name="TwoDirections" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3, 10]} y={[-2.6, 6.8]} aspect={0.72} axes={false} label={`הולכים ${fmt(a)} פעמים u ואז ${fmt(b)} פעמים v`}>
          <Seg a={add(mid, scale(V, -4))} b={add(mid, scale(V, 6))} stroke={C.b} width={1.75} dash="6 6" />
          <Arrow a={O} b={mid} stroke={C.a} width={4} /><Arrow a={mid} b={end} stroke={C.b} width={4} />
          {Math.abs(a) > 0.4 && <Label at={lerp(O, mid, 0.5)} text="αu" anchor="middle" dx={-4} dy={22} fill={C.a} size={18} />}{Math.abs(b) > 0.4 && <Label at={lerp(mid, end, 0.5)} text="βv" dx={11} dy={12} fill={C.b} size={18} />}
          <Dot at={O} r={5} fill={C.fg} /><Label at={O} text="O" anchor="end" dx={-9} dy={6} size={18} /><Dot at={TARGET} r={7} fill={C.c} /><Label at={TARGET} text="P" dx={11} dy={-9} fill={C.c} size={20} />
        </Plot></>}>
      <Controls>
        <Slider label="$\alpha$, כמה פעמים $\underline u$" value={a} min={-1} max={3} step={0.5} show={fmt(a)} onChange={(v) => { move(v); check(v, b); }} />
        <Slider label="$\beta$, כמה פעמים $\underline v$" value={b} min={-1} max={3} step={0.5} show={fmt(b)} onChange={(v) => { setB(v); check(a, v); }} />
      </Controls>
      <Live items={[{ text: `$${fmt(a)}\\,\\underline u+${b < 0 ? `(${fmt(b)})` : fmt(b)}\\,\\underline v$` }, { text: `מרחק הקו המקווקו מ־$P$: $${fmt(miss(a))}$`, tone: C.b, strong: true }]} />
      <Reply {...waysReply(guess, found)} />
      <Found caption={wording.caption} head={wording.headers} rows={ALPHAS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === a, cells: [`$${fmt(s)}$`, `$${fmt(miss(s))}$`] }))} />
    </Sim>
  );
}
