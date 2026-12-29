import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider } from '../../lib/plot/ui';
import { fmt, p } from '../../lib/plot/math';

const box = (x: number, y: number, w: number, h: number) => [p(x, y), p(x + w, y), p(x + w, y + h), p(x, y + h)];
/** A rectangle f by g whose sides grow with speeds 2 and 1: two strips and a corner that dies out. */
export default function GrowRect() {
  const [h, setH] = useState(0.8); const f = 3, g = 2, df = 2 * h, dg = h;
  return (
    <Sim name="GrowRect" title="מלבן שגדל" ask="הצלע $f=3$ גדלה בקצב $2$, והצלע $g=2$ בקצב $1$. הקטינו את הזמן $h$. איזה חלק מהתוספת נעלם מהר יותר?"
      stage={<Plot x={[-0.4, 5.2]} y={[-0.4, 3.4]} aspect={0.68} axes={false} grid={false} label="מלבן ושתי הרצועות שנוספו לו">
        <Poly pts={box(0, 0, f, g)} close stroke={C.a} fill={C.a} fillOpacity={0.15} />
        <Poly pts={box(f, 0, df, g)} close stroke={C.b} fill={C.b} fillOpacity={0.35} />
        <Poly pts={box(0, g, f, dg)} close stroke={C.c} fill={C.c} fillOpacity={0.35} />
        <Poly pts={box(f, g, df, dg)} close stroke={C.d} fill={C.d} fillOpacity={0.7} />
        <Label at={p(1.5, 1)} text="f·g" anchor="middle" dx={0} dy={5} /><Label at={p(1.5, 0)} text="f" anchor="middle" dx={0} dy={20} /><Label at={p(0, 1)} text="g" anchor="middle" dx={-14} dy={5} />
      </Plot>}>
      <Readout lines={[
        `רצועה מימין: $f'h\\cdot g=${fmt(df * g, 3)}$. רצועה מלמעלה: $f\\cdot g'h=${fmt(f * dg, 3)}$.`,
        `הפינה: $f'h\\cdot g'h=${fmt(df * dg, 4)}$`,
        `קצב הגידול: $\\dfrac{${fmt(df * g + f * dg + df * dg, 4)}}{${fmt(h)}}=${fmt(7 + 2 * h)}$. כש $h$ קטן הוא מתקרב ל $7=2\\cdot2+3\\cdot1$.`,
      ]} />
      <Controls><Slider label="הזמן שעבר $h$" value={h} min={0.02} max={1} step={0.02} show={fmt(h)} onChange={setH} /></Controls>
    </Sim>
  );
}
