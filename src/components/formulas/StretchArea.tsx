import { useState } from 'react';
import { C, Fill, Fn, Label, Plot, Poly, Seg } from '../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider } from '../../lib/plot/ui';
import { usePlay } from '../../lib/plot/hooks';
import { fmt, p } from '../../lib/plot/math';

/** The area under 1/x over [1,a] and over [k,ka]: every strip becomes k times wider and k times lower. */
export default function StretchArea({ initialA = 2 }: { initialA?: number }) {
  const [k, setK] = useState(1); const { play, stop, playing } = usePlay(setK); const a = initialA, n = 6, f = (x: number) => 1 / x;
  const strip = (i: number, s: number) => { const x0 = s * (1 + ((a - 1) * i) / n), x1 = s * (1 + ((a - 1) * (i + 1)) / n); return [p(x0, 0), p(x1, 0), p(x1, 1 / x1), p(x0, 1 / x0)]; };
  return (
    <Sim name="StretchArea" title="אותו שטח במקום אחר" ask={`השטח מ $1$ עד $${a}$ נחתך לפסים. מתחו אותו לרוחב פי $k$. מה חייב לקרות לגובה כדי שהפסים יישארו מתחת לגרף?`}
      stage={<Plot x={[-0.35, 8.6]} y={[-0.16, 1.2]} aspect={0.62} label="השטח מתחת לגרף של אחד חלקי x" yName="y">
        <Fill f={f} a={1} b={a} fill={C.c} opacity={0.25} />
        <Fill f={f} a={k} b={k * a} fill={C.b} opacity={0.35} />
        {Array.from({ length: n }, (_, i) => <Poly key={i} pts={strip(i, k)} close stroke={C.b} width={1.2} />)}
        <Fn f={f} from={0.8} />
        <Seg a={p(k, 0)} b={p(k, 1 / k)} stroke={C.b} /><Seg a={p(k * a, 0)} b={p(k * a, 1 / (k * a))} stroke={C.b} />
        <Label at={p(k * (1 + a) / 2, 1 / k)} text={`${fmt(k)} · ${fmt(k * a)}`} anchor="middle" dx={0} dy={-6} fill={C.b} />
      </Plot>}>
      <Readout lines={[
        `רוחב: פי $${fmt(k)}$. גובה: חלקי $${fmt(k)}$.`,
        `השטח מ $${fmt(k)}$ עד $${fmt(k * a)}$ הוא $${fmt(Math.log(a), 3)}$, בכל מקום.`,
      ]} />
      <Controls>
        <Slider label="המתיחה $k$" value={k} min={1} max={4} step={0.05} show={fmt(k)} onChange={(v) => { stop(); setK(v); }} />
        <Row><Btn primary onClick={() => (playing ? stop() : play(1, 4, 3500))}>{playing ? 'עצרו' : 'מתחו'}</Btn></Row>
      </Controls>
    </Sim>
  );
}
