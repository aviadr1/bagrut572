import { useState } from 'react';
import { C, Fn, Handle, Label, Plot } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p, sgn, snap } from '../../../lib/plot/math';

export type Order = 'fold-first' | 'move-first';
const f = (x: number) => x * x - 2 * x - 3; // zeros -1 and 3, minimum (1,-4)
/** |f(x)|+k folds and then moves; |f(x)+k| moves and then folds. */
export const folded = (o: Order, k: number) => (x: number): number => (o === 'fold-first' ? Math.abs(f(x)) + k : Math.abs(f(x) + k));
export default function FoldOrder({ initial = 'fold-first', initialK = 0, ...embed }: { initial?: Order; initialK?: number } & Embed) {
  const [o, setO] = useState<Order>(initial); const [k, setK] = useState(initialK); const go = (v: number) => setK(clamp(snap(v, 0.5), -4, 4)); const g = folded(o, k); const other = folded(o === 'fold-first' ? 'move-first' : 'fold-first', k);
  const low = o === 'fold-first' ? k : Math.max(0, k - 4);
  return (
    <Sim embed={embed} name="FoldOrder" title="לקפל ואז להזיז, או להזיז ואז לקפל" ask="$f(x)=x^2-2x-3$. בחרו סדר, ושנו את $k$. הקו הדק המקווקו הוא הסדר השני."
      stage={
        <Plot x={[-3.5, 5.5]} y={[-5, 8.5]} aspect={0.95} label={`${o === 'fold-first' ? 'קיפול ואז הזזה' : 'הזזה ואז קיפול'} ב־${fmt(k)}`}>
          <Fn f={f} stroke={C.muted} width={2} opacity={0.75} /><Fn f={other} stroke={C.b} width={1.75} dash="3 6" /><Fn f={g} stroke={C.a} width={3.25} />
          <Handle at={p(1, g(1))} name="הנקודה מעל 1" k="k" color={C.a} onMove={(q) => go(o === 'fold-first' ? q.y - 4 : 4 - q.y)} onArrow={(dx, dy) => go(k + (o === 'fold-first' ? 1 : -1) * dy * 0.5)} /><Label at={p(-3.5, 8.5)} text="f" dx={12} dy={24} fill={C.muted} />
        </Plot>
      }>
      <Pick k="order" label="הסדר:" value={o} onChange={setO} options={[['fold-first', 'קודם מקפלים'], ['move-first', 'קודם מזיזים']]} />
      <Readout lines={[o === 'fold-first' ? `$g(x)=|f(x)|${sgn(k)}$` : k === 0 ? '$g(x)=|f(x)|$' : `$g(x)=|f(x)${sgn(k)}|$`, `הערך הקטן ביותר: $${fmt(low)}$`, k === 0 ? 'בלי הזזה שני הסדרים זהים' : `$g(1)=${fmt(g(1))}$, ובסדר השני $${fmt(other(1))}$`]} />
      <Controls><Slider k="k" label="ההזזה $k$" value={k} min={-4} max={4} step={0.5} show={fmt(k)} onChange={go} /></Controls>
    </Sim>
  );
}
