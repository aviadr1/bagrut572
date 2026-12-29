import { useState } from 'react';
import { Arrow, C, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { abs, clamp, cTex, fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { timesI, turnReply, type TurnGuess } from './02-gauss-plane.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/QuarterTurn.json';

const wording = bindMoment(wordingData, 'complex/QuarterTurn', ['swap', 'quarter', 'half'], 2);

/** z, iz, -z, -iz: the two legs change places and one changes its sign. */
export default function QuarterTurn() {
  const [guess, setGuess] = useState<TurnGuess | ''>(''); const [z, setZ] = useState(p(3, 1)); const [n, setN] = useState(0); const [top, setTop] = useState(0);
  const q = timesI(z, n); const odd = n % 2 === 1; const go = (k: number) => { setN(k); setTop((t) => Math.max(t, k)); };
  const move = (x: number, y: number) => { const v = p(clamp(Math.round(x), -4, 4) || 0, clamp(Math.round(y), -4, 4) || 0); if (v.x || v.y) setZ(v); };
  return (
    <Sim name="QuarterTurn" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-5, 5]} aspect={0.98} xName="Re" yName="Im" label={`z הוא ${cTex(z)}, אחרי ${n} כפלים ב i הוא ${cTex(q)}`}>
          <Seg a={p(0, 0)} b={p(z.x, 0)} stroke={C.c} width={2} opacity={0.6} /><Seg a={p(z.x, 0)} b={z} stroke={C.d} width={2} opacity={0.6} />
          {n > 0 && <><Seg a={p(0, 0)} b={odd ? p(0, q.y) : p(q.x, 0)} stroke={C.c} width={4.5} /><Seg a={odd ? p(0, q.y) : p(q.x, 0)} b={q} stroke={C.d} width={4.5} /></>}
          <Arrow a={p(0, 0)} b={z} stroke={C.a} width={3} />
          {n > 0 && <Arrow a={p(0, 0)} b={q} stroke={C.b} width={3.5} />}
          {n > 0 && n < 4 && <Label at={q} text={['', 'iz', 'i^2z', 'i^3z'][n]!} dx={q.x < 0 ? -10 : 10} dy={q.y < 0 ? 20 : -10} anchor={q.x < 0 ? 'end' : 'start'} fill={C.b} size={18} />}
          <Handle at={z} name="הנקודה z" label="z" color={C.a} valueText={cTex(z)} onMove={(v) => move(v.x, v.y)} onArrow={(dx, dy) => move(z.x + dx, z.y + dy)} />
        </Plot></>}>
      <Controls><Row><Btn primary onClick={() => go(n < 4 ? n + 1 : 0)}>{n < 4 ? 'כפלו ב $i$' : 'מההתחלה'}</Btn></Row></Controls>
      <Live items={[{ text: `הסתובבנו $${90 * n}^\\circ$`, tone: C.b }, { text: `המרחק מהראשית $${fmt(abs(q))}$`, strong: true }]} />
      <Reply {...turnReply(guess, top > 0)} />
      <Found caption={wording.caption} head={wording.headers} rows={[0, 1, 2, 3, 4].map((k) => { const v = timesI(z, k); return { key: String(k), seen: k <= top, now: k === n, cells: [`$${k}$`, `$(${v.x},${v.y})$`] }; })} />
    </Sim>
  );
}
