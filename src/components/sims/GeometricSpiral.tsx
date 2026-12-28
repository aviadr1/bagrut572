import { useState } from 'react';
import { Arrow, Arc, C, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, Check, cisText, Controls, Dial, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { cis, clamp, eq, fmt, geoTerm, geoTerms, isImag, isReal, mod, near, p, polygonOf, snapPolar, toP, type Polar } from '../../lib/plot/math';
import wording from '../../data/sim-copy/GeometricSpiral.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

const O = p(0, 0);
const PRESETS: [string, Polar][] = [[wording.controls.presets, { r: 0.85, deg: 30 }], [wording.controls.presets2, { r: 1, deg: 60 }], [wording.controls.presets3, { r: 1.15, deg: 30 }], [wording.controls.presets4, { r: 0.8, deg: 180 }]];
const listTex = (a: number[]) => (a.length > 8 ? `${a.slice(0, 7).join(',')},\\dots` : a.join(','));

export default function GeometricSpiral({ initialZ1 = { r: 2, deg: 30 }, initialQ = { r: 0.85, deg: 30 }, initialN = 14, show = 'all', showTriangles = show === 'all', showAxisMarks = show === 'all', ...embed }: { show?: 'spiral' | 'all'; initialZ1?: Polar; initialQ?: Polar; initialN?: number; showTriangles?: boolean; showAxisMarks?: boolean } & Embed) {
  const [z1, setZ1] = useState(initialZ1); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN);
  const [tri, setTri] = useState(showTriangles); const [axesMark, setAxesMark] = useState(showAxisMarks); const [held, setHeld] = useState<number | null>(null);
  const basic = show === 'spiral'; const terms = geoTerms(z1, q, n); const pts = terms.map(toP);
  const far = Math.max(...terms.map((t) => t.r));
  const R = useGlide(held ?? clamp(far * 1.25, 2.6, 40));
  const poly = polygonOf(q); const reals = terms.flatMap((t, i) => (isReal(t) ? [i + 1] : [])); const imags = terms.flatMap((t, i) => (isImag(t) ? [i + 1] : []));
  const T = (k: number) => geoTerm(z1, q, k); const live = z1.r > 0 && q.r > 0;
  const kind = !live ? wording.readouts.kind : near(q.r, 1)
    ? basic ? wording.readouts.kind2 : poly && poly.k > 2 ? fillSim(wording.readouts.kind3, fmt(z1.r), poly.k, poly.k, poly.turns > 1 ? ' ' + fillSim(wording.readouts.kind4, poly.turns) : '') : poly?.k === 2 ? wording.readouts.kind5 : wording.readouts.kind6
    : q.r < 1 ? wording.readouts.kind7 : wording.readouts.kind8;
  return (
    <Sim embed={{ ...(basic ? { controls: ['dial', 'r', 'arg', 'n'], lines: [1, 4, 8] } : {}), ...embed }} name="GeometricSpiral" title={wording.opening.title} ask={basic ? wording.opening.ask : wording.opening.ask2}
      stage={<>
        <Plot x={[-R, R]} label={wording.diagram.plot} xName="Re" yName="Im">
          {near(q.r, 1) && <Ring at={O} r={z1.r} dash="5 5" />}
          {tri && live && pts.slice(0, -1).map((a, i) => <Poly key={i} pts={[O, a, pts[i + 1]]} close stroke={C.c} width={1} fill={C.c} fillOpacity={i % 2 ? 0.08 : 0.2} opacity={0.9} />)}
          <Poly pts={pts} stroke={C.a} width={2.25} />
          {!tri && live && <><Seg a={O} b={pts[0]} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={O} b={pts[1]} stroke={C.muted} width={1.5} dash="4 4" /></>}
          {live && q.deg > 0 && <Arc at={O} rpx={30} a={z1.deg} b={z1.deg + (q.deg > 180 ? q.deg - 360 : q.deg)} stroke={C.b} width={2.5} />}
          {live && <Arrow a={pts[0]} b={pts[1]} stroke={C.b} width={2.5} />}
          {axesMark && terms.map((t, i) => (t.r > 0 && (isReal(t) || isImag(t)) ? <Dot key={i} at={pts[i]} r={8.5} fill={isReal(t) ? C.b : C.d} hollow /> : null))}
          {pts.map((a, i) => (i ? <Dot key={i} at={a} r={4.5} fill={C.a} /> : null))}
          {pts.map((a, i) => (i && i < 6 && terms[i].r > R * 0.12 && !(poly && i >= poly.k) ? <Label key={i} at={a} text={`a_${i + 1}`} dx={a.x < 0 ? -10 : 10} anchor={a.x < 0 ? 'end' : 'start'} dy={a.y < 0 ? 18 : -8} size={15} /> : null))}
          <Handle at={pts[0]} name="a1" k="z1" label="a_1" color={C.a} valueText={cisText(z1)} onStart={() => setHeld(R)} onEnd={() => setHeld(null)}
            onMove={(z) => setZ1(snapPolar(z, { rStep: 0.1, degStep: 5, rMin: 0.1, rMax: 3 }))} onArrow={(dx, dy) => setZ1({ r: clamp(fmtNum(z1.r + dy * 0.1), 0.1, 3), deg: mod(z1.deg + dx * 5, 360) })} />
        </Plot>
      </>}>
      <Readout lines={[
        `$q ${'='} ${cis(q)}$, $\\;a_1 = ${cis(z1)}$`,
        `$a_n = a_1q^{n-1}$`,
        `$|a_n| = ${fmt(z1.r)}\\cdot ${fmt(q.r)}^{\\,n-1}$, $\\;\\arg a_n = ${fmt(z1.deg)}^\\circ+(n-1)\\cdot ${fmt(q.deg)}^\\circ$`,
        kind,
        tri && live && q.r !== 1 && fillSim(wording.readouts.line, fmt(q.r), eq(q.r ** 2, 3)),
        tri && live && q.r === 1 && wording.readouts.line2,
        axesMark && live && fillSim(wording.readouts.line3, reals.length ? `$n=${listTex(reals)}$` : wording.readouts.line4, imags.length ? `$n=${listTex(imags)}$` : wording.readouts.line5),
        basic && live && fillSim(wording.readouts.line6, q.deg, fmt(q.r)),
      ]} />
      <Dial q={q} onChange={setQ} />
      <Controls>
        <Slider k="r" label="$|q|$" value={q.r} min={0} max={2} step={0.05} onChange={(r) => setQ({ ...q, r })} show={fmt(q.r)} />
        <Slider k="arg" label="$\arg q$" value={q.deg} min={0} max={359} onChange={(deg) => setQ({ ...q, deg })} show={`${q.deg}^\\circ`} />
        <Slider k="n" label={wording.controls.slider} value={n} min={3} max={36} onChange={setN} />
        <Row k="presets">{PRESETS.map(([t, v]) => <Btn key={t} onClick={() => setQ(v)}>{t}</Btn>)}</Row>
        <Check k="triangles" label={wording.controls.check} on={tri} set={setTri} />
        <Check k="axes" label={wording.controls.check2} on={axesMark} set={setAxesMark} />
      </Controls>
      <Tasks key={show} items={basic ? [
        { ask: wording.tasks.item1.ask, ok: near(q.r, 1), why: wording.tasks.item1.why },
        { ask: wording.tasks.item2.ask, ok: q.deg === 90 && near(q.r, 0.5), why: wording.tasks.item2.why },
        { ask: wording.tasks.item3.ask, ok: q.deg > 180 && q.r > 1, why: wording.tasks.item3.why },
      ] : [
        { ask: wording.tasks.item4.ask, ok: poly?.k === 5, why: wording.tasks.item4.why },
        { ask: wording.tasks.item5.ask, ok: near(q.r, 2) && near(mod(3 * q.deg, 360), 180), why: wording.tasks.item5.why },
        { ask: wording.tasks.item6.ask, ok: live && q.r < 1 && isImag(T(3)) && isReal(T(5)), why: wording.tasks.item6.why },
      ]} />
    </Sim>
  );
}
const fmtNum = (v: number) => Math.round(v * 100) / 100;
