import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Pick, Readout, Row, Sim, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { p } from '../../../lib/plot/math';
import wording from '../../../data/sim-copy/RollLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

export type RollKind = 'coin' | 'die' | 'sum' | 'secret';
interface Kind { names: string[]; /** what we compare with */ p: number[]; roll: () => number; what: string }
const d6 = () => Math.floor(Math.random() * 6);
/** The secret die shows 6 more often: 0.3 instead of 1/6. */
export const SECRET = [0.14, 0.14, 0.14, 0.14, 0.14, 0.3];
const pickBy = (w: number[]) => { let u = Math.random(); for (let i = 0; i < w.length - 1; i++) { u -= w[i]!; if (u < 0) return i; } return w.length - 1; };
export const KINDS: Record<RollKind, Kind> = {
  coin: { names: [wording.readouts.names, wording.readouts.names2], p: [0.5, 0.5], roll: () => (Math.random() < 0.5 ? 0 : 1), what: wording.readouts.what },
  die: { names: ['1', '2', '3', '4', '5', '6'], p: Array(6).fill(1 / 6), roll: d6, what: wording.readouts.what2 },
  sum: { names: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], p: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map((n) => n / 36), roll: () => d6() + d6(), what: wording.readouts.what3 },
  secret: { names: ['1', '2', '3', '4', '5', '6'], p: Array(6).fill(1 / 6), roll: () => pickBy(SECRET), what: wording.readouts.what4 },
};
const pct = (x: number) => `${(100 * x).toFixed(1)}\\%`;

/** Rolls many times and compares the relative frequency of every result with its probability. */
export default function RollLab({ initialKind = 'die', ...embed }: { initialKind?: RollKind } & Embed) {
  const [kind, setKind] = useState<RollKind>(initialKind); const [hits, setHits] = useState<number[]>([]);
  const k = KINDS[kind], m = k.names.length, n = hits.reduce((a, b) => a + b, 0), f = k.names.map((_, i) => (n ? (hits[i] ?? 0) / n : 0));
  const roll = (times: number) => setHits((h) => { const out = k.names.map((_, i) => h[i] ?? 0); for (let i = 0; i < times; i++) out[k.roll()]!++; return out; });
  const gap = Math.max(...f.map((v, i) => Math.abs(v - k.p[i]!))), best = f.indexOf(Math.max(...f));
  const top = Math.max(...k.p, ...f) * 1.22, w = 10 / m;
  return (
    <Sim embed={embed} name="RollLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={<Plot x={[-0.1, 10.1]} y={[-top * 0.13, top]} aspect={0.72} axes={false} grid={false} label={fillSim(wording.diagram.plot, n)}>
        {k.names.map((t, i) => { const a = i * w; return <g key={t}>
          {f[i]! > 0 && <Poly close pts={[p(a + w * 0.16, 0), p(a + w * 0.84, 0), p(a + w * 0.84, f[i]!), p(a + w * 0.16, f[i]!)]} stroke={C.a} fill={C.a} fillOpacity={0.3} />}
          <Seg a={p(a + w * 0.05, k.p[i]!)} b={p(a + w * 0.95, k.p[i]!)} stroke={C.b} width={2.5} dash="6 4" />
        </g>; })}
        <Seg a={p(0, 0)} b={p(10, 0)} stroke={C.muted} width={1.5} />
        {k.names.map((t, i) => <Label key={`t${t}`} at={p((i + 0.5) * w, 0)} text={t} anchor="middle" dx={0} dy={20} size={16} />)}
      </Plot>}>
      <Readout lines={[
        n ? `$${n}$ ${k.what}` : wording.readouts.line,
        n > 0 && fillSim(wording.readouts.line2, k.names[best], pct(f[best]!)),
        n > 0 && fillSim(wording.readouts.line3, pct(gap)),
      ]} />
      <Controls>
        <Row k="roll" label={wording.controls.row}><Btn onClick={() => roll(1)}>$1$</Btn><Btn onClick={() => roll(10)}>$10$</Btn><Btn onClick={() => roll(100)}>$100$</Btn><Btn onClick={() => roll(1000)}>$1000$</Btn><Btn onClick={() => setHits([])}>{wording.controls.button}</Btn></Row>
        <Pick k="kind" label={wording.controls.pick} options={[['coin', wording.controls.pick2], ['die', wording.controls.pick3], ['sum', wording.controls.pick4], ['secret', wording.controls.pick5]] as const} value={kind} onChange={(v) => { setKind(v); setHits([]); }} />
      </Controls>
      <Tasks items={[
        { ask: wording.tasks.item1.ask, ok: kind === 'die' && n >= 1000, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: kind === 'sum' && n >= 1000, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: kind === 'secret' && n >= 1000, why: wording.tasks.item3.why },
      ]} />
    </Sim>
  );
}
