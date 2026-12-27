import { Arrow, C, Label, Poly, Seg, usePlot } from '../../../lib/plot/Plot';
import { p } from '../../../lib/plot/math';

export interface Bar { v: number; /** text above the bar */ top?: string; fill?: string; /** height already there before this step, drawn pale */ base?: number; faint?: boolean }
/** Terms of a sequence as bars at 0, 1, 2… `gaps[i]` is written under the step from bar i to bar i+1. Needs about 40 px under the axis. */
export function Bars({ bars, gaps = [], gapFill = C.fg, half = 0.32 }: { bars: Bar[]; gaps?: (string | null)[]; gapFill?: string; half?: number }) {
  const { Y, inv, x0, x1 } = usePlot(); const under = inv(0, Y(0) + 11).y;
  const box = (i: number, lo: number, hi: number) => [p(i - half, lo), p(i + half, lo), p(i + half, hi), p(i - half, hi)];
  return (
    <>
      {bars.map((b, i) => { const fill = b.fill ?? C.a; return (
        <g key={i} opacity={b.faint ? 0.45 : 1}>
          {b.base !== undefined && <Poly close pts={box(i, 0, b.base)} fill={C.muted} fillOpacity={0.3} stroke={C.muted} width={1} />}
          <Poly close pts={box(i, b.base ?? 0, b.v)} fill={fill} fillOpacity={0.75} stroke={fill} width={1} />
        </g>); })}
      <Seg a={p(x0, 0)} b={p(x1, 0)} stroke={C.axis} width={1.5} />
      {bars.map((b, i) => b.top && <Label key={i} at={p(i, b.v)} text={b.top} anchor="middle" dx={0} dy={-8} fill={b.fill ?? C.a} />)}
      {gaps.map((g, i) => g && <g key={i}><Arrow a={p(i + 0.12, under)} b={p(i + 0.88, under)} stroke={gapFill} width={1.75} head={7} /><Label at={p(i + 0.5, under)} text={g} anchor="middle" dx={0} dy={19} fill={gapFill} size={15} /></g>)}
    </>
  );
}
