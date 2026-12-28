import { useState } from 'react';
import { C, Dot, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { cupReply, left, ROUNDS, TEAMS, type CupGuess } from './02-finite-sum.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/CupRounds.json';

const wording = bindMoment(wordingData, 'sequences/CupRounds', ['32', '63', '64'], 3);

/** Moment 1: count the losers and the games are counted too. */
export default function CupRounds() {
  const [guess, setGuess] = useState<CupGuess | ''>(''); const [r, setR] = useState(0); const [done, setDone] = useState(false); const [best, setBest] = useState(0);
  const go = (v: number) => { setR(v); setBest((b) => Math.max(b, v)); if (v === ROUNDS) setDone(true); }; const alive = left(r);
  return (
    <Sim name="CupRounds" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.7, 7.7]} y={[-0.7, 7.7]} aspect={0.8} axes={false} grid={false} label={`נשארו ${alive} קבוצות מתוך 64`}>
          {Array.from({ length: TEAMS }, (_, i) => <Dot key={i} at={p(i % 8, 7 - Math.floor(i / 8))} r={i < alive ? 11 : 5} fill={i < alive ? C.a : C.muted} opacity={i < alive ? 1 : 0.45} />)}
        </Plot></>}>
      <Controls><Row><Btn primary onClick={() => go(r < ROUNDS ? r + 1 : 0)}>{r < ROUNDS ? 'עוד סיבוב' : 'מההתחלה'}</Btn><Btn onClick={() => go(ROUNDS)}>עד הסוף</Btn></Row></Controls>
      <Live items={[{ text: `נשארו $${alive}$`, tone: C.a }, { text: `הודחו $${TEAMS - alive}$` }, { text: `שוחקו $${TEAMS - alive}$ משחקים`, strong: true }]} />
      <Reply {...cupReply(guess, done)} />
      <Found caption={wording.caption} head={wording.headers} rows={Array.from({ length: ROUNDS }, (_, i) => ({ key: String(i), seen: best > i, now: r === i + 1, cells: [`$${i + 1}$`, `$${left(i + 1)}$`, `$${TEAMS - left(i + 1)}$`] }))} />
    </Sim>
  );
}
