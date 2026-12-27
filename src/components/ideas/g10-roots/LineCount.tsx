import { useState } from 'react';
import { C, Dot, Fn, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { lineReply, LINES, meets, type LineGuess } from './02-equations.story';

const WORDS = ['אין מפגש', 'מפגש אחד', 'שני מפגשים'];
/** A line rises through the graph of the root; the number of meetings goes 1, 2, 1, 0. */
export default function LineCount() {
  const [guess, setGuess] = useState<LineGuess | ''>(''); const [k, setK] = useState(-1); const [seen, see] = useSeen<number>([-1]);
  const go = (v: number) => { setK(v); see(v); }; const hits = meets(k);
  return (
    <Sim name="LineCount" title="ישר עולה דרך גרף השורש" ask="הישר הוא $y=x+k$. הרימו אותו, וספרו כמה פעמים הוא פוגש את $\sqrt x$."
      stage={<>
        <Guess ask="מה יקרה למספר המפגשים כשהישר עולה?" options={[['down', 'רק יירד'], ['same', 'לא ישתנה'], ['jump', 'יעלה ואז יירד']]} value={guess} onChange={setGuess} />
        <Plot x={[-0.7, 3.3]} y={[-1.2, 2.4]} aspect={0.85} label={`הגרף של שורש x והישר y=x ועוד ${k}: ${WORDS[hits.length]}`}>
          <Fn f={Math.sqrt} from={0} stroke={C.a} width={3} /><Fn f={(t) => t + k} stroke={C.b} />
          {hits.map((x) => <Dot key={x} at={p(x, Math.sqrt(x))} r={6} fill={C.d} />)}
        </Plot></>}>
      <Controls><Slider label="$k$" value={k} min={-1} max={0.5} step={0.125} onChange={go} /></Controls>
      <Live items={[{ text: `$k=${k}$`, tone: C.b }, { text: WORDS[hits.length]!, tone: C.d, strong: true }]} />
      <Reply {...lineReply(guess, seen.some((v) => v >= 0 && v < 0.25) && seen.some((v) => v > 0.25))} />
      <Found caption="מספר המפגשים לפי גובה הישר" head={['$k$', 'מפגשים']} rows={LINES.map((v) => ({ key: String(v), cells: [`$${v}$`, `$${meets(v).length}$`], seen: seen.includes(v), now: v === k }))} />
    </Sim>
  );
}
