import { useState } from 'react';
import { C, Dot, Fn, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { cTex, p, sgn, toP, add } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { HEIGHTS, liftReply, solve, type LiftGuess } from './06-equations.story';
import { join, passed } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/LiftParabola.json';

const wording = bindMoment(wordingData, 'complex/LiftParabola', ['gone', 'stuck', 'leave'], 2);

const both = (h: number) => { const [a, b] = solve(h); return h === 0 ? '$2$' : h < 0 ? `$${cTex(b)},\\ ${cTex(a)}$` : `$2\\pm ${cTex(p(0, a.y))}$`; };
/** Lift (x-2)^2+h: its solutions meet on the axis and then leave it. */
export default function LiftParabola() {
  const [guess, setGuess] = useState<LiftGuess | ''>(''); const [h, setH] = useState(-4); const [seen, setSeen] = useState<number[]>([-4]); const [flip, setFlip] = useState(false);
  const [a, b] = solve(h); const s = Math.sqrt(Math.abs(h)); const set = (v: number) => { setSeen((o) => join(o, passed(HEIGHTS, h, v))); setH(v); }; const reached = seen.includes(9);
  return (
    <Sim name="LiftParabola" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-4.2, 8.2]} y={[-4.9, 11.1]} aspect={16 / 12.4} yName="" label={`הפרבולה עם h=${h}, והפתרונות ${cTex(a)} ו ${cTex(b)}`}>
          {flip && h > 0 && <><Fn f={(x) => h - (x - 2) ** 2} stroke={C.c} width={2} dash="7 5" />
            {[0, 180].map((d) => <Poly key={d} pts={Array.from({ length: 19 }, (_, k) => add(p(2, 0), toP({ r: s, deg: d + 5 * k })))} stroke={C.muted} width={2} dash="3 4" />)}
            <Dot at={p(2 - s, 0)} r={5.5} fill={C.c} /><Dot at={p(2 + s, 0)} r={5.5} fill={C.c} /></>}
          <Fn f={(x) => (x - 2) ** 2 + h} stroke={C.a} width={3} />
          <Seg a={a} b={b} stroke={C.b} width={2} /><Dot at={a} r={7.5} fill={C.b} /><Dot at={b} r={7.5} fill={C.b} />
        </Plot></>}>
      <Controls>
        <Slider label="הגובה $h$" value={h} min={-4} max={9} onChange={set} />
        <Row><Btn on={flip} onClick={() => setFlip(!flip)}>הפכו את הפרבולה סביב הקודקוד</Btn></Row>
      </Controls>
      <Live items={[{ text: `$(x-2)^2${sgn(h)}=0$`, tone: C.a }, { text: `הפתרונות ${both(h)}`, tone: C.b, strong: true }]} />
      <Reply {...liftReply(guess, reached)} />
      <Found caption={wording.caption} head={wording.headers} rows={HEIGHTS.map((v) => ({ key: String(v), seen: seen.includes(v), now: v === h, cells: [`$${v}$`, both(v)] }))} />
    </Sim>
  );
}
