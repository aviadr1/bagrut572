import { useMemo, useState } from 'react';
import { C, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, fmt, p, sgn, snap } from '../../lib/plot/math';
import { ID, sameGraph, transform, type Trans } from '../../lib/plot/functions';
import wording from '../../data/sim-copy/TransformLab.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

type Base = 'exp' | 'ln' | 'xe';
/** anchor: the point of the parent graph that carries the drag handle. */
const BASES: Record<Base, { f: (x: number) => number; tex: string; anchor: [number, number]; of: (inner: string, simple: boolean) => string }> = {
  exp: { f: Math.exp, tex: 'e^x', anchor: [0, 1], of: (s) => `e^{${s}}` },
  ln: { f: (x) => (x > 0 ? Math.log(x) : NaN), tex: '\\ln x', anchor: [1, 0], of: (s, simple) => (simple ? `\\ln ${s}` : `\\ln(${s})`) },
  xe: { f: (x) => x * Math.exp(-x), tex: 'xe^{-x}', anchor: [1, Math.exp(-1)], of: (s, simple) => (simple ? 'xe^{-x}' : `(${s})e^{-(${s})}`) },
};
const T = (o: Partial<Trans>): Trans => ({ ...ID, ...o });
const GOALS: Record<Base, { t: Trans; why: string }[]> = {
  exp: [{ t: T({ k: -2 }), why: wording.goals.exp1.why }, { t: T({ flip: true }), why: wording.goals.exp2.why }, { t: T({ a: -1, k: 3 }), why: wording.goals.exp3.why }, { t: T({ k: -2, abs: 'out' }), why: wording.goals.exp4.why }],
  ln: [{ t: T({ h: 2 }), why: wording.goals.ln1.why }, { t: T({ flip: true }), why: wording.goals.ln2.why }, { t: T({ abs: 'out' }), why: wording.goals.ln3.why }, { t: T({ abs: 'in' }), why: wording.goals.ln4.why }],
  xe: [{ t: T({ a: -1 }), why: wording.goals.xe1.why }, { t: T({ h: -2 }), why: wording.goals.xe2.why }, { t: T({ a: 2, abs: 'in' }), why: wording.goals.xe3.why }],
};
export function formula(b: Base, t: Trans): string {
  const v = t.abs === 'in' ? '|x|' : 'x'; const simple = t.h === 0 && !t.flip; const inner = t.flip ? `-${v}${sgn(t.h)}` : `${v}${sgn(-t.h)}`; let s = b === 'xe' && t.abs === 'in' && simple ? '|x|e^{-|x|}' : BASES[b].of(inner, simple);
  s = t.a === 0 ? '0' : `${t.a === 1 ? '' : t.a === -1 ? '-' : fmt(t.a)}${s}`; s = t.a === 0 ? fmt(t.k) : `${s}${sgn(t.k)}`; return t.abs === 'out' ? `\\left|${s}\\right|` : s;
}
export default function TransformLab({ initial = 'exp' as Base, initialT, initialGoal = 1, showGoal = true, ...embed }: { initial?: Base; initialT?: Partial<Trans>; initialGoal?: number; showGoal?: boolean } & Embed) {
  const [b, setB] = useState<Base>(initial); const [t, setT] = useState<Trans>({ ...ID, ...initialT }); const [gi, setGi] = useState(clamp(initialGoal - 1, 0, GOALS[initial].length - 1)); const [goalOn, setGoalOn] = useState(showGoal); const B = BASES[b]; const goal = GOALS[b][gi]; const g = transform(B.f, t); const bare = transform(B.f, t, true);
  const ok = useMemo(() => sameGraph(transform(B.f, t), transform(B.f, goal.t)), [B, t, goal]); const s = t.flip ? -1 : 1; const at = p(t.h + s * B.anchor[0], t.a * B.anchor[1] + t.k); const up = (o: Partial<Trans>) => setT({ ...t, ...o });
  const move = (x: number, y: number) => up({ h: clamp(snap(x - s * B.anchor[0], 0.5), -3, 3), k: clamp(snap(y - t.a * B.anchor[1], 0.5), -3, 3) });
  const list = [t.flip && wording.readouts.list, t.a < 0 && wording.readouts.list2, Math.abs(t.a) !== 1 && t.a !== 0 && fillSim(wording.readouts.list3, Math.abs(t.a) > 1 ? wording.readouts.list4 : wording.readouts.list5, fmt(Math.abs(t.a))), t.h !== 0 && fillSim(wording.readouts.list6, fmt(Math.abs(t.h)), t.h > 0 ? wording.readouts.list7 : wording.readouts.list8), t.k !== 0 && fillSim(wording.readouts.list9, fmt(Math.abs(t.k)), t.k > 0 ? wording.readouts.list10 : wording.readouts.list11), t.abs === 'out' && wording.readouts.list12, t.abs === 'in' && wording.readouts.list13].filter(Boolean).join(', ');
  const asy = t.a === 0 ? null : t.abs === 'out' ? Math.abs(t.k) : t.k; const oneSide = b !== 'ln' && !(t.abs === 'in' && (b === 'exp') !== t.flip);
  return (
    <Sim embed={embed} name="TransformLab" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-5, 5]} label={wording.diagram.plot}>
          <Fn f={B.f} stroke={C.muted} width={1.75} opacity={0.7} />
          {goalOn && <Fn f={transform(B.f, goal.t)} stroke={C.b} width={5} dash="2 9" />}
          {b !== 'ln' && oneSide && asy !== null && <Seg a={p(-5, asy)} b={p(5, asy)} stroke={C.d} width={1.5} dash="8 5" />}
          {b === 'ln' && t.a !== 0 && (t.abs === 'in' ? [t.h, -t.h].filter((v) => (t.flip ? v !== 0 : true) && (t.flip ? t.h > 0 : t.h >= 0)) : [t.h]).map((v, i) => <Seg key={i} a={p(v, -5)} b={p(v, 5)} stroke={C.d} width={1.5} dash="8 5" />)}
          {t.abs !== 'none' && <Fn f={bare} stroke={C.a} width={1.5} dash="4 4" opacity={0.6} />}
          <Fn f={g} stroke={C.a} width={3} />
          <Label at={p(-5, 5)} text={goalOn ? (ok ? wording.readouts.text : '') : ''} dx={14} dy={24} fill={C.c} />
          <Handle at={at} name={wording.diagram.handle} k="graph" color={C.a} onMove={(q) => move(q.x, q.y)} onArrow={(dx, dy) => up({ h: clamp(t.h + dx * 0.5, -3, 3), k: clamp(t.k + dy * 0.5, -3, 3) })} />
        </Plot>
      }>
      <Pick k="f" label={wording.controls.pick} value={b} onChange={(v) => { setB(v); setT(ID); setGi(0); }} options={(Object.keys(BASES) as Base[]).map((k) => [k, `$${BASES[k].tex}$`] as const)} />
      <Readout lines={[`$g(x)=${formula(b, t)}$`, list || wording.readouts.line, b !== 'ln' && oneSide && asy !== null && fillSim(wording.readouts.line2, fmt(asy)), b === 'ln' && t.abs !== 'in' && fillSim(wording.readouts.line3, t.flip ? '<' : '>', fmt(t.h), fmt(t.h))]} />
      <Controls>
        <Slider k="h" label={wording.controls.slider} value={t.h} min={-3} max={3} step={0.5} onChange={(h) => up({ h })} show={fmt(t.h)} /><Slider k="k" label={wording.controls.slider2} value={t.k} min={-3} max={3} step={0.5} onChange={(k) => up({ k })} show={fmt(t.k)} /><Slider k="a" label={wording.controls.slider3} value={t.a} min={-3} max={3} step={0.5} onChange={(a) => up({ a })} show={fmt(t.a)} />
        <Check k="flip" label={wording.controls.check} on={t.flip} set={(flip) => up({ flip })} />
        <Pick k="abs" label={wording.controls.pick2} value={t.abs} onChange={(abs) => up({ abs })} options={[['none', wording.controls.pick3], ['out', '$|g(x)|$'], ['in', '$g(|x|)$']]} />
        <Row k="goal"><Btn onClick={() => setT(ID)}>{wording.controls.button}</Btn><Btn onClick={() => { setGi((gi + 1) % GOALS[b].length); setT(ID); }}>{wording.controls.button2}</Btn></Row><Check k="goalOn" label={wording.controls.check2} on={goalOn} set={setGoalOn} />
      </Controls>
      <Tasks key={`${b}${gi}`} items={[{ ask: fillSim(wording.tasks.item1.ask, gi + 1, GOALS[b].length), ok, why: goal.why }]} />
    </Sim>
  );
}
