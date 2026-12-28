import { useState } from 'react';
import { C, Handle, Label, Plot, Seg, usePlot, px } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide, usePlay } from '../../lib/plot/hooks';
import { clamp, eq, fmt, p, snap } from '../../lib/plot/math';
import wording from '../../data/sim-copy/InfiniteSquares.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

function Box({ x, y, w, h, fill, opacity }: { x: number; y: number; w: number; h: number; fill: string; opacity: number }) {
  const { X, Y, ux, uy } = usePlot(); const r = (n: number) => Math.round(n * 100) / 100;
  if (w * ux < 0.3 || h * uy < 0.3) return null;
  return <rect x={px(X(x))} y={px(Y(y + h))} width={r(w * ux)} height={r(h * uy)} fill={fill} fillOpacity={opacity} stroke={C.bg} strokeWidth={Math.min(1.5, w * ux * 0.1)} />;
}
/** Unit square cut again and again: each step takes the fraction 1-q of what is left. */
export function cutSquare(q: number, n: number) {
  const out: { x: number; y: number; w: number; h: number }[] = []; let x = 0; let y = 0; let w = 1; let h = 1;
  for (let i = 0; i < n; i++) { if (i % 2 === 0) { const c = w * (1 - q); out.push({ x, y, w: c, h }); x += c; w -= c; } else { const c = h * (1 - q); out.push({ x, y, w, h: c }); y += c; h -= c; } }
  return { cuts: out, left: { x, y, w, h } };
}
const COL = [C.a, C.c, C.d, C.b];
type Mode = 'cut' | 'row';
export default function InfiniteSquares({ initialMode = 'cut' as Mode, initialQ = 0.5, initialN = 3, show = 'all', ...embed }: { show?: 'limit' | 'all'; initialMode?: Mode; initialQ?: number; initialN?: number } & Embed) {
  const [mode, setMode] = useState<Mode>(initialMode); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN); const [line, setLine] = useState(true);
  const { play, stop, playing } = usePlay((v) => setN(Math.round(v)));
  const { cuts, left } = cutSquare(q, n); const total = 1 / (1 - q); const W = useGlide(clamp(total * 1.12, 1.7, 7)); let s = 0;
  const row = Array.from({ length: n }, (_, i) => { const side = q ** i; const o = { x: s, side }; s += side; return o; });
  const rest = q ** n; const showQ = q === 0.5 ? '\\tfrac12' : fmt(q);
  return (
    <Sim embed={{ ...(show === 'limit' ? { controls: ['n', 'q', 'play'], lines: [1, 2, 4] } : {}), ...embed }} name="InfiniteSquares" title={wording.opening.title} ask={mode === 'cut' ? wording.opening.ask : wording.opening.ask2}
      stage={mode === 'cut' ? (
        <Plot x={[-0.06, 1.06]} y={[-0.06, 1.06]} axes={false} grid={false} label={wording.diagram.plot}>
          <Box x={0} y={0} w={1} h={1} fill={C.grid} opacity={0.5} />
          {cuts.map((c, i) => <Box key={i} {...c} fill={COL[i % 4]} opacity={0.55} />)}
          {cuts.slice(0, 6).map((c, i) => Math.min(c.w, c.h) > 0.08 && <Label key={i} at={p(c.x + c.w / 2, c.y + c.h / 2)} text={`a_${i + 1}`} anchor="middle" dx={0} dy={6} size={18} />)}
          <Box {...left} fill={C.bg} opacity={0.6} />
          <Handle at={p(1 - q, 0.5)} name={wording.diagram.handle} k="q" color={C.a} step={0.05} onMove={(v) => { stop(); setQ(clamp(snap(1 - v.x, 0.05), 0.05, 0.9)); }} />
        </Plot>
      ) : (
        <Plot x={[-0.08 * W, W]} y={[-0.2 * W * 0.5, W * 0.5]} aspect={0.6 / 1.08} label={wording.diagram.plot2} yName="">
          {row.map((o, i) => <Box key={i} x={o.x} y={0} w={o.side} h={o.side} fill={COL[i % 4]} opacity={0.5} />)}
          {line && <Seg a={p(0, 1)} b={p(total, 0)} stroke={C.b} width={2} dash="7 5" />}
          <Seg a={p(total, -0.02 * W)} b={p(total, 0.12 * W)} stroke={C.b} width={3} /><Label at={p(total, 0)} text="S" anchor="middle" dx={0} dy={32} fill={C.b} />
          {row.slice(0, 4).map((o, i) => o.side / W > 0.06 && <Label key={i} at={p(o.x + o.side / 2, 0)} text={i ? (i === 1 ? 'q' : `q^${i}`) : '1'} anchor="middle" dx={0} dy={-8} size={15} />)}
          <Handle at={p(1 + q, q)} name={wording.diagram.handle2} k="q" color={C.c} onMove={(v) => { stop(); setQ(clamp(snap(v.x - 1, 0.05), 0.05, 0.9)); }} onArrow={(dx, dy) => setQ(clamp(snap(q + (dx + dy) * 0.05, 0.05), 0.05, 0.9))} />
        </Plot>
      )}>
      <Pick k="mode" value={mode} onChange={setMode} options={[['cut', wording.controls.pick], ['row', wording.controls.pick2]]} />
      <Readout lines={mode === 'cut' ? [
        fillSim(wording.readouts.line, fmt(1 - q), fmt(1 - q), showQ),
        fillSim(wording.readouts.line2, n, n, eq(1 - rest, 4), n, eq(rest, 5)),
        fillSim(wording.readouts.line3, fmt(1 - q), fmt(q)),
        show === 'limit' && wording.readouts.line4,
      ] : [
        fillSim(wording.readouts.line5, fmt(q), n, eq((1 - rest) / (1 - q), 4)),
        fillSim(wording.readouts.line6, eq(total, 3)),
        fillSim(wording.readouts.line7, eq(1 / (1 - q * q), 3)),
      ]} />
      <Controls>
        <Slider k="n" label={wording.controls.slider} value={n} min={1} max={30} onChange={(v) => { stop(); setN(v); }} />
        <Slider k="q" label="$q$" value={q} min={0.05} max={0.9} step={0.05} onChange={(v) => { stop(); setQ(v); }} show={fmt(q)} />
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(1, 16, 5200))}>{playing ? wording.controls.button : wording.controls.button2}</Btn></Row>
        {mode === 'row' && <Check k="line" label={wording.controls.check} on={line} set={setLine} />}
      </Controls>
      <Tasks key={mode} items={mode === 'cut' ? [
        { ask: wording.tasks.item1.ask, ok: q === 0.5 && n === 7, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: q === 0.9 && 1 - rest > 0.9, why: wording.tasks.item2.why },
      ] : [
        { ask: wording.tasks.item3.ask, ok: q === 0.75, why: wording.tasks.item3.why },
        { ask: wording.tasks.item4.ask, ok: q === 0.5, why: wording.tasks.item4.why },
      ]} />
    </Sim>
  );
}
