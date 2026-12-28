import { useState } from 'react';
import { C, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { Found, Guess, Live, Reply } from '../Story';
import { Bars } from './bars';
import { riseReply, TERMS, type RiseGuess } from './02-finite-sum.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/RiseSteps.json';

const wording = bindMoment(wordingData, 'sequences/RiseSteps', ['two', 'three', 'none'], 3);

const LAST = TERMS.length - 1;
/** Moment 2: every rise is q-1 times the term it left, so all the rises together are q-1 times the sum. */
export default function RiseSteps() {
  const [guess, setGuess] = useState<RiseGuess | ''>(''); const [k, setK] = useState(0); const [best, setBest] = useState(0); const go = (v: number) => { setK(v); setBest((b) => Math.max(b, v)); };
  const shown = TERMS.slice(0, k + 1); const sum = TERMS.slice(0, k).reduce((a, b) => a + b, 0);
  return (
    <Sim name="RiseSteps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.6, 4.6]} y={[-14, 94]} aspect={0.85} axes={false} grid={false} label={`האיברים ${shown.join(', ')} והתוספות ביניהם`}>
          <Bars bars={shown.map((v, i) => ({ v, top: String(v), base: i ? TERMS[i - 1]! : undefined, fill: i ? C.b : C.a }))} gaps={shown.slice(1).map((v, i) => `+${v - TERMS[i]!}`)} gapFill={C.b} />
        </Plot></>}>
      <Controls><Row><Btn primary onClick={() => go(k < LAST ? k + 1 : 0)}>{k < LAST ? 'עוד צעד' : 'מההתחלה'}</Btn><Btn onClick={() => go(LAST)}>עד $81$</Btn></Row></Controls>
      <Live items={k ? [{ text: `האיברים שיצאנו מהם, יחד: $${sum}$` }, { text: `התוספות, יחד: $${TERMS[k]! - 1}$`, tone: C.b, strong: true }] : [{ text: 'אנחנו באיבר הראשון.' }]} />
      <Reply {...riseReply(guess, best === LAST)} />
      <Found caption={wording.caption} head={wording.headers} rows={TERMS.slice(0, LAST).map((v, i) => ({ key: String(v), seen: best > i, now: k === i + 1, cells: [`$${v}$`, `$${TERMS[i + 1]! - v}$`, `$${(TERMS[i + 1]! - v) / v}$`] }))} />
    </Sim>
  );
}
