import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { clamp, eq, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { LIMIT, mean, planOf, PLANS, sd, wideReply, type Plan } from './04-spread.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-statistics/WideAsPossible.json';

const wording = bindMoment(wordingData, 'g10-statistics/WideAsPossible', ['even', 'middle', 'ends'], 2);

const NAMES: Record<Plan, string> = { even: wording.options[0]![1], middle: wording.options[1]![1], ends: wording.options[2]![1] };
const KEYS = Object.keys(PLANS) as Plan[];
/** Four points between 0 and 10: which arrangement has the largest standard deviation? */
export default function WideAsPossible() {
  const [guess, setGuess] = useState<Plan | ''>(''); const [v, setV] = useState<number[]>([4, 5, 5, 6]); const [seen, see] = useSeen<Plan>([]);
  const go = (n: number[]) => { setV(n); const k = planOf(n); if (k) see(k); };
  const put = (i: number, x: number) => go(v.map((q, k) => (k === i ? snap(clamp(x, 0, LIMIT), 1) : q)));
  const m = mean(v), s = sd(v), now = planOf(v);
  return (
    <Sim name="WideAsPossible" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={KEYS.map((k) => [k, NAMES[k]] as const)} value={guess} onChange={setGuess} />
        <Plot x={[-0.8, 10.8]} y={[-1.2, 4.2]} aspect={0.5} axes={false} grid={false} label={`נקודות ${v.join(', ')}. ממוצע ${fmt(m)}, סטיית תקן ${fmt(s)}`}>
          <Poly close pts={[p(m - s, 0), p(m + s, 0), p(m + s, 3.9), p(m - s, 3.9)]} stroke={C.c} fill={C.c} fillOpacity={0.12} width={1.25} />
          <Seg a={p(-0.5, 0)} b={p(10.5, 0)} stroke={C.axis} width={1.5} /><Seg a={p(m, 0)} b={p(m, 3.9)} stroke={C.b} width={2} dash="5 4" />
          {[0, 2, 4, 6, 8, 10].map((t) => <Label key={t} at={p(t, -0.9)} text={String(t)} anchor="middle" dx={0} dy={0} fill={C.muted} size={15} />)}
          {v.map((x, i) => <Handle key={i} name={`נקודה ${i + 1}`} at={p(x, 0.55 + 0.9 * v.slice(0, i).filter((q) => q === x).length)} color={C.a} r={7} step={1} valueText={String(x)} onMove={(z) => put(i, z.x)} onArrow={(dx, dy) => put(i, x + dx + dy)} />)}
        </Plot></>}>
      <Controls><Row label="לסדר:">{KEYS.map((k) => <Btn key={k} on={now === k} onClick={() => go([...PLANS[k]])}>{NAMES[k]}</Btn>)}</Row></Controls>
      <Live items={[{ text: `ממוצע $${fmt(m)}$`, tone: C.b }, { text: `$S${eq(s)}$`, tone: C.c, strong: true }]} />
      <Reply {...wideReply(guess, KEYS.every((k) => seen.includes(k)))} />
      <Found caption={wording.caption} head={wording.headers} rows={KEYS.map((k) => ({ key: k, cells: [`$${PLANS[k].join(', ')}$`, `$${fmt(sd(PLANS[k]))}$`], seen: seen.includes(k), now: now === k }))} />
    </Sim>
  );
}
