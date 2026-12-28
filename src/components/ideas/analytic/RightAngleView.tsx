import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Ring, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { angDiff, argDeg, clamp, fmt, p, snap, toP, type P } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { R, viewAngle, viewReply, type ViewGuess } from './05-loci.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/analytic/RightAngleView.json';

const wording = bindMoment(wordingData, 'analytic/RightAngleView', ['line', 'full', 'holes'], 0);

const HINTS = [90, 40, 140, 250, 300, 200, 340, 70]; const A = p(-R, 0), B = p(R, 0); const same = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y) < 1e-6;
/** Moment 3: from which points is AB seen at a right angle, and which two points on the curve do not count. */
export default function RightAngleView() {
  const [guess, setGuess] = useState<ViewGuess>(''); const [q, setQ] = useState<P>(p(1, 3.6)); const [marks, setMarks] = useState<number[]>([]); const [end, setEnd] = useState(false); const v = viewAngle(q); const hit = v !== null && Math.abs(v - 90) < 0.05; const reply = viewReply(guess, marks.length, end);
  const free = (d: number, l: number[]) => !l.some((m) => Math.abs(angDiff(m, d)) < 15);
  const put = (d: number) => { setQ(toP({ r: R, deg: d })); setMarks((s) => (free(d, s) ? [...s, d] : s)); };
  const corner = (c: P) => { setQ(c); setEnd(true); };
  const move = (z: P, grip = 0.3) => { const c = [A, B].find((e) => Math.hypot(z.x - e.x, z.y - e.y) < 0.3); if (c) return corner(c); const r = Math.hypot(z.x, z.y); if (Math.abs(r - R) < grip) put(Math.round(argDeg(z)!)); else setQ(p(snap(clamp(z.x, -4.6, 4.6), 0.1), snap(clamp(z.y, -4.4, 4.4), 0.1))); };
  const arrow = (dx: number, dy: number) => { if (hit) { const n = p(q.x + dx * 0.4, q.y + dy * 0.4); setQ(p(clamp(n.x, -4.6, 4.6), clamp(n.y, -4.4, 4.4))); } else move(p(q.x + dx * 0.2, q.y + dy * 0.2), 0.12); };
  return (
    <Sim name="RightAngleView" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-5, 5]} y={[-4.8, 4.8]} aspect={0.96} axes={false} label={v === null ? 'P בקצה הקטע, אין זווית' : `רואים את AB בזווית ${fmt(v, 0)} מעלות`}>
          {reply.done && <Ring at={p(0, 0)} r={R} stroke={C.d} width={3} />}
          <Seg a={A} b={B} stroke={C.fg} width={3.5} />
          <Seg a={q} b={A} stroke={C.b} width={2.5} /><Seg a={q} b={B} stroke={C.b} width={2.5} />
          {marks.map((d) => <Dot key={d} at={toP({ r: R, deg: d })} r={5} fill={C.d} />)}
          <Dot at={A} r={6} fill={C.fg} hollow={reply.done} /><Dot at={B} r={6} fill={C.fg} hollow={reply.done} />
          <Label at={A} text="A" anchor="end" dx={-12} dy={6} size={18} /><Label at={B} text="B" anchor="start" dx={12} dy={6} size={18} />
          <Handle at={q} name="P" color={hit ? C.d : C.b} label={same(q, A) || same(q, B) ? undefined : 'P'} ldy={q.y < 0 ? 26 : -12} valueText={v === null ? 'אין זווית' : `זווית ${fmt(v, 1)} מעלות`} onMove={(z) => move(z)} onArrow={arrow} />
        </Plot></>}>
      <Controls><Row><Btn onClick={() => { const d = HINTS.find((h) => free(h, marks)); if (d !== undefined) put(d); }}>הראו מקום נוסף</Btn><Btn onClick={() => corner(A)}>אל $A$</Btn><Btn onClick={() => corner(B)}>אל $B$</Btn></Row></Controls>
      <Live items={[{ text: v === null ? 'אין זווית' : `הזווית $${fmt(v, 1)}^\\circ$`, tone: hit ? C.d : C.b, strong: true }, { text: `סימנים: $${marks.length}$`, tone: C.d }]} />
      <Reply {...reply} />
    </Sim>
  );
}
