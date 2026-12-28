import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, fmt, p, snap } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { fromReply, isOrigin, ratios, TERMS, type FromGuess } from './04-recursion-and-subsequences.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/sequences/MeasureFrom.json';

const wording = bindMoment(wordingData, 'sequences/MeasureFrom', ['0', '4', '-2'], 0);

/** Moment 2: look for the point from which the distances are geometric. */
export default function MeasureFrom() {
  const [guess, setGuess] = useState<FromGuess | ''>(''); const [c, setC] = useState(3); const [found, setFound] = useState(false);
  const move = (v: number) => { const t = snap(clamp(v, -6, 6), 0.5); setC(t); if (isOrigin(t)) setFound(true); }; const [r1, r2] = ratios(c); const ok = isOrigin(c); const col = ok ? C.b : C.c;
  const show = (r: number) => (Number.isFinite(r) ? fmt(r) : '\\text{?}');
  return (
    <Sim name="MeasureFrom" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={(g) => { setGuess(g); move(Number(g)); }} options={wording.options} />
        <Plot x={[-8, 30]} y={[-0.55, 3.7]} aspect={0.7} xName="" yName="n" grid={false} label={`מרחקים של 1, 7 ו־25 מ־${fmt(c)}`}>
          <Seg a={p(c, 0)} b={p(c, 3.5)} stroke={col} width={2} dash="6 5" />
          {TERMS.slice(0, 3).map((a, i) => <g key={a}><Seg a={p(c, i + 1)} b={p(a, i + 1)} stroke={col} width={5} /><Dot at={p(a, i + 1)} r={6} fill={C.a} /></g>)}
          {TERMS.slice(0, 3).map((a, i) => <Label key={a} at={p(Math.max(a, c), i + 1)} text={fmt(a - c).replace('-', '−')} dx={11} dy={5} fill={col} size={17} />)}
          <Handle at={p(c, 0)} name="נקודת המדידה" color={col} valueText={`מודדים מ־${fmt(c)}`} onMove={(q) => move(q.x)} onArrow={(dx, dy) => move(c + (dx + dy) * 0.5)} />
        </Plot></>}>
      <Controls><Slider label="מודדים מ־" value={c} min={-6} max={6} step={0.5} show={fmt(c)} onChange={move} /></Controls>
      <Live items={[{ text: `מרחקים: $${TERMS.slice(0, 3).map((a) => fmt(a - c)).join(',\\ ')}$`, tone: col }, { text: `יחסים: $${show(r1)}$ ואז $${show(r2)}$`, strong: true }]} />
      <Reply {...fromReply(guess, found)} />
    </Sim>
  );
}
