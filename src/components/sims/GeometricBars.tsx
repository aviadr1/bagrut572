import { useState } from 'react';
import { Arrow, C, Handle, Label, Plot, Seg, usePlot, px } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { clamp, eq, fmt, geoSumReal, p, snap } from '../../lib/plot/math';
import wording from '../../data/sim-copy/GeometricBars.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

function Bar({ x, y, w = 0.62, fill, opacity }: { x: number; y: number; w?: number; fill: string; opacity?: number }) {
  const { X, Y, ux } = usePlot(); const a = px(Y(Math.max(0, y))); const b = px(Y(Math.min(0, y)));
  return <rect x={px(X(x) - (w * ux) / 2)} y={a} width={px(w * ux)} height={Math.max(1, Math.round((b - a) * 100) / 100)} rx="2" fill={fill} opacity={opacity} />;
}
const par = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n));
export default function GeometricBars({ initialA = 4, initialQ = 0.75, initialN = 8, showSums = false, showOdd = false, show = 'all', ...embed }: { show?: 'ratio' | 'sum' | 'all'; initialA?: number; initialQ?: number; initialN?: number; showSums?: boolean; showOdd?: boolean } & Embed) {
  const [a1, setA1] = useState(initialA); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN); const [sums, setSums] = useState(showSums); const [odd, setOdd] = useState(showOdd); const [held, setHeld] = useState<number | null>(null);
  const a = Array.from({ length: n }, (_, i) => a1 * q ** i); const S = a.map((_, i) => geoSumReal(a1, q, i + 1));
  const top = useGlide(held ?? clamp(Math.max(...a.map(Math.abs), ...(sums ? S.map(Math.abs) : []), sums && show === 'all' && Math.abs(q) < 1 ? Math.abs(a1 / (1 - q)) : 0, 1) * 1.25, 1.5, 5e4));
  const neg = useGlide(q < 0 || a1 < 0 ? 1 : 0.14); const pos = useGlide(a1 < 0 && q >= 0 && !sums ? 0.3 : 1);
  const conv = Math.abs(q) < 1; const hold = { onStart: () => setHeld(top), onEnd: () => setHeld(null) };
  const lim = a1 / (1 - q);
  return (
    <Sim embed={{ ...(show === 'ratio' ? { controls: ['q', 'n', 'presets'] } : show === 'sum' ? { controls: ['q', 'n', 'sums', 'presets'] } : {}), ...embed }} name="GeometricBars" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-0.15, n + 0.8]} y={[-top * neg, top * pos]} aspect={0.72} label={wording.diagram.plot} xName="n" yName="">
          {sums && S.map((s, i) => <Bar key={i} x={i + 1} y={s} w={0.86} fill={C.c} opacity={0.3} />)}
          {a.map((v, i) => <Bar key={i} x={i + 1} y={v} fill={odd && i % 2 === 0 ? C.b : C.a} opacity={odd && i % 2 ? 0.3 : 0.85} />)}
          {sums && conv && show === 'all' && <><Seg a={p(-0.15, lim)} b={p(n + 0.8, lim)} stroke={C.c} width={2} dash="7 5" /><Label at={p(n + 0.6, lim)} text="S" anchor="end" dx={0} dy={-8} fill={C.c} /></>}
          {n > 2 && [0, 1, 2].map((i) => i + 1 < n && Math.abs(a[i + 1]) > top * 0.05 && <g key={i}><Arrow a={p(i + 1, a[i])} b={p(i + 2, a[i + 1])} stroke={C.muted} width={1.5} head={7} dash="4 3" /></g>)}
          {a.slice(0, 5).map((v, i) => n <= 12 && <Label key={i} at={p(i + 1, v)} text={`a_${i + 1}`} anchor="middle" dx={0} dy={v < 0 ? 24 : -15} size={14} fill={i === 0 ? C.a : i === 1 ? C.b : C.fg} />)}
          <Handle at={p(1, a1)} name="a1" color={C.a} step={0.5} {...hold} onMove={(v) => { const y = clamp(snap(v.y, 0.5), -10, 10); if (y) setA1(y); }} />
          <Handle at={p(2, a1 * q)} name="a2" color={C.b} step={0.05 * Math.abs(a1)} {...hold} onMove={(v) => setQ(clamp(snap(v.y / a1, 0.05), -2, 2))} />
        </Plot>
      }>
      <Readout lines={show === 'ratio' ? [
        `$a_1=${fmt(a1)}$, $\\;a_2=${fmt(a1 * q)}$`, `$q=\\dfrac{a_2}{a_1}=\\dfrac{${fmt(a1 * q)}}{${fmt(a1)}}=${fmt(q)}$`,
        q === 0 ? wording.readouts.line : q < 0 ? wording.readouts.line2 : wording.readouts.line3,
        q !== 0 && (Math.abs(q) === 1 ? wording.readouts.line4 : Math.abs(q) < 1 ? wording.readouts.line5 : wording.readouts.line6),
      ] : show === 'sum' ? [
        `$a_1=${fmt(a1)}$, $\\;q=${fmt(q)}$, $\\;n=${n}$`, q === 1 ? fillSim(wording.readouts.line7, n, n, par(a1), fmt(S[n - 1])) : `$S_{${n}}=\\dfrac{${fmt(a1)}\\left(${par(q)}^{${n}}-1\\right)}{${fmt(q)}-1} ${eq(S[n - 1], 3)}$`,
        sums ? wording.readouts.line8 : wording.readouts.line9,
      ] : [
        `$a_1=${fmt(a1)}$, $\\;q=\\dfrac{a_2}{a_1}=${fmt(q)}$, $\\;a_n=${par(a1)}\\cdot ${par(q)}^{\\,n-1}$`,
        `$a_{${n}} ${eq(a[n - 1], 3)}$, $\\;S_{${n}} ${eq(S[n - 1], 3)}$`,
        q === 0 ? wording.readouts.line10 : q === 1 ? wording.readouts.line11 : q === -1 ? wording.readouts.line12 : conv ? fillSim(wording.readouts.line13, eq(lim, 3)) : wording.readouts.line14,
        q < 0 && wording.readouts.line15,
        odd && fillSim(wording.readouts.line16, eq(q * q, 4), q < 0 ? ' ' + wording.readouts.line17 : ''),
      ]} />
      <Controls>
        <Slider k="q" label="$q$" value={q} min={-2} max={2} step={0.05} onChange={setQ} show={fmt(q)} />
        <Slider k="n" label={wording.controls.slider} value={n} min={3} max={16} onChange={setN} />
        <Check k="sums" label={wording.controls.check} on={sums} set={setSums} /><Check k="odd" label={wording.controls.check2} on={odd} set={setOdd} />
        <Row k="presets"><Btn onClick={() => { setQ(-0.8); }}>$q=-0.8$</Btn><Btn onClick={() => { setQ(1.4); }}>$q=1.4$</Btn></Row>
      </Controls>
      <Tasks key={show} items={show === 'ratio' ? [
        { ask: wording.tasks.item1.ask, ok: Math.abs(q - 0.5) < 1e-9, why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: q < -1, why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: q === 1, why: wording.tasks.item3.why },
      ] : show === 'sum' ? [
        { ask: wording.tasks.item4.ask, ok: Math.abs(q - 2) < 1e-9, why: wording.tasks.item4.why },
        { ask: wording.tasks.item5.ask, ok: q === -1 && sums, why: wording.tasks.item5.why },
        { ask: wording.tasks.item6.ask, ok: q === 1, why: wording.tasks.item6.why },
      ] : [
        { ask: wording.tasks.item7.ask, ok: Math.abs(q + 2) < 1e-9, why: wording.tasks.item7.why },
        { ask: wording.tasks.item8.ask, ok: sums && a1 > 0 && conv && q < 0, why: wording.tasks.item8.why },
        { ask: wording.tasks.item9.ask, ok: Math.abs(q - 0.75) < 1e-9 && sums, why: wording.tasks.item9.why },
      ]} />
    </Sim>
  );
}
