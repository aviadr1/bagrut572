import { useState } from 'react';
import { C, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { Bars } from './bars';
import { playTones } from './tone';
import { join, passed } from './talk';
import { key, LAST_START, pairReply, STARTS, type PairGuess } from './01-basics.story';

const GAP = 7;
/** Moment 3: the ratio of two keys depends only on the number of steps between them. */
export default function KeyPairs() {
  const [guess, setGuess] = useState<PairGuess | ''>(''); const [k, setK] = useState(1); const [seen, setSeen] = useState<number[]>([1]); const m = k + GAP;
  const move = (v: number) => { setSeen((s) => join(s, passed(STARTS, k, v))); setK(v); };
  return (
    <Sim name="KeyPairs" title="שני קלידים במרחק שבעה צעדים" ask="הזיזו את הזוג לאורך המקלדת. בין שני הקלידים יש תמיד שבעה צעדים."
      stage={<>
        <Guess ask="מקליד $1$ לקליד $8$ התדירות גדלה פי $1.498$. מה יקרה ליחס אם נתחיל מקליד גבוה יותר?" value={guess} onChange={setGuess} options={[['more', 'יגדל'], ['same', 'לא ישתנה'], ['less', 'יקטן']]} />
        <Plot x={[-0.4, 21.4]} y={[-60, 1560]} aspect={0.75} axes={false} grid={false} label={`קלידים ${k} ו־${m} מודגשים`}>
          <Bars half={0.36} bars={Array.from({ length: 21 }, (_, n) => ({ v: n ? key(n) : 0, faint: n !== k && n !== m, fill: n === m ? C.b : n === k ? C.c : C.a, top: n === k || n === m ? fmt(key(n), 0) : undefined }))} />
        </Plot></>}>
      <Controls>
        <Slider label="הקליד הראשון בזוג" value={k} min={1} max={LAST_START} onChange={move} />
        <Row><Btn primary onClick={() => playTones([key(k), key(m)])}>השמיעו את הזוג</Btn></Row>
      </Controls>
      <Live items={[{ text: `הפרש $${fmt(key(m) - key(k), 0)}$` }, { text: `יחס $${fmt(key(m) / key(k), 3)}$`, tone: C.b, strong: true }]} />
      <Reply {...pairReply(guess, seen.includes(LAST_START))} />
      <Found caption="הפרש ויחס בין שני קלידים" head={['קלידים', 'הפרש', 'יחס']} rows={STARTS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === k, cells: [`$${s},\\ ${s + GAP}$`, `$${fmt(key(s + GAP) - key(s), 0)}$`, `$${fmt(key(s + GAP) / key(s), 3)}$`] }))} />
    </Sim>
  );
}
