import { useEffect, useState } from 'react';
import { C, Dot, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { clamp, fmt, p, toP } from '../../../lib/plot/math';
import { Found, Guess, Reply } from '../Story';
import { COUNTS, sideEnd, sideReply, sideWalk, type WalkGuess } from './04-de-moivre.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/SideSteps.json';

const wording = bindMoment(wordingData, 'complex/SideSteps', ['far', 'minus', 'back'], 3);

const HALF = Array.from({ length: 61 }, (_, k) => toP({ r: 1, deg: 3 * k }));
/** Always a step to the side, never forward: a path of total length pi in n steps. */
export default function SideSteps() {
  const [guess, setGuess] = useState<WalkGuess | ''>(''); const [n, setN] = useState<number>(4); const [k, setK] = useState(1); const [seen, setSeen] = useState<number[]>([]); const { play, stop } = usePlay((v) => setK(Math.round(v)));
  const pts = sideWalk(n); const j = clamp(k, 0, n); const at = pts[j]!; useEffect(() => { if (j === n) setSeen((s) => join(s, [n])); }, [j, n]);
  const choose = (m: number) => { setN(m); play(0, m, 1500); };
  return (
    <Sim name="SideSteps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-2.8, 1.6]} y={[-0.4, 2.35]} aspect={0.625} xName="" yName="" label={`${j} מתוך ${n} צעדים הצידה`}>
          <Poly pts={HALF} stroke={C.muted} width={1.75} dash="6 5" />
          <Seg a={p(0, 0)} b={at} stroke={C.c} width={2} />
          <Poly pts={pts.slice(0, j + 1)} stroke={C.a} width={3.5} />
          {n <= 10 && pts.slice(0, j).map((q, i) => <Dot key={i} at={q} r={4} fill={C.a} />)}
          <Dot at={at} r={7} fill={C.b} />
        </Plot></>}>
      <Controls>
        <Row label="מספר הצעדים">{COUNTS.map((m) => <Btn key={m} on={m === n} onClick={() => choose(m)}>{`$${m}$`}</Btn>)}</Row>
        <Slider label="איפה אנחנו בדרך" value={j} min={0} max={n} show={`${j}`} onChange={(v) => { stop(); setK(v); }} />
      </Controls>
      <Reply {...sideReply(guess, seen.includes(100))} />
      <Found caption={wording.caption} head={wording.headers} rows={COUNTS.map((m) => { const e = sideEnd(m); return { key: String(m), seen: seen.includes(m), now: m === n, cells: [`$${m}$`, `$${fmt(e.r)}$`, `$${fmt(e.deg, 1)}^\\circ$`] }; })} />
    </Sim>
  );
}
