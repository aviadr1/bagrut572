import { useState } from 'react';
import { C, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { baseReply, heightReply, ratio, type BaseGuess, type HeightGuess } from './01-exponential.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/exp-log/SlopeAlong.json';
import otherWordingData from '../../../data/moments/exp-log/SlopeBase.json';

const wording = bindMoment(wordingData, 'exp-log/SlopeAlong', ['same', 'four', 'sixteen'], 3);
const otherWording = bindMoment(otherWordingData, 'exp-log/SlopeBase', ['up', 'same', 'down'], 2);

const STOPS = [-1, 0, 1, 2]; const BASES = [0.5, 1, 2, 3, 4]; const TOP = 4.3;
const passed = (list: number[], from: number, to: number) => list.filter((s) => s >= Math.min(from, to) - 1e-9 && s <= Math.max(from, to) + 1e-9);
/** Moment 2. part="point": the ratio of slope to height along 2^x. part="base": the same ratio for other bases. */
export default function SlopeRatio({ part = 'point' }: { part?: 'point' | 'base' }) {
  const point = part === 'point'; const [a, setA] = useState(2); const [x, setX] = useState(0); const [seen, setSeen] = useState<number[]>(point ? [0] : [2]);
  const [g1, setG1] = useState<HeightGuess>(''); const [g2, setG2] = useState<BaseGuess>(''); const y = a ** x; const k = ratio(a); const m = k * y;
  const mark = (list: number[]) => setSeen((s) => [...new Set([...s, ...list])]);
  const moveX = (v: number) => { const L = Math.log(TOP) / Math.abs(k || 1e-9); const n = snap(clamp(v, k < 0 ? -L : -3, k > 0 ? L : 2.6), 0.1); const t = a ** n > TOP ? n - 0.1 * Math.sign(k) : n; if (point) mark(passed(STOPS, x, t)); setX(snap(t, 0.1)); };
  const moveA = (v: number) => { mark(passed(BASES, a, v)); setA(v); if (v ** x > TOP) setX(snap(Math.floor((Math.log(TOP) / Math.log(v)) * 10) / 10, 0.1)); };
  const reply = point ? heightReply(g1, seen.includes(2)) : baseReply(g2, seen.includes(3)); const rise = Math.abs(m) > 0.12;
  return (
    <Sim name={point ? 'SlopeAlong' : 'SlopeBase'} title={point ? wording.title : otherWording.title} ask={point ? wording.instructions : otherWording.instructions}
      stage={<>
        {point ? <Guess ask={wording.question} value={g1} onChange={setG1} options={wording.options} />
          : <Guess ask={otherWording.question} value={g2} onChange={setG2} options={otherWording.options} />}
        <Plot x={[-3.6, 4]} y={[-0.9, 7.1]} aspect={1} label={`הגרף של ${fmt(a)} בחזקת x, עם הגובה והשיפוע בנקודה`}>
          <Seg a={p(x - 6, y - 6 * m)} b={p(x + 6, y + 6 * m)} stroke={C.muted} width={1.25} dash="5 5" />
          <Fn f={(t) => a ** t} stroke={C.a} />
          <Seg a={p(x, 0)} b={p(x, y)} stroke={C.b} width={4} />
          <Seg a={p(x, y)} b={p(x + 1, y)} stroke={C.fg} width={2} />
          <Seg a={p(x + 1, y)} b={p(x + 1, y + m)} stroke={C.c} width={4} />
          {y > 1.6 ? <Label at={p(x, y * 0.4)} text={fmt(y)} dx={9} dy={5} fill={C.b} /> : <Label at={p(x, y / 2)} text={fmt(y)} anchor="end" dx={-9} dy={5} fill={C.b} />}
          <Label at={p(x + 0.5, y)} text="1" anchor="middle" dx={0} dy={m < 0 ? -8 : 18} />
          {rise && <Label at={p(x + 1, y + m / 2)} text={fmt(m)} dx={9} dy={5} fill={C.c} />}
          <Handle at={p(x, y)} name="נקודה על הגרף" color={C.a} valueText={`גובה ${fmt(y)}, שיפוע ${fmt(m)}, שיפוע חלקי גובה ${fmt(k, 3)}`} onMove={(q) => moveX(q.x)} onArrow={(dx, dy) => moveX(x + (dx + dy) * 0.1)} />
        </Plot></>}>
      <Controls>{point ? <Slider label="המקום $x$" value={x} min={-3} max={2.1} step={0.1} show={fmt(x)} onChange={moveX} /> : <Slider label="הבסיס $a$" value={a} min={0.5} max={4} step={0.1} show={fmt(a)} onChange={(v) => moveA(snap(v, 0.1))} />}</Controls>
      <Live items={[{ text: `גובה $${fmt(y)}$`, tone: C.b }, { text: `שיפוע $${fmt(m)}$`, tone: C.c }, { text: `שיפוע חלקי גובה $${fmt(k, 3)}$`, strong: true }]} />
      <Reply {...reply} />
      {point ? <Found caption={wording.caption} head={wording.headers} rows={STOPS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === x, cells: [`$${fmt(2 ** s)}$`, `$${fmt(Math.LN2 * 2 ** s, 3)}$`, `$${fmt(Math.LN2, 3)}$`] }))} />
        : <Found caption={otherWording.caption} head={otherWording.headers} rows={BASES.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === a, cells: [`$${fmt(s)}$`, `$${fmt(ratio(s), 3)}$`] }))} />}
    </Sim>
  );
}
