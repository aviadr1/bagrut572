import { useState } from 'react';
import { Arrow, C, Dot, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { p, rad } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { Line, Shape } from './draw';
import { barReply, type BarGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/BoltedSquare.json';

const wording = bindMoment(wordingData, 'g10-geometry/BoltedSquare', ['zero', 'one', 'two'], 0);

const S = 6;
/** Moment 1: a push turns the square into a rhombus, until one bar is added across it. */
export default function BoltedSquare() {
  const [g, setG] = useState<BarGuess | ''>(''); const [push, setPush] = useState(0); const [bar, setBar] = useState(false); const [seen, see] = useSeen<string>([]);
  const lean = bar ? 0 : push, B = p(0, 0), D = p(S, 0), up = p(S * Math.sin(rad(lean)), S * Math.cos(rad(lean))), A = up, E = p(S + up.x, up.y);
  const note = (v: number, b: boolean) => { if (v >= 20) see(b ? 'bar' : 'free'); };
  const say = push === 0 ? 'אין דחיפה' : bar ? 'דוחפים, והמסגרת לא זזה' : 'המסגרת נוטה';
  return (
    <Sim name="BoltedSquare" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={[-3.4, 11.6]} y={[-1, 7.4]} aspect={0.56} axes={false} grid={false} label={`מסגרת של ארבעה מוטות${bar ? ' עם אלכסון' : ''}. ${say}`}>
          <Shape pts={[B, D, E, A]} fill={bar ? 0.2 : 0.06} width={6} color={bar ? C.c : C.a} />{bar && <Line a={B} b={E} color={C.b} />}
          {push > 0 && <Arrow a={p(A.x - 0.8 - push / 18, A.y)} b={p(A.x - 0.5, A.y)} stroke={C.b} width={4} />}
          {[A, B, D, E].map((q, i) => <Dot key={i} at={q} r={6} fill={C.fg} />)}
        </Plot></>}>
      <Controls><Slider label="עוצמת הדחיפה" value={push} min={0} max={40} step={5} show={String(push)} onChange={(v) => { setPush(v); note(v, bar); }} /></Controls>
      <Row><Btn on={bar} onClick={() => { setBar(!bar); note(push, !bar); }}>{bar ? 'להוציא את המוט האלכסוני' : 'להוסיף מוט אלכסוני'}</Btn></Row>
      <Live items={[{ text: `הזווית בפינה: $${90 - lean}^\\circ$`, tone: C.a }, { text: say, strong: true }]} />
      <Reply {...barReply(g, seen.includes('bar') && seen.includes('free'))} />
    </Sim>
  );
}
