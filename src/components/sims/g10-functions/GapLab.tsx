import { useState } from 'react';
import { C, Dot, Fill, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, snap } from '../../../lib/plot/math';

/** f(x) = x^2 - 2x - 1 and g(x) = x + 3. They meet at -1 and 4. */
const f = (x: number) => x * x - 2 * x - 1; const g = (x: number) => x + 3;
/** Two graphs and the vertical segment between them. */
export default function GapLab({ initialX = 0, ...embed }: { initialX?: number } & Embed) {
  const [x, setX] = useState(initialX); const go = (v: number) => setX(clamp(snap(v, 0.5), -2, 5)); const a = f(x); const b = g(x); const L = Math.abs(a - b); const meet = near(a, b);
  return (
    <Sim embed={embed} name="GapLab" title="הקטע האנכי בין שני גרפים" ask="גררו את הקטע האנכי. מתי הוא מתכווץ לנקודה, ומה קורה לסדר בין הגרפים אחרי זה?"
      stage={
        <Plot x={[-3, 6]} y={[-4, 9]} aspect={1.05} label={`קטע אנכי ב־x=${fmt(x)} באורך ${fmt(L)}`}>
          <Fill f={g} g={f} a={-1} b={4} fill={C.b} opacity={0.12} /><Fn f={f} stroke={C.a} width={3} /><Fn f={g} stroke={C.b} width={3} />
          <Seg a={p(x, a)} b={p(x, b)} stroke={C.d} width={5} /><Dot at={p(x, a)} r={5} fill={C.a} />
          <Handle at={p(x, b)} name="הקטע האנכי" k="x" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.5)} />
          <Label at={p(5, 8)} text="g" dx={10} dy={12} fill={C.b} /><Label at={p(-2, 7)} text="f" dx={10} dy={0} fill={C.a} />
        </Plot>
      }>
      <Readout lines={['$f(x)=x^2-2x-1$, $\\;g(x)=x+3$', `ב־$x=${fmt(x)}$: $f=${fmt(a)}$, $\\;g=${fmt(b)}$`, meet ? 'הגרפים נפגשים כאן' : a > b ? 'הפרבולה $f$ למעלה' : 'הישר $g$ למעלה', `אורך הקטע: $${fmt(L)}$`]} />
      <Controls><Slider k="x" label="המקום $x$" value={x} min={-2} max={5} step={0.5} onChange={go} show={fmt(x)} /></Controls>
      <Tasks items={[
        { ask: 'מצאו מקום שבו אורך הקטע הוא $0$.', ok: meet, why: '$f(x)=g(x)$ ב־$x=-1$ וב־$x=4$. אלה נקודות המפגש, ורק בהן יכול להתחלף מי למעלה.' },
        { ask: 'מצאו את הקטע הארוך ביותר **בין** שתי נקודות המפגש.', ok: x === 1.5, why: '$g(x)-f(x)=-x^2+3x+4$. זו פרבולה בפני עצמה, והקודקוד שלה ב־$x=1.5$: באמצע בין $-1$ ל־$4$. האורך $6.25$.' },
        { ask: 'מצאו מקום שבו הפרבולה למעלה והקטע באורך $6$.', ok: a > b && near(L, 6), why: 'ב־$x=-2$ או ב־$x=5$. שם $f(x)-g(x)=x^2-3x-4=6$.' },
      ]} />
    </Sim>
  );
}
