import { useState } from 'react';
import { C, Contour, Dot, Handle, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, Controls, Pick, Quiz, Readout, Row, Sim, Slider } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { usePlay } from '../../lib/plot/hooks';
import { add, clamp, dist, eq, fmt, foldPoint, lerp, near, p, perp, scale, sgn, snap, sq, sub, toP, type P } from '../../lib/plot/math';
import wording from '../../data/sim-copy/LocusBuilder.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

type Id = 'mid' | 'fold' | 'direct' | 'press';
const R = 7;
/** Position of the driver M and of the traced point P for a driver parameter t. */
export function build(id: Id, t: number, A: P, k: number): { M: P; Q: P | null } {
  if (id === 'mid') { const M = toP({ r: 4, deg: t }); return { M, Q: lerp(A, M, 0.5) }; }
  if (id === 'press') { const M = toP({ r: 5, deg: t }); return { M, Q: p(M.x, M.y * k) }; }
  if (id === 'fold') { const F1 = p(-k, 0); const M = add(F1, toP({ r: 4, deg: t })); return { M, Q: near(k, 2) || near(dist(M, p(k, 0)), 0) ? null : foldPoint(F1, p(k, 0), M) }; }
  const m = t / 180 * 6.5 - 6.5; return { M: p(-k / 2, m), Q: p((m * m) / (2 * k), m) };
}
const INIT: Record<Id, number> = { mid: 0, fold: 1.5, direct: 2, press: 0.5 };
export default function LocusBuilder({ initial = 'mid' as Id, initialA = p(5, 1), initialK, showSolution = false, ...embed }: { initial?: Id; initialA?: P; initialK?: number; showSolution?: boolean } & Embed) {
  const [id, setId] = useState<Id>(initial); const [t, setT] = useState(initial === 'direct' ? 300 : 40); const [A, setA] = useState(initialA); const [k, setK] = useState(initialK ?? INIT[initial]); const [trail, setTrail] = useState<number[]>([]); const [show, setShow] = useState(showSolution);
  const go = (v: number) => { const n = ((v % 360) + 360) % 360; setT(n); setTrail((s) => { const q = Math.round(n / 4) * 4; return s.includes(q) ? s : [...s, q]; }); };
  const { play, stop, playing } = usePlay(go); const { M, Q } = build(id, t, A, k); const F1 = p(-k, 0); const F2 = p(k, 0); const F = p(k / 2, 0);
  const all = Array.from({ length: 361 }, (_, i) => build(id, i, A, k).Q); const segs = all.slice(1).flatMap((q, i): [P, P][] => { const o = all[i]; return q && o && dist(q, o) < 1.5 ? [[o, q]] : []; });
  const reset = () => { stop(); setTrail([]); }; const pick = (v: Id) => { reset(); setId(v); setK(INIT[v]); setShow(false); setT(v === 'direct' ? 300 : 40); };
  const setP = (v: number) => { reset(); setK(v); setShow(false); };
  const hyp = k > 2; const shape = id === 'mid' ? wording.answers.circle : id === 'direct' ? wording.answers.parabola : id === 'press' ? (k === 1 ? wording.answers.circle : wording.answers.ellipse) : k === 0 ? wording.answers.circle : hyp ? wording.answers.hyperbola : wording.answers.ellipse;
  const why = { mid: wording.quiz.why_mid, direct: wording.quiz.why_direct, press: wording.quiz.why_press, fold: hyp ? wording.quiz.why_fold : wording.quiz.why_fold2 }[id];
  const line = id === 'fold' && Q ? { a: lerp(F2, M, 0.5), d: perp(sub(M, F2)) } : id === 'direct' ? { a: lerp(F, M, 0.5), d: perp(sub(M, F)) } : null;
  const drag = (q: P) => { stop(); if (id === 'direct') go(clamp(((q.y + 6.5) / 6.5) * 180, 0, 359)); else { const o = id === 'fold' ? F1 : p(0, 0); go(Math.round((Math.atan2(q.y - o.y, q.x - o.x) * 180) / Math.PI)); } };
  const derive: Record<Id, string[]> = {
    mid: [wording.readouts.mid, fillSim(wording.readouts.mid2, sgn(A.x), sgn(-A.x), sgn(-A.y)), fillSim(wording.readouts.mid3, sgn(-A.x), sgn(-A.y)), `$${sq('x', A.x / 2)}+${sq('y', A.y / 2)}=4$`],
    press: [wording.readouts.press, fillSim(wording.readouts.press2, fmt(k), fmt(k)), `$\\dfrac{x^2}{25}+\\dfrac{y^2}{${fmt(25 * k * k, 4)}}=1$`],
    direct: [fillSim(wording.readouts.direct, fmt(k / 2), fmt(-k / 2)), `$\\sqrt{(x-${fmt(k / 2)})^2+y^2}=x+${fmt(k / 2)}$`, fillSim(wording.readouts.direct2, fmt(2 * k))],
    fold: k === 0 ? [wording.readouts.fold, '$x^2+y^2=4$'] : [hyp ? wording.readouts.fold2 : wording.readouts.fold3, `$c=${fmt(k)}$, $\\;b^2=${hyp ? 'c^2-a^2' : 'a^2-c^2'}=${fmt(Math.abs(4 - k * k), 4)}$`, `$\\dfrac{x^2}{4}${hyp ? '-' : '+'}\\dfrac{y^2}{${fmt(Math.abs(4 - k * k), 4)}}=1$`],
  };
  const def = { mid: wording.readouts.mid4, press: fillSim(wording.readouts.press3, fmt(k)), direct: wording.readouts.direct3, fold: wording.readouts.fold4 }[id];
  return (
    <Sim embed={embed} name="LocusBuilder" title={wording.opening.title} ask={wording.opening.ask}
      stage={
        <Plot x={[-R, R]} label={wording.diagram.plot}>
          {id === 'mid' && <Ring at={p(0, 0)} r={4} stroke={C.b} width={2} />}{id === 'press' && <Ring at={p(0, 0)} r={5} stroke={C.b} width={2} />}{id === 'fold' && <Ring at={F1} r={4} stroke={C.b} width={2} />}
          {id === 'direct' && <Seg a={p(-k / 2, -R)} b={p(-k / 2, R)} stroke={C.b} width={2} />}
          {show && <Contour segs={segs} stroke={C.c} width={3.5} />}
          {trail.map((v) => { const q = build(id, v, A, k).Q; return q && <Dot key={v} at={q} r={3.5} fill={C.c} />; })}
          {line && <Seg a={add(line.a, scale(line.d, 20))} b={add(line.a, scale(line.d, -20))} stroke={C.muted} width={1.5} dash="6 5" />}
          {id === 'mid' && <Seg a={A} b={M} stroke={C.fg} width={2} />}{id === 'press' && <Seg a={p(M.x, 0)} b={M} stroke={C.fg} width={2} />}
          {id === 'fold' && <>{Q && <Poly pts={[F1, M, Q]} stroke={C.a} width={2} />}<Seg a={F1} b={M} stroke={C.a} width={2} /><Seg a={F2} b={M} stroke={C.muted} width={1.25} />{Q && <Seg a={F2} b={Q} stroke={C.d} width={2.5} />}<Dot at={F1} fill={C.a} r={5} /><Label at={F1} text="F_1" fill={C.a} dy={20} dx={-12} /></>}
          {id === 'direct' && Q && <><Seg a={F} b={M} stroke={C.muted} width={1.25} /><Seg a={M} b={Q} stroke={C.a} width={2.5} /><Seg a={F} b={Q} stroke={C.d} width={2.5} /><Dot at={F} fill={C.d} r={5} /><Label at={F} text="F" fill={C.d} dy={20} dx={4} /></>}
          {Q && <><Dot at={Q} r={8} fill={C.c} /><Label at={Q} text="P" fill={C.c} dx={12} dy={-10} size={18} /></>}
          {id === 'mid' && <Handle at={A} name="A" label="A" square r={7} color={C.a} onMove={(q) => { reset(); setA(p(clamp(snap(q.x, 1), -6, 6), clamp(snap(q.y, 1), -6, 6))); }} step={1} />}
          {id === 'fold' && <Handle at={F2} name="F2" label="F_2" square r={7} color={C.d} ldy={24} onMove={(q) => setP(clamp(snap(q.x, 0.5), 0, 3.5))} />}
          <Handle at={M} name="M" label="M" color={C.b} onMove={drag} onArrow={(dx, dy) => { stop(); if (id === 'direct') go(clamp(t + (dx + dy) * 4, 0, 359)); else go(t + (dx + dy) * 4); }} />
        </Plot>
      }>
      <Pick k="kind" label={wording.controls.pick} value={id} onChange={pick} options={[['mid', wording.controls.pick2], ['direct', wording.controls.pick3], ['fold', wording.controls.pick4], ['press', wording.controls.pick5]]} />
      <Readout lines={[
        def, id === 'fold' && Q && `$PF_1 ${eq(dist(Q, F1))}$, $\\;PF_2 ${eq(dist(Q, F2))}$`, id === 'direct' && Q && `$PF ${eq(dist(Q, F))}$, $\\;PM ${eq(dist(Q, M))}$`, id === 'fold' && !Q && (near(k, 2) ? wording.readouts.line : wording.readouts.line2),
        ...(show ? derive[id] : []),
      ]} />
      <Controls>
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(id === 'direct' ? 0 : t, id === 'direct' ? 359 : t + 360, 6000))}>{playing ? wording.controls.button : wording.controls.button2}</Btn><Btn onClick={() => setShow(!show)}>{show ? wording.controls.button3 : wording.controls.button4}</Btn></Row>
        {id === 'fold' && <Slider k="c" label={wording.controls.slider} value={k} min={0} max={3.5} step={0.5} onChange={setP} show={fmt(k)} />}
        {id === 'direct' && <Slider k="p" label="$p$" value={k} min={0.5} max={4} step={0.5} onChange={setP} show={fmt(k)} />}{id === 'press' && <Slider k="ratio" label={wording.controls.slider2} value={k} min={0.2} max={1.4} step={0.2} onChange={setP} show={fmt(k)} />}
      </Controls>
      {id === 'fold' && near(k, 2) ? <Readout plain lines={[wording.readouts.line3]} /> : <Quiz key={`${id}${shape}`} ask={id === 'fold' ? wording.quiz.ask : wording.quiz.ask2} options={[wording.answers.line, wording.answers.circle, wording.answers.ellipse, wording.answers.hyperbola, wording.answers.parabola]} answer={shape} why={why} onAnswer={() => setShow(true)} />}
    </Sim>
  );
}
