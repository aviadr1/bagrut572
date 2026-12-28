import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import { Cells } from './grid';
import type { Embed } from '../../../lib/plot/embed';
import { add, clamp, lerp, p, scale, sub, type P } from '../../../lib/plot/math';
import { fracTex, len2, lineTex, par, pt, same, slopeTex, sqrtTex } from './line-math';
import wording from '../../../data/sim-copy/LineLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

export type LineShow = 'points' | 'distance' | 'midpoint' | 'slope' | 'line';
const ASK: Record<LineShow, string> = {
  points: wording.opening.ask_points,
  distance: wording.opening.ask_distance,
  midpoint: wording.opening.ask_midpoint,
  slope: wording.opening.ask_slope,
  line: wording.opening.ask_line,
};
const TITLE: Record<LineShow, string> = { points: wording.opening.title_points, distance: wording.opening.title_distance, midpoint: wording.opening.title_midpoint, slope: wording.opening.title_slope, line: wording.opening.title_line };

/** Two points on the grid. `show` decides what the student sees about them; nothing that is taught later appears. */
export default function LineLab({ show = 'line', initialA = p(-2, -1), initialB = p(2, 1), ...embed }: { show?: LineShow; initialA?: P; initialB?: P } & Embed) {
  const [a, setA] = useState(initialA); const [b, setB] = useState(initialB); const [step, setStep] = useState(true);
  const grid = (q: P) => p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5));
  const dx = b.x - a.x, dy = b.y - a.y; const one = same(a, b); const m = slopeTex(a, b); const corner = p(b.x, a.y); const mid = lerp(a, b, 0.5); const d2 = len2(a, b);
  const line = show === 'slope' || show === 'line'; const sx = a.x + b.x, sy = a.y + b.y; const b0 = m === null ? null : a.y - (dy / dx) * a.x;
  const steps = fillSim(wording.readouts.steps, dx, dy);
  const lines: Record<LineShow, (string | false)[]> = {
    points: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, one ? wording.readouts.points : dy === 0 ? fillSim(wording.readouts.points2, Math.abs(dx)) : dx === 0 ? fillSim(wording.readouts.points3, Math.abs(dy)) : wording.readouts.points4],
    distance: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, fillSim(wording.readouts.distance, Math.abs(dx), Math.abs(dy)), `$AB=\\sqrt{${Math.abs(dx)}^2+${Math.abs(dy)}^2}=${Number.isInteger(Math.sqrt(d2)) ? Math.sqrt(d2) : `\\sqrt{${d2}}${sqrtTex(d2) === `\\sqrt{${d2}}` ? '' : `=${sqrtTex(d2)}`}`}$`],
    midpoint: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, `$x_M=\\dfrac{${a.x}+${par(b.x)}}{2}=${sx / 2}$`, `$y_M=\\dfrac{${a.y}+${par(b.y)}}{2}=${sy / 2}$`],
    slope: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, steps, one ? wording.readouts.slope : m === null ? wording.readouts.slope2 : `$m=\\dfrac{${dy}}{${dx}}=${m}$`],
    line: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, one ? wording.readouts.line : m === null ? wording.readouts.line2 : fillSim(wording.readouts.line3, m), !one && fillSim(wording.readouts.line4, lineTex(a, b)), !one && m !== null && fillSim(wording.readouts.line5, fracTex(a.y * dx - dy * a.x, dx))],
  };
  const tasks: Record<LineShow, Task[]> = {
    points: [
      { ask: wording.tasks.points1.ask, ok: b.x < 0 && b.y > 0, why: wording.tasks.points1.why },
      { ask: wording.tasks.points2.ask, ok: dy === 0 && Math.abs(dx) === 7 && a.x * b.x < 0, why: wording.tasks.points2.why },
      { ask: wording.tasks.points3.ask, ok: b.y === 0 && b.x !== 0, why: wording.tasks.points3.why },
    ],
    distance: [
      { ask: wording.tasks.distance1.ask, ok: d2 === 25 && dx !== 0 && dy !== 0, why: wording.tasks.distance1.why },
      { ask: wording.tasks.distance2.ask, ok: d2 === 10, why: wording.tasks.distance2.why },
      { ask: wording.tasks.distance3.ask, ok: d2 === 20 && a.x * a.y === 0 && b.x * b.y === 0 && dx !== 0 && dy !== 0, why: wording.tasks.distance3.why },
    ],
    midpoint: [
      { ask: wording.tasks.midpoint1.ask, ok: !one && sx === 0 && sy === 0, why: wording.tasks.midpoint1.why },
      { ask: wording.tasks.midpoint2.ask, ok: sx === 3 && sy === 4 && !one, why: wording.tasks.midpoint2.why },
    ],
    slope: [
      { ask: wording.tasks.slope1.ask, ok: dx !== 0 && dy / dx === -2, why: wording.tasks.slope1.why },
      { ask: wording.tasks.slope2.ask, ok: dx < 0 && dy / dx === 1 / 3, why: wording.tasks.slope2.why },
      { ask: wording.tasks.slope3.ask, ok: dx === 0 && dy !== 0, why: wording.tasks.slope3.why },
    ],
    line: [
      { ask: wording.tasks.line1.ask, ok: dx !== 0 && dy / dx === 2 && b0 === 1, why: wording.tasks.line1.why },
      { ask: wording.tasks.line2.ask, ok: dx !== 0 && dy / dx < 0 && Math.abs(b0!) < 1e-9, why: wording.tasks.line2.why },
      { ask: wording.tasks.line3.ask, ok: dx === 0 && dy !== 0 && a.x === 3, why: wording.tasks.line3.why },
    ],
  };
  return (
    <Sim embed={embed} name="LineLab" title={TITLE[show]} ask={ASK[show]}
      stage={<Plot x={[-6.8, 6.8]} y={[-5.8, 5.8]} aspect={0.853} grid={false} label={fillSim(wording.diagram.plot, TITLE[show])}>
        <Cells x={[-6.8, 6.8]} y={[-5.8, 5.8]} />
        {line && !one && <Seg a={sub(a, scale(p(dx, dy), 20))} b={add(b, scale(p(dx, dy), 20))} stroke={C.c} width={2.5} />}
        {show === 'points' && <><Seg a={p(b.x, 0)} b={b} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={p(0, b.y)} b={b} stroke={C.muted} width={1.5} dash="4 4" /></>}
        {show !== 'points' && show !== 'midpoint' && step && dx !== 0 && dy !== 0 && <><Seg a={a} b={corner} stroke={C.d} width={3} /><Seg a={corner} b={b} stroke={C.e} width={3} />
          <Label at={p((a.x + b.x) / 2, a.y)} text={`${line ? dx : Math.abs(dx)}`} anchor="middle" dx={0} dy={dy > 0 ? 20 : -9} fill={C.d} /><Label at={p(b.x, (a.y + b.y) / 2)} text={`${line ? dy : Math.abs(dy)}`} anchor={dx > 0 ? 'start' : 'end'} dx={dx > 0 ? 9 : -9} dy={5} fill={C.e} /></>}
        {!line && <Seg a={a} b={b} stroke={C.c} width={3} />}
        {show === 'midpoint' && <><Dot at={mid} r={7} fill={C.b} /><Label at={mid} text="M" dx={10} dy={-10} fill={C.b} size={18} /></>}
        <Handle at={a} name="A" label="A" color={C.a} step={1} onMove={(q) => setA(grid(q))} /><Handle at={b} name="B" label="B" color={C.b} step={1} onMove={(q) => setB(grid(q))} />
      </Plot>}>
      <Readout lines={lines[show]} />
      <Controls><Check k="step" label={wording.controls.check} on={step} set={setStep} /></Controls>
      <Tasks key={show} items={tasks[show]} />
    </Sim>
  );
}
