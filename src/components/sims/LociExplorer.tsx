import { useEffect, useMemo, useState } from 'react';
import { C, Contour, Dot, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Controls, Quiz, Readout, Row, Sim, Slider } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { add, clamp, contour, cTex, dist, fmt, lerp, p, scale, snap, sub, toP, type P } from '../../lib/plot/math';
import { describe, implicit, LOCI, sides, type LocusId, type Shape } from '../../lib/plot/loci';
import wording from '../../data/sim-copy/LociExplorer.json' with { type: 'json' };
import { fillSim } from '../../data/sim-copy/fill';

const labels: Record<Shape, string> = {
  'ישר': wording.answers.line,
  'מעגל': wording.answers.circle,
  'אליפסה': wording.answers.ellipse,
  'היפרבולה': wording.answers.hyperbola,
  'פרבולה': wording.answers.parabola,
  'נקודה': wording.answers.point,
  'קטע': wording.answers.segment,
  'קרן': wording.answers.ray,
  'קבוצה ריקה': wording.answers.empty,
};

const R = 5.4; const BOX = { x0: -R, x1: R, y0: -R, y1: R };
/** Exact pieces for the cases where a contour does not work. */
function pieces(id: LocusId, a: P, b: P, k: number): [P, P][] {
  const shape = describe(id, a, b, k).shape;
  if (id === 'ray') return [[a, add(a, toP({ r: 30, deg: k }))]];
  if (shape === 'קטע') return [[a, b]];
  if (id === 'hyperbola' && shape === 'קרן') { const u = scale(sub(b, a), 30 / dist(a, b)); return [[b, add(b, u)], [a, sub(a, u)]]; }
  if (shape === 'נקודה' || shape === 'קבוצה ריקה') return [];
  return contour(implicit(id, a, b, k), BOX);
}
/** Nearest point of the locus to z. */
export function nearest(z: P, segs: [P, P][]): { at: P; d: number } | null {
  let best: { at: P; d: number } | null = null;
  for (const [s, e] of segs) { const v = sub(e, s); const L = v.x * v.x + v.y * v.y; const t = L ? clamp(((z.x - s.x) * v.x + (z.y - s.y) * v.y) / L, 0, 1) : 0; const q = lerp(s, e, t); const d = dist(q, z); if (!best || d < best.d) best = { at: q, d }; }
  return best;
}
export default function LociExplorer({ initial = 'bisector' as LocusId, initialA, initialB, initialK, showShape = false, ...embed }: { initial?: LocusId; initialA?: P; initialB?: P; initialK?: number; showShape?: boolean } & Embed) {
  const [id, setId] = useState<LocusId>(initial); const L = LOCI.find((l) => l.id === id)!;
  const [a, setA] = useState(initialA ?? L.a); const [b, setB] = useState(initialB ?? L.b); const [k, setK] = useState(initialK ?? L.k?.init ?? 0);
  const [z, setZ] = useState<P>(p(0.5, 3)); const [on, setOn] = useState(false); const [trail, setTrail] = useState<P[]>([]); const [show, setShow] = useState(showShape);
  const segs = useMemo(() => pieces(id, a, b, k), [id, a, b, k]); const info = describe(id, a, b, k);
  const [l, r] = sides(id, z, a, b, k); const excluded = id === 'imagratio' && (dist(z, a) < 1e-6 || dist(z, b) < 1e-6);
  const clear = () => { setTrail([]); setOn(false); };
  const choose = (v: LocusId) => { const n = LOCI.find((x) => x.id === v)!; setId(v); setA(n.a); setB(n.b); setK(n.k?.init ?? 0); clear(); setShow(false); };
  useEffect(clear, [a, b, k]);
  const move = (v: P) => {
    const q = p(clamp(v.x, -5.2, 5.2), clamp(v.y, -5.2, 5.2)); const nr = nearest(q, segs);
    const pt = nr && nr.d < 0.16 ? nr.at : info.shape === 'נקודה' && dist(q, id === 'zzbar' ? p(0, 0) : a) < 0.16 ? (id === 'zzbar' ? p(0, 0) : a) : null;
    if (pt) { setZ(pt); setOn(true); setTrail((t) => (t.some((s) => dist(s, pt) < 0.13) ? t : [...t.slice(-400), pt])); } else { setZ(q); setOn(false); }
  };
  const pt = (set: (v: P) => void) => (v: P) => set(p(clamp(snap(v.x, 0.5), -4.5, 4.5), clamp(snap(v.y, 0.5), -4.5, 4.5)));
  const lhs: Record<LocusId, [string, string]> = { circle: ['|z-a|', 'r'], bisector: ['|z-a|', '|z-b|'], apollonius: ['|z-a|', `${fmt(k)}|z-b|`], ellipse: ['|z-z_1|+|z-z_2|', '2a'], hyperbola: ['\\big||z-z_1|-|z-z_2|\\big|', '2a'], parabola: ['|z-a|', '|\\text{Re}\\,z-k|'], re: ['\\text{Re}\\,z', 'k'], im: ['\\text{Im}\\,z', 'k\\,\\text{Re}\\,z'], zzbar: ['z\\overline z', 'k'], resq: ['\\text{Re}(z^2)', 'k'], imagratio: ['\\text{Re}\\left((z-a)\\overline{(z-b)}\\right)', '0'], ray: ['\\arg(z-a)', '\\theta'] };
  // With two foci, a and b are the half axes, so the foci are z_1 and z_2.
  const foci = id === 'ellipse' || id === 'hyperbola'; const good = on && !excluded; const dg = id === 'ray' ? '^\\circ' : '';
  const opts = info.shape === 'קרן' || info.shape === 'קטע' || info.shape === 'קבוצה ריקה' || info.shape === 'נקודה' ? [wording.answers.line, wording.answers.circle, labels[info.shape]] : [wording.answers.line, wording.answers.circle, wording.answers.ellipse, wording.answers.hyperbola, wording.answers.parabola];
  return (
    <Sim embed={embed} name="LociExplorer" title={wording.opening.title} ask={wording.opening.ask}
      stage={<>
        <Plot x={[-R, R]} label={wording.diagram.plot} xName="Re" yName="Im">
          {show && <Contour segs={segs} stroke={C.c} width={3.5} />}
          {trail.map((t, i) => <Dot key={i} at={t} r={3.5} fill={C.c} />)}
          {id === 'parabola' && <Seg a={p(k, -R)} b={p(k, R)} stroke={C.b} width={2} dash="6 5" />}
          {id === 'parabola' && <Seg a={z} b={p(k, z.y)} stroke={C.b} width={2.5} />}
          {(L.points > 0 && id !== 'ray') && <Seg a={z} b={a} stroke={C.a} width={2.5} />}{L.points > 1 && <Seg a={z} b={b} stroke={C.b} width={2.5} />}
          {id === 'ray' && <Seg a={z} b={a} stroke={C.a} width={2} dash="5 4" />}
          {id === 'zzbar' && <Seg a={z} b={p(0, 0)} stroke={C.a} width={2.5} />}
          {(id === 're' || id === 'im' || id === 'resq') && <><Seg a={p(z.x, 0)} b={z} stroke={C.b} width={2} dash="4 4" /><Seg a={p(0, z.y)} b={z} stroke={C.a} width={2} dash="4 4" /></>}
          {show && info.shape === 'נקודה' && <Dot at={id === 'zzbar' ? p(0, 0) : a} r={6} fill={C.c} />}
          {L.points > 0 && <Handle at={a} name={foci ? 'z1' : 'a'} k="a" label={foci ? 'z_1' : 'a'} color={C.a} square r={7} onMove={pt(setA)} />}
          {L.points > 1 && <Handle at={b} name={foci ? 'z2' : 'b'} k="b" label={foci ? 'z_2' : 'b'} color={C.b} square r={7} onMove={pt(setB)} />}
          {show && id === 'imagratio' && <><Dot at={a} r={5} fill={C.c} hollow /><Dot at={b} r={5} fill={C.c} hollow /></>}{show && id === 'ray' && <Dot at={a} r={5} fill={C.c} hollow />}
          <Handle at={z} name="z" label="z" color={good ? C.c : C.fg} r={good ? 10 : 8} step={0.1} onMove={move} />
          {good && <Label at={z} text="=" dx={-5} dy={6} fill={C.bg} size={18} />}
        </Plot>
        <Row k="locus">{LOCI.map((o) => <Btn key={o.id} on={o.id === id} onClick={() => choose(o.id)}>{o.chip}</Btn>)}</Row>
      </>}>
      <Readout lines={[
        `$z\\approx${cTex(z)}$`,
        `$${lhs[id][0]}\\approx ${fmt(l)}${dg}$`,
        `$${lhs[id][1]}${lhs[id][1] === '0' ? '' : `\\approx ${fmt(r)}${dg}`}$`,
        excluded ? wording.readouts.line : good ? wording.readouts.line2 : fillSim(wording.readouts.line3, l > r ? wording.readouts.line4 : wording.readouts.line5),
        show && `**${labels[info.shape]}**: ${info.note}`, show && `$${info.tex}$`,
      ]} />
      <Controls>
        {L.k && <Slider k="k" label={`$${L.k.name}$`} value={k} min={L.k.min} max={L.k.max} step={L.k.step} onChange={setK} show={fmt(k) + dg} />}
        <Row k="show"><Btn primary onClick={() => setShow(!show)}>{show ? wording.controls.button : wording.controls.button2}</Btn><Btn onClick={clear}>{wording.controls.button3}</Btn></Row>
      </Controls>
      <Quiz key={`${id}${info.shape}`} ask={fillSim(wording.quiz.ask, L.chip)} options={opts} answer={labels[info.shape]} why={info.note} onAnswer={() => setShow(true)} />
    </Sim>
  );
}
