import { useState } from 'react';
import { C, Fn, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { AGES, carbon, carbonReply, HALF_LIFE, type CarbonGuess } from './01-models.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/growth/CarbonAge.json';

const wording = bindMoment(wordingData, 'growth/CarbonAge', ['none', 'quarter', 'half'], 2);

const TOP = 20000;
/** Carbon 14 left in a bone. Years are drawn in thousands. */
export default function CarbonAge() {
  const [guess, setGuess] = useState<CarbonGuess | ''>(''); const [y, setY] = useState(0); const [seen, see] = useSeen<number>([]);
  const go = (v: number) => { const near = AGES.find((a) => Math.abs(a - v) <= 60); const s = near ?? clamp(snap(v, 10), 0, 60000); setY(s); if (near) see(near); };
  const c = carbon(y); const far = y > TOP; const x = Math.min(y, TOP) / 1000;
  return (
    <Sim name="CarbonAge" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[-1.6, 21]} y={[-0.13, 1.14]} aspect={0.75} xName="" yName="" label={`אחרי ${y} שנים נשארו ${fmt(100 * c, 1)} אחוזים`} grid={false} axes={false}>
          <Seg a={p(0, 0)} b={p(20.6, 0)} stroke={C.axis} width={1.5} /><Seg a={p(0, 0)} b={p(0, 1.05)} stroke={C.axis} width={1.5} />
          {[1, 2, 3].map((k) => <Seg key={k} a={p((k * HALF_LIFE) / 1000, 0)} b={p((k * HALF_LIFE) / 1000, 0.5 ** k)} stroke={C.c} width={1.25} dash="5 5" />)}
          {[1, 2, 3].map((k) => <Label key={`t${k}`} at={p((k * HALF_LIFE) / 1000, 0)} text={String(k * HALF_LIFE)} anchor="middle" dx={0} dy={20} fill={C.c} size={15} />)}
          {!far && <><Fn f={(t) => carbon(t * 1000)} from={0} to={Math.max(x, 0.05)} stroke={C.a} /><Poly close pts={[p(x - 0.45, 0), p(x + 0.45, 0), p(x + 0.45, c), p(x - 0.45, c)]} stroke={C.b} width={1.25} fill={C.b} fillOpacity={0.4} />
            <Label at={p(x, c)} text={`${fmt(100 * c, 1)}%`} dx={13} dy={-12} fill={C.b} size={17} />
            <Handle at={p(x, c)} name="הזמן שעבר" color={C.b} valueText={`${y} שנים, נשארו ${fmt(100 * c, 1)} אחוזים`} onMove={(q) => go(clamp(q.x * 1000, 0, TOP))} onArrow={(dx, dy) => go(clamp(snap(y, 10) + (dx - dy) * 100, 0, TOP))} /></>}
          {far && <Fn f={(t) => carbon(t * 1000)} from={0} to={20} stroke={C.a} />}
        </Plot></>}>
      <Controls>
        <Slider label="שנים" value={Math.min(y, TOP)} min={0} max={TOP} step={10} show={String(y)} onChange={go} />
        <Row label="קפצו אל">{AGES.map((a) => <Btn key={a} on={a === y} onClick={() => go(a)}>{`$${a}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `עברו $${y}$ שנים` }, { text: `נשארו $${fmt(100 * c, 1)}\\%$`, tone: C.b, strong: true }, ...(far ? [{ text: 'רחוק מעבר לציור' }] : [])]} />
      <Reply {...carbonReply(guess, seen.includes(2 * HALF_LIFE))} />
      <Found caption={wording.caption} head={wording.headers} rows={AGES.map((a) => ({ key: String(a), cells: [`$${a}$`, `$${fmt(100 * carbon(a), 1)}\\%$`], seen: seen.includes(a), now: a === y }))} />
    </Sim>
  );
}
