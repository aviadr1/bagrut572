import { useState } from 'react';
import { C, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply, useSeen } from '../Story';
import { above, below, mean, MOVES, START, zeroReply, type ZeroGuess } from './04-spread.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/SumZero.json';

const wording = bindMoment(wordingData, 'g10-statistics/SumZero', ['most', 'far', 'never'], 0);

/** Every point has a line of its own, joined to the mean. Left and right always have the same total length. */
export default function SumZero() {
  const [guess, setGuess] = useState<ZeroGuess | ''>(''); const [v, setV] = useState<number[]>([...START]); const [seen, see] = useSeen<string>([START.join()]);
  const put = (i: number, x: number) => { const n = v.map((q, k) => (k === i ? snap(clamp(x, 0, 10), 1) : q)); setV(n); see(n.join()); };
  const m = mean(v), up = above(v), down = below(v);
  return (
    <Sim name="SumZero" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-0.8, 10.8]} y={[-1.2, 5.8]} aspect={0.62} axes={false} grid={false} label={`נקודות ${v.join(', ')}. ממוצע ${fmt(m)}. מימין לממוצע ${fmt(up)}, משמאל ${fmt(down)}`}>
          <Seg a={p(-0.5, 0)} b={p(10.5, 0)} stroke={C.axis} width={1.5} />
          {[0, 2, 4, 6, 8, 10].map((t) => <Label key={t} at={p(t, -0.9)} text={String(t)} anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />)}
          <Seg a={p(m, 0)} b={p(m, 4.7)} stroke={C.b} width={2} /><Label at={p(clamp(m, 0.6, 9.4), 5.1)} text="ממוצע" anchor="middle" dx={0} dy={0} fill={C.b} size={16} />
          {v.map((x, i) => Math.abs(x - m) > 1e-9 && <Seg key={i} a={p(m, 4 - i + 0.1)} b={p(x, 4 - i + 0.1)} stroke={x > m ? C.c : C.d} width={5} />)}
          {v.map((x, i) => <Handle key={i} name={`נקודה ${i + 1}`} at={p(x, 4 - i + 0.1)} color={C.a} r={7} step={1} valueText={String(x)} onMove={(z) => put(i, z.x)} onArrow={(dx, dy) => put(i, x + dx + dy)} />)}
        </Plot></>}>
      <Live items={[{ text: `מימין $+${fmt(up)}$`, tone: C.c }, { text: `משמאל $-${fmt(down)}$`, tone: C.d }, { text: `ביחד $${fmt(Math.abs(up - down) < 1e-9 ? 0 : up - down)}$`, strong: true }]} />
      <Controls><Row><Btn onClick={() => setV([...START])}>מההתחלה</Btn></Row></Controls>
      <Reply {...zeroReply(guess, seen.length > MOVES)} />
    </Sim>
  );
}
