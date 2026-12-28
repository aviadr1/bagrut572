import { useState } from 'react';
import { C, Dot, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { usePlay } from '../../../lib/plot/hooks';
import { fmt, p, type P } from '../../../lib/plot/math';
import { Found, Guess, Reply } from '../Story';
import { bankReply, during, money, SPLITS, yearEnd, type BankGuess } from './01-exponential.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/BankYear.json';

const wording = bindMoment(wordingData, 'exp-log/BankYear', ['under3', 'mid', 'over10'], 3);

/** The stairs of one year up to month `m`. With many periods the stairs are finer than a pixel, so 240 samples are enough. */
function stairs(n: number, m: number): P[] {
  const pts: P[] = []; const k = Math.min(n, 240);
  for (let i = 0; i <= k; i++) { const x = (12 * i) / k; if (x > m + 1e-9) break; if (i && n <= 12) pts.push(p(x, during(n, (i - 1) / k))); pts.push(p(x, during(n, i / k))); }
  const last = pts[pts.length - 1]!; if (last.x < m) pts.push(p(m, last.y));
  return pts;
}
/** Moment 1: split the year, watch one shekel grow, and see each further split add less. */
export default function BankYear() {
  const [guess, setGuess] = useState<BankGuess>(''); const [i, setI] = useState(0); const [seen, setSeen] = useState<number[]>([1]); const [month, setMonth] = useState(12); const { play } = usePlay(setMonth);
  const { n, name } = SPLITS[i]!; const before = SPLITS[i - 1]?.n; const now = during(n, month / 12); const reply = bankReply(guess, seen);
  const choose = (j: number) => { const m = SPLITS[j]!.n; setI(j); setSeen((s) => (s.includes(m) ? s : [...s, m])); play(0, 12, 1600); };
  return (
    <Sim name="BankYear" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 15.6]} y={[-0.35, 3.6]} aspect={0.8} xName="" yName="" label={`הכסף לאורך השנה כשמחשבים ריבית ${name}`}>
          <Seg a={p(0, 3)} b={p(15.6, 3)} stroke={C.muted} width={1.5} dash="6 5" />
          {before && <Poly pts={stairs(before, 12)} stroke={C.muted} width={1.75} opacity={0.75} />}
          <Poly pts={stairs(n, month)} stroke={C.a} width={3} />
          <Dot at={p(month, now)} r={6} fill={C.b} />
          <Label at={p(month, now)} text={fmt(now, n < 300 ? 2 : 3)} anchor="start" dx={10} dy={6} fill={C.b} size={17} />
          <Label at={p(15.6, 0)} text="חודשים" anchor="end" dx={-4} dy={-8} fill={C.muted} size={15} />
          <Label at={p(0, 3)} text="שלושה שקלים" anchor="start" dx={8} dy={-7} fill={C.muted} size={15} />
        </Plot></>}>
      <Controls>
        <Row label="מחשבים ריבית">{SPLITS.map((s, j) => <Btn key={s.n} on={j === i} onClick={() => choose(j)}>{s.name}</Btn>)}</Row>
      </Controls>
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers}
        rows={SPLITS.map((s, j) => ({ key: String(s.n), seen: seen.includes(s.n), now: j === i, cells: [s.name, `$${money(s.n)}$`, j ? `$+${fmt(yearEnd(s.n) - yearEnd(SPLITS[j - 1]!.n), j < 5 ? 2 : 4)}$` : ''] }))} />
    </Sim>
  );
}
