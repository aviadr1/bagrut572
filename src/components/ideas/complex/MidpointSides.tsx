import { useState } from 'react';
import { Arrow, C, Dot, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, cTex, p, type P } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { kindOf, mids, shapeReply, SHAPES, sideReply, sides, type Kind, type Quad, type ShapeGuess, type SideGuess } from './02-gauss-plane.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/MidpointShape.json';
import otherWordingData from '../../../data/moments/complex/MidpointSide.json';

const wording = bindMoment(wordingData, 'complex/MidpointShape', ['always', 'convex', 'any'], 3);
const otherWording = bindMoment(otherWordingData, 'complex/MidpointSide', ['long', 'turn', 'same'], 0);

const KINDS = Object.keys(SHAPES) as Kind[]; const NAME = ['a', 'b', 'c', 'd'];
/** The middles of the sides of any quadrilateral. part="shape": all vertices move. part="side": only b moves, and one side of the inner figure is watched. */
export default function MidpointSides({ part = 'shape' }: { part?: 'shape' | 'side' }) {
  const all = part === 'shape'; const [q, setQ] = useState<Quad>(SHAPES.convex.q); const [seen, setSeen] = useState<string[]>(['convex']); const [far, setFar] = useState(false);
  const [g1, setG1] = useState<ShapeGuess | ''>(''); const [g2, setG2] = useState<SideGuess | ''>('');
  const m = mids(q); const [s1, s2] = sides(q); const kind = kindOf(q); const set = (n: Quad) => { setQ(n); setSeen((o) => join(o, [kindOf(n)])); if (Math.hypot(n[1].x - 5, n[1].y - 1) >= 2) setFar(true); };
  const move = (i: number, z: P) => { const n = [...q] as Quad; n[i] = p(clamp(Math.round(z.x), 0, 8), clamp(Math.round(z.y), 0, 8)); set(n); };
  return (
    <Sim name={all ? 'MidpointShape' : 'MidpointSide'} title={all ? wording.title : otherWording.title} ask={all ? wording.instructions : otherWording.instructions}
      stage={<>
        {all ? <Guess ask={wording.question} value={g1} onChange={setG1} options={wording.options} />
          : <Guess ask={otherWording.question} value={g2} onChange={setG2} options={otherWording.options} />}
        <Plot x={[-0.7, 8.7]} y={[-0.9, 8.7]} aspect={1} xName="Re" yName="Im" label={all ? 'מרובע ובתוכו הצורה שמחברת את אמצעי הצלעות' : 'מרובע, האלכסון מ־a ל־c והחץ בין אמצעי הצלעות שנפגשות ב־b'}>
          <Poly pts={q} close stroke={C.muted} width={2} /><Poly pts={m} close stroke={C.b} width={all ? 2.5 : 1.5} fill={C.b} fillOpacity={0.14} />
          {!all && <Seg a={q[0]} b={q[2]} stroke={C.c} width={2} dash="6 5" />}
          <Arrow a={m[0]!} b={m[1]!} stroke={C.b} width={4} />{all && <Arrow a={m[3]!} b={m[2]!} stroke={C.b} width={4} />}
          {m.map((v, i) => <Dot key={i} at={v} r={4} fill={C.b} />)}
          {q.map((v, i) => { const low = v.y < (m[0]!.y + m[2]!.y) / 2; return all || i === 1 ? <Handle key={i} at={v} name={`הקודקוד ${NAME[i]}`} label={NAME[i]} ldx={v.x < 4 ? -20 : 12} ldy={low ? 22 : -12} color={C.a} valueText={cTex(v)} onMove={(z) => move(i, z)} onArrow={(dx, dy) => move(i, p(v.x + dx, v.y + dy))} /> : <g key={i}><Dot at={v} r={5.5} fill={C.muted} /><Label at={v} text={NAME[i]!} dx={v.x < 4 ? -16 : 10} dy={low ? 20 : -10} size={18} /></g>; })}
        </Plot></>}>
      {all && <Controls><Row label="מרובע">{KINDS.map((k) => <Btn key={k} on={kind === k} onClick={() => set(SHAPES[k].q)}>{SHAPES[k].name}</Btn>)}</Row></Controls>}
      {all ? <Live items={[{ text: `חץ אחד $${cTex(s1)}$`, tone: C.b, strong: true }, { text: `החץ שממולו $${cTex(s2)}$`, tone: C.b, strong: true }]} />
        : <Live items={[{ text: `$b=${cTex(q[1])}$`, tone: C.a }, { text: `החץ העבה $${cTex(s1)}$`, tone: C.b, strong: true }]} />}
      <Reply {...(all ? shapeReply(g1, KINDS.every((k) => seen.includes(k))) : sideReply(g2, far))} />
      {all && <Found caption={wording.caption} head={wording.headers} rows={KINDS.map((k) => { const [u, v] = sides(kind === k ? q : SHAPES[k].q); return { key: k, seen: seen.includes(k), now: kind === k, cells: [SHAPES[k].name, `$${cTex(u)}$`, `$${cTex(v)}$`] }; })} />}
    </Sim>
  );
}
