import { useState } from 'react';
import { C, Dot, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { apart, noiseReply, received, root, SENT, SIZES, type NoiseGuess } from './05-roots.story';
import { join } from './talk';

/** Sending one of n points through noise: the closer the neighbours, the more mistakes. */
export default function NoiseRing() {
  const [guess, setGuess] = useState<NoiseGuess | ''>(''); const [n, setN] = useState<number>(8); const [noise, setNoise] = useState(0.3); const [seen, setSeen] = useState<number[]>([8]);
  const pts = received(n, noise); const bad = pts.filter((q) => q.wrong).length;
  return (
    <Sim name="NoiseRing" title="נקודות על מעגל ורעש" ask="הנקודות הגדולות שודרו, והקטנות התקבלו אחרי רעש. המקלט בוחר בכל פעם בנקודה הגדולה הקרובה ביותר."
      stage={<>
        <Guess ask="נעבור מ־$8$ נקודות ל־$16$ על אותו מעגל. מה יקרה למרחק בין שכנות?" value={guess} onChange={setGuess} options={[['same', 'לא ישתנה'], ['half', 'יקטן בערך לחצי'], ['quarter', 'יקטן בערך לרבע']]} />
        <Plot x={[-1.65, 1.65]} aspect={0.98} axes={false} grid={false} label={`${n} נקודות על מעגל, ו־${bad} טעויות מתוך ${SENT}`}>
          <Ring at={p(0, 0)} r={1} dash="4 5" />
          {pts.map((q, i) => <Dot key={i} at={q.at} r={q.wrong ? 3.5 : 2.25} fill={q.wrong ? C.c : C.a} stroke="none" opacity={q.wrong ? 1 : 0.55} />)}
          <Seg a={root(n, 0)} b={root(n, 1)} stroke={C.b} width={4} />
          {Array.from({ length: n }, (_, k) => <Dot key={k} at={root(n, k)} r={7} fill={C.b} />)}
        </Plot></>}>
      <Controls>
        <Row label="נקודות">{SIZES.map((m) => <Btn key={m} on={m === n} onClick={() => { setN(m); setSeen((s) => join(s, [m])); }}>{`$${m}$`}</Btn>)}</Row>
        <Slider label="עוצמת הרעש" value={noise} min={0} max={0.6} step={0.05} show={fmt(noise)} onChange={setNoise} />
      </Controls>
      <Live items={[{ text: `המרחק בין שכנות $${fmt(apart(n))}$`, tone: C.b, strong: true }, { text: `טעויות $${bad}$ מתוך $${SENT}$`, tone: C.c }]} />
      <Reply {...noiseReply(guess, seen.includes(16))} />
      <Found caption="המרחק בין שכנות והטעויות ברעש הנוכחי" head={['נקודות', 'מרחק', 'טעויות']} rows={SIZES.map((m) => ({ key: String(m), seen: seen.includes(m), now: m === n, cells: [`$${m}$`, `$${fmt(apart(m))}$`, `$${received(m, noise).filter((q) => q.wrong).length}$`] }))} />
    </Sim>
  );
}
