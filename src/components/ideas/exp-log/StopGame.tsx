import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { CARDS, chance, deal, SKIPS, skipReply, stopAt, won, type SkipGuess } from './06-optimization.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/StopGame.json';

const wording = bindMoment(wordingData, 'exp-log/StopGame', ['s0', 's1', 's3', 's8'], 2);

/** Ten cards: let k go by, then take the first that beats them all. */
export default function StopGame() {
  const [guess, setGuess] = useState<SkipGuess | ''>(''); const [k, setK] = useState(1); const [seed, setSeed] = useState(4); const [score, setScore] = useState({ wins: 0, games: 0 }); const [seen, see] = useSeen<number>([]);
  const cards = deal(seed); const at = stopAt(cards, k); const win = won(cards, k);
  const play = (n: number, skip = k) => { let wins = 0; for (let i = 1; i <= n; i++) if (won(deal(seed + i), skip)) wins++; const fresh = skip !== k; setK(skip); setSeed(seed + n); setScore(fresh ? { wins, games: n } : { wins: score.wins + wins, games: score.games + n }); if (n >= 100) see(skip); };
  return (
    <Sim name="StopGame" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.6, 10.6]} y={[-2, 11.8]} aspect={0.62} axes={false} grid={false} label={`משחק אחד: מדלגים על ${k} קלפים ועוצרים על קלף מספר ${at + 1}. ${win ? 'ניצחון' : 'הפסד'}`}>
          {cards.map((c, i) => <Poly key={i} close pts={[p(i + 0.12, 0), p(i + 0.88, 0), p(i + 0.88, c), p(i + 0.12, c)]} stroke={i === at ? C.b : i < k ? C.muted : C.a} fill={i === at ? C.b : i < k ? C.muted : C.a} width={i === at ? 2.5 : 1.25} fillOpacity={i === at ? 0.65 : i < k ? 0.25 : i > at ? 0.06 : 0.25} />)}
          {k > 0 && <Seg a={p(k, -0.3)} b={p(k, 11.2)} stroke={C.fg} width={1.5} dash="5 5" />}
          <Label at={p(cards.indexOf(CARDS) + 0.5, CARDS)} text="הגדול" anchor="middle" dx={0} dy={-8} fill={C.fg} size={15} />
          <Label at={p(at + 0.5, 0)} text="עצרתם" anchor="middle" dx={0} dy={19} fill={C.b} size={15} />
        </Plot></>}>
      <Controls>
        <Row label="מדלגים על">{SKIPS.map((s) => <Btn key={s} on={s === k} onClick={() => play(200, s)}>{`$${s}$`}</Btn>)}</Row>
        <Row><Btn primary onClick={() => play(1)}>עוד משחק</Btn><Btn onClick={() => play(200)}>עוד $200$ משחקים</Btn></Row>
      </Controls>
      <Live items={[{ text: win ? 'במשחק הזה ניצחתם' : 'במשחק הזה הפסדתם', tone: win ? C.c : C.b }, ...(score.games ? [{ text: `ניצחונות: $${score.wins}$ מתוך $${score.games}$`, strong: true }] : [])]} />
      <Reply {...skipReply(guess, SKIPS.every((s) => seen.includes(s)))} />
      <Found caption={wording.caption} head={wording.headers} rows={SKIPS.map((s) => ({ key: String(s), cells: [`$${s}$`, `$${fmt(100 * chance(s), 1)}\\%$`], seen: seen.includes(s), now: s === k }))} />
    </Sim>
  );
}
