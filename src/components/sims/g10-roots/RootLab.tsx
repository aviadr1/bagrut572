import { useState } from 'react';
import { C, Dot, Fn, Handle, Plot, Seg } from '../../../lib/plot/Plot';
import { Pick, Readout, Sim, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, p } from '../../../lib/plot/math';

type Side = 'up' | 'down';
/** What stands under the root is a parabola; drag its vertex and watch the domain, the end points and the pieces of the graph of the root. */
export default function RootLab({ initial = 'down', initialP = 1, initialC = 4, ...embed }: { initial?: Side; initialP?: number; initialC?: number } & Embed) {
  const [side, setSide] = useState<Side>(initial); const [q, setQ] = useState(initialP); const [c, setC] = useState(initialC);
  const a = side === 'up' ? 1 : -1; const f = (x: number) => a * (x - q) ** 2 + c; const g = (x: number) => Math.sqrt(f(x)); const cut = -c * a; // (x − q)² = cut on the axis
  const w = cut >= 0 ? Math.sqrt(cut) : NaN; const l = fmt(q - w), r = fmt(q + w);
  const two = side === 'up' && c < 0, arc = side === 'down' && c > 0, dot = side === 'down' && c === 0, none = side === 'down' && c < 0;
  const domain = two ? `$x\\le${l}$ או $x\\ge${r}$` : arc ? `$${l}\\le x\\le${r}$` : dot ? `רק $x=${q}$` : none ? 'אין אף מספר' : 'כל $x$';
  const points = two ? `מינימום קצה ב־$(${l},0)$ וב־$(${r},0)$` : arc ? `מקסימום ב־$(${q},${fmt(Math.sqrt(c))})$, ומינימום קצה ב־$(${l},0)$ וב־$(${r},0)$` : none ? 'אין גרף' : dot ? 'הגרף הוא נקודה אחת' : `מינימום ב־$(${q},${fmt(Math.sqrt(c))})$`;
  const move = (x: number, y: number) => { setQ(clamp(Math.round(x), -4, 4)); setC(clamp(Math.round(y), -9, 9)); };
  return (
    <Sim embed={embed} name="RootLab" title="מה שמתחת לשורש" ask="הקו המקווקו הוא פרבולה, והקו המלא הוא השורש שלה. גררו את הקודקוד."
      stage={
        <Plot x={[-8, 8]} y={[-10, 10]} label={`פרבולה שקודקודה ב־(${q},${c}) והגרף של השורש שלה`}>
          <Fn f={f} stroke={C.b} width={2} dash="6 5" />
          {two ? <><Fn f={g} to={q - w} stroke={C.a} width={3.5} /><Fn f={g} from={q + w} stroke={C.a} width={3.5} /></> : arc ? <Fn f={g} from={q - w} to={q + w} stroke={C.a} width={3.5} /> : side === 'up' && <Fn f={g} stroke={C.a} width={3.5} />}
          {arc && <Seg a={p(q - w, 0)} b={p(q + w, 0)} stroke={C.d} width={4} />}
          {two && <><Seg a={p(-8, 0)} b={p(q - w, 0)} stroke={C.d} width={4} /><Seg a={p(q + w, 0)} b={p(8, 0)} stroke={C.d} width={4} /></>}
          {(two || arc || dot) && <><Dot at={p(q - w, 0)} r={5} fill={C.a} /><Dot at={p(q + w, 0)} r={5} fill={C.a} /></>}
          <Handle at={p(q, c)} name="הקודקוד" k="v" color={C.b} valueText={`(${q}, ${c})`} onMove={(t) => move(t.x, t.y)} onArrow={(dx, dy) => move(q + dx, c + dy)} />
        </Plot>
      }>
      <Pick k="side" label="הפרבולה נפתחת:" value={side} onChange={setSide} options={[['up', 'למעלה'], ['down', 'למטה']]} />
      <Readout lines={[`תחום: ${domain}`, points]} />
      <Tasks items={[
        { ask: 'הגיעו לתחום $-3\\le x\\le3$.', ok: side === 'down' && q === 0 && c === 9, why: 'מתחת לשורש יש $9-x^2$. הקודקוד בגובה $9$, והשורש שלו רק בגובה $3$.' },
        { ask: 'הגיעו לגרף בלי קצוות, שהנקודה הנמוכה שלו בגובה $2$.', ok: side === 'up' && c === 4, why: 'הפרבולה כולה מעל הציר, והקודקוד שלה בגובה $4$. המקום שלו על ציר $x$ לא משנה.' },
        { ask: 'הגיעו לגרף בשני חלקים, עם רווח ברוחב $4$ ביניהם.', ok: side === 'up' && c === -4, why: 'הקודקוד בגובה $-4$, ולכן נקודות האפס במרחק $2$ מכל צד שלו.' },
      ]} />
    </Sim>
  );
}
