import { useState } from 'react';
import { C, Dot, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join, passed } from '../sequences/talk';
import { moveReply, R, shadow, TURN, type MoveGuess } from './01-spirals.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/CircleShadow.json';

const wording = bindMoment(wordingData, 'complex-sequences/CircleShadow', ['equal', 'middle', 'edge'], 3);

const O = p(0, 0); const ROWS = [0, 1, 2, 3] as const;
/** Moment 1: equal steps on a circle, seen from the side. */
export default function CircleShadow() {
  const [guess, setGuess] = useState<MoveGuess | ''>(''); const [n, setN] = useState(0); const [seen, setSeen] = useState<number[]>([0]); const at = toP({ r: R, deg: TURN * n });
  const move = (v: number) => { setSeen((s) => join(s, passed(ROWS, n, v))); setN(v); }; const step = (k: number) => Math.abs(shadow(k) - shadow(k - 1));
  return (
    <Sim name="CircleShadow" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-12, 12]} aspect={0.95} xName="Re" yName="Im" label={`הכדור בזווית ${TURN * n}, הצל ב־${fmt(shadow(n), 1)}`}>
          <Ring at={O} r={R} />{Array.from({ length: n }, (_, k) => <Dot key={k} at={p(shadow(k), 0)} r={4.5} fill={C.b} opacity={0.45} />)}
          {Array.from({ length: n }, (_, k) => <Dot key={k} at={toP({ r: R, deg: TURN * k })} r={4.5} opacity={0.45} />)}
          {n > 0 && <Seg a={p(shadow(n - 1), 0)} b={p(shadow(n), 0)} stroke={C.b} width={6} />}
          <Seg a={at} b={p(shadow(n), 0)} stroke={C.muted} width={1.75} dash="5 5" /><Dot at={at} r={8} /><Dot at={p(shadow(n), 0)} r={7} fill={C.b} />
        </Plot></>}>
      <Controls><Slider label="צעדים" value={n} min={0} max={12} onChange={move} /></Controls>
      <Live items={[{ text: `הזווית $${TURN * n}^\\circ$`, tone: C.a }, { text: n ? `הצל זז $${fmt(step(n), 1)}$` : 'הצל בקצה', tone: C.b, strong: true }]} />
      <Reply {...moveReply(guess, seen.includes(3))} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map((k) => ({ key: String(k), seen: seen.includes(k), now: k === n, cells: [`$${TURN * k}^\\circ$`, `$${fmt(shadow(k), 1)}$`, k ? `$${fmt(step(k), 1)}$` : ''] }))} />
    </Sim>
  );
}
