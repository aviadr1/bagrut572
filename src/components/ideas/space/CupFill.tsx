import { useState } from 'react';
import { C, Handle, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from '../vectors/moment';
import { cupReply, FILLS, part, type CupGuess } from './02-areas-and-volumes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/space/CupFill.json';

const wording = bindMoment(wordingData, 'space/CupFill', ['half', 'quarter', 'eighth'], 2);

/** A pointed cup from the side, and next to it the part of the drink as a column. */
export default function CupFill() {
  const [guess, setGuess] = useState<CupGuess | ''>(''); const { v: k, move, seen, has } = useStops(1, FILLS); const go = (v: number) => move(snap(clamp(v, 0.05, 1), 0.05)); const v = part(k); const w = 0.42 * k;
  return (
    <Sim name="CupFill" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.62, 1.12]} y={[-0.17, 1.12]} aspect={0.74} axes={false} grid={false} label={`גביע מלא עד ${fmt(k * 100, 0)} אחוז מהגובה, ובו ${fmt(v * 100, 1)} אחוז מהמשקה`}>
          <Poly pts={[p(0, 0), p(w, k), p(-w, k)]} close stroke="none" width={0} fill={C.a} fillOpacity={0.55} /><Poly pts={[p(-0.42, 1), p(0, 0), p(0.42, 1)]} stroke={C.fg} width={3} />
          <Seg a={p(-0.56, 0.5)} b={p(0.52, 0.5)} stroke={C.muted} width={1.25} dash="5 5" />
          <Poly pts={[p(0.72, 0), p(0.94, 0), p(0.94, v), p(0.72, v)]} close stroke="none" width={0} fill={C.b} fillOpacity={0.85} /><Poly pts={[p(0.72, 0), p(0.94, 0), p(0.94, 1), p(0.72, 1)]} close stroke={C.fg} width={2} />
          <Label at={p(0, 0)} text="גביע" anchor="middle" dx={0} dy={22} size={15} fill={C.a} /><Label at={p(0.83, 0)} text="כמות" anchor="middle" dx={0} dy={22} size={15} fill={C.b} />
          <Handle at={p(w, k)} name="גובה המילוי" color={C.a} valueText={`${fmt(k * 100, 0)} אחוז מהגובה, ${fmt(v * 100, 1)} אחוז מהכמות`} onMove={(q) => go(q.y)} onArrow={(dx, dy) => go(k + (dx + dy) * 0.05)} />
        </Plot></>}>
      <Controls><Slider label="חלק הגובה המלא" value={k} min={0.05} max={1} step={0.05} show={fmt(k)} onChange={(x) => move(snap(x, 0.05))} /></Controls>
      <Live items={[{ text: `גובה $${fmt(k * 100, 0)}\\%$`, tone: C.a }, { text: `משקה $${fmt(v * 100, 1)}\\%$`, tone: C.b, strong: true }]} />
      <Reply {...cupReply(guess, has(0.5))} />
      <Found caption={wording.caption} head={wording.headers} rows={FILLS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === k, cells: [`$${fmt(s)}$`, `$${fmt(part(s) * 100, 1)}\\%$`] }))} />
    </Sim>
  );
}
