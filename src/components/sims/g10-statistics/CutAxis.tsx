import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import { eq, fmt, p } from '../../../lib/plot/math';
import type { Embed } from '../../../lib/plot/embed';

/** Two bars whose axis can start anywhere: the data stay, the impression changes. */
export default function CutAxis({ initial = [52, 56], names = ['ינואר', 'פברואר'], initialStart = 50, ...embed }: { initial?: [number, number]; names?: [string, string]; initialStart?: number } & Embed) {
  const [start, setStart] = useState(initialStart); const [nums, setNums] = useState(false);
  const [a, b] = initial, top = 60, h = top - start, seen = (b - start) / (a - start), real = b / a, last = Math.floor((a - 1) / 5) * 5;
  const Y = (v: number) => (v - start) / h, step = h > 30 ? 10 : h > 12 ? 5 : 2;
  const ticks = Array.from({ length: Math.floor(top / step) + 1 }, (_, i) => i * step).filter((v) => v > start);
  return (
    <Sim name="CutAxis" title="איפה הציר מתחיל" embed={embed} ask="מכירות של חנות בשני חודשים. הזיזו את תחילת הציר ובדקו מה משתנה."
      stage={<Plot x={[-0.7, 2.9]} y={[-0.14, 1.12]} aspect={0.66} axes={false} grid={false} label={`שתי עמודות: ${a} ו־${b}. הציר מתחיל ב־${start}`}>
        {ticks.map((v) => <g key={v}><Seg a={p(-0.15, Y(v))} b={p(2.8, Y(v))} stroke={C.grid} width={1} /><Label at={p(-0.2, Y(v))} text={String(v)} anchor="end" dx={0} dy={5} size={15} fill={C.muted} /></g>)}
        <Label at={p(-0.2, 0)} text={String(start)} anchor="end" dx={0} dy={5} size={15} fill={start ? C.b : C.muted} />
        {[a, b].map((v, i) => <g key={i}>
          <Poly close pts={[p(i * 1.3 + 0.2, 0), p(i * 1.3 + 1.1, 0), p(i * 1.3 + 1.1, Y(v)), p(i * 1.3 + 0.2, Y(v))]} stroke={i ? C.b : C.a} fill={i ? C.b : C.a} fillOpacity={0.35} />
          <Label at={p(i * 1.3 + 0.65, 0)} text={names[i]} anchor="middle" dx={0} dy={19} size={15} fill={C.muted} />
          {nums && <Label at={p(i * 1.3 + 0.65, Y(v))} text={String(v)} anchor="middle" dx={0} dy={-7} size={16} fill={i ? C.b : C.a} />}
        </g>)}
        <Seg a={p(-0.15, 0)} b={p(2.8, 0)} stroke={start ? C.b : C.axis} width={2} />
      </Plot>}>
      <Controls>
        <Slider k="start" label="הציר מתחיל ב־" value={start} min={0} max={last} step={5} onChange={setStart} />
        <Check k="nums" label="לכתוב את הערכים מעל העמודות" on={nums} set={setNums} />
      </Controls>
      <Readout lines={[
        `הנתונים: $\\frac{${b}}{${a}}${eq(real)}$, כלומר $${fmt((real - 1) * 100, 1)}\\%$ יותר`,
        `בציור: העמודה הימנית גבוהה פי $${fmt(seen)}$ מהשמאלית`,
      ]} />
      <Tasks items={[
        { ask: 'מצאו התחלה של הציר שבה הציור אומר בדיוק מה שהמספרים אומרים.', ok: start === 0, why: 'רק כשהציר מתחיל ב־$0$ גובה העמודה הוא המספר עצמו, ולכן יחס הגבהים שווה ליחס המספרים.' },
        { ask: 'גרמו לעמודה הימנית להיראות גבוהה פי $2$ לפחות.', ok: seen >= 2, why: `חתכנו את החלק המשותף לשתי העמודות. נשאר לראות רק את מה שמעל $${start}$: $${a - start}$ מול $${b - start}$.` },
      ]} />
    </Sim>
  );
}
