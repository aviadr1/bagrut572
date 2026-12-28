import { useState } from 'react';
import { C, Dot, Label, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { dist, fmt } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { Line, Shape } from './draw';
import { cell, L, meetAt, meetReply, R, top, type MeetGuess } from './05-bisectors.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-geometry/ThreePumps.json';

const wording = bindMoment(wordingData, 'g10-geometry/ThreePumps', ['inside', 'out', 'none'], 0);

const X: [number, number] = [-1, 13], Y: [number, number] = [-4.6, 11];
/** Moment 2: three pumps and the area that belongs to each. The three borders meet in one point, sometimes outside the triangle. */
export default function ThreePumps() {
  const [g, setG] = useState<MeetGuess | ''>(''); const [h, setH] = useState(9); const [seen, see] = useSeen<string>([]);
  const T = top(h), O = meetAt(h), where = O.y > 1.001 ? 'in' : O.y < 0.999 ? 'out' : 'on';
  const say = { in: 'הנקודה בתוך המשולש', on: 'הנקודה בדיוק על הצלע', out: 'הנקודה מחוץ למשולש' }[where];
  return (
    <Sim name="ThreePumps" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={g} onChange={setG} options={wording.options} />
        <Plot x={X} y={Y} aspect={1.114} axes={false} grid={false} label={`שלוש משאבות ושלושה אזורים. ${say}`}>
          <Shape pts={cell(L, [R, T], X, Y)} color={C.a} fill={0.2} width={1.5} /><Shape pts={cell(R, [L, T], X, Y)} color={C.b} fill={0.2} width={1.5} /><Shape pts={cell(T, [L, R], X, Y)} color={C.d} fill={0.2} width={1.5} />
          <Line a={L} b={R} color={C.fg} /><Line a={R} b={T} color={C.fg} /><Line a={T} b={L} color={C.fg} />
          {[L, R, T].map((q, i) => <Line key={i} a={O} b={q} color={C.c} dash="6 5" />)}
          <Dot at={L} r={8} fill={C.a} /><Dot at={R} r={8} fill={C.b} /><Dot at={T} r={8} fill={C.d} />
          {[L, R, T].map((q, i) => <Label key={i} at={q} text={'ABC'[i]!} anchor="middle" dx={[-14, 14, 0][i]!} dy={[18, 18, -14][i]!} fill={C.fg} size={17} />)}
          <Dot at={O} r={7} fill={C.c} />
        </Plot></>}>
      <Controls><Slider label="המרחק של C צפונה מהקו שבין A ל־B" value={h - 1} min={2.5} max={9} step={0.5} show={fmt(h - 1, 1)} onChange={(v) => { const n = v + 1; setH(n); if (meetAt(n).y < 0.999) see('out'); }} /></Controls>
      <Live items={[{ text: `המרחק מהנקודה לכל משאבה: $${fmt(dist(O, L), 2)}$`, tone: C.c }, { text: say, strong: true }]} />
      <Reply {...meetReply(g, seen.includes('out'))} />
    </Sim>
  );
}
