import { useState } from 'react';
import { SCENES, asWidget, n2, type SceneId } from '../../../data/topics/g10-extremum/scenes';
import type { Embed } from '../../../lib/plot/embed';
import { p } from '../../../lib/plot/math';
import { C, Dot, Fn, Plot } from '../../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import { WidgetView } from '../../interactive/Picture';
import './lab.css';
import wording from '../../../data/sim-copy/ExtremumLab.json' with { type: 'json' };
import { fillSim } from '../../../data/sim-copy/fill';

/** A shape that depends on one number, and beside it the graph of the measured quantity. The graph is built from the places the student visits; the rule appears only on request. */
export default function ExtremumLab({ initial = 'fence', initialX, showGraph = true, ...embed }: { initial?: string; initialX?: number; showGraph?: boolean } & Embed) {
  const s = SCENES[initial as SceneId] ?? SCENES.fence;
  const first = initialX ?? s.init;
  const [x, setX] = useState(first), [seen, setSeen] = useState<number[]>([first]), [rule, setRule] = useState(false);
  const go = (v: number) => { setX(v); setSeen((l) => (l.includes(v) ? l : [...l, v])); };
  const w = { ...asWidget(s, false), read: undefined, params: asWidget(s).params.map((q) => ({ ...q, slider: false })) };
  const all = Array.from({ length: 81 }, (_, i) => s.f(s.min + ((s.max - s.min) * i) / 80)), hi = Math.max(...all), lo = Math.min(0, ...all), pad = (hi - lo) * 0.14, span = s.max - s.min;
  const best = seen.reduce((a, b) => (s.f(b) > s.f(a) ? b : a)), least = seen.reduce((a, b) => (s.f(b) < s.f(a) ? b : a));
  const unit = wording.readouts.unit;
  return (
    <Sim embed={embed} name="ExtremumLab" title={s.title} ask={s.ask}
      stage={<>
        <WidgetView w={w} s={{ [s.v]: x }} set={(t) => go(t[s.v]!)} locked={false} />
        {showGraph && <Plot x={[s.min - span * 0.08, s.max + span * 0.08]} y={[lo - pad, hi + pad]} aspect={0.5} xName={s.v} yName={s.Q.length > 1 ? '' : s.Q} label={fillSim(wording.diagram.plot, s.q, s.v, unit)}>
          {rule && <Fn f={s.f} from={s.min} to={s.max} stroke={C.a} />}
          {seen.map((v) => <Dot key={v} at={p(v, s.f(v))} r={v === x ? 6 : 4} fill={v === x ? C.c : C.a} />)}
        </Plot>}
      </>}>
      <Readout lines={[
        `${s.read(x)}. **${s.q}: $${n2(s.f(x))}$**`,
        fillSim(wording.readouts.line, n2(s.f(best)), n2(s.f(least))),
        rule && s.rule && `$${s.Q}(${s.v})=${s.rule}$`,
      ]} />
      <Controls>
        <Slider k="x" label={s.what} value={x} min={s.min} max={s.max} step={s.step} show={n2(x)} onChange={(v) => go(Number(v.toFixed(8)))} />
        <Row k="rule"><Btn on={rule} onClick={() => setRule(!rule)}>{rule ? wording.controls.button : wording.controls.button2}</Btn></Row>
      </Controls>
      <Tasks items={[]} />
    </Sim>
  );
}
