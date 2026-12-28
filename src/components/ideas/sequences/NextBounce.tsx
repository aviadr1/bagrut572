import { useState } from 'react';
import { C, Plot } from '../../../lib/plot/Plot';
import { Controls, Pick, Sim } from '../../../lib/plot/ui';
import { fmt } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { Bars } from './bars';
import { bounceReply, HEIGHTS, type BounceGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/NextBounce.json';

const wording = bindMoment(wordingData, 'sequences/NextBounce', ['31.2', '38.4', '41'], 0);

type Way = 'none' | 'diff' | 'ratio';
/** Differences change, ratios do not: only the ratio tells the next height. */
export default function NextBounce() {
  const [guess, setGuess] = useState<BounceGuess | ''>(''); const [way, setWay] = useState<Way>('none'); const [ratio, setRatio] = useState(false);
  const h = HEIGHTS.slice(0, ratio ? 5 : 4); const gaps = h.slice(1).map((v, i) => (way === 'diff' ? fmt(v - h[i]!).replace('-', '−') : way === 'ratio' ? `×${fmt(v / h[i]!)}` : null));
  return (
    <Sim name="NextBounce" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.6, 4.6]} y={[-18, 116]} aspect={0.75} axes={false} grid={false} label={`גובה הקפיצות: ${h.join(', ')}`}>
          <Bars bars={h.map((v, i) => ({ v, top: fmt(v, 1), fill: i === 4 ? C.b : C.a }))} gaps={gaps} gapFill={way === 'ratio' ? C.b : C.c} />
        </Plot></>}>
      <Controls><Pick label="מודדים בין קפיצה לקפיצה" value={way} onChange={(w) => { setWay(w); if (w === 'ratio') setRatio(true); }} options={[['diff', 'הפרש'], ['ratio', 'יחס']]} /></Controls>
      <Live items={way === 'none' ? [{ text: 'עוד לא מדדתם.' }] : way === 'diff' ? [{ text: 'ההפרש משתנה בכל צעד', tone: C.c, strong: true }] : [{ text: 'היחס קבוע: $0.8$', tone: C.b, strong: true }]} />
      <Reply {...bounceReply(guess, ratio)} />
    </Sim>
  );
}
