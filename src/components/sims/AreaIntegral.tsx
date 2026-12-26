import { useState } from 'react';
import { C, Fill, Fn, Handle, Plot, Poly } from '../../lib/plot/Plot';
import { Check, Controls, Pick, Readout, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, eq, fmt, near, p, riemann, snap } from '../../lib/plot/math';
import { INTEGRANDS, trueArea } from '../../lib/plot/functions';

/** e and ln 2 .. ln 9 by name, other numbers rounded. */
const name = (v: number) => { const k = Math.round(Math.exp(v)); return near(v, Math.E) ? 'e' : k > 1 && k < 10 && near(v, Math.log(k)) ? `\\ln${k}` : fmt(v); };
export default function AreaIntegral({ initial = 'inv', initialA, initialB, initialN = 6, showRects = true, ...embed }: { initial?: string; initialA?: number; initialB?: number; initialN?: number; showRects?: boolean } & Embed) {
  const [id, setId] = useState(initial); const g = INTEGRANDS.find((q) => q.id === id) ?? INTEGRANDS[0]; const [a, setA] = useState(initialA ?? g.a); const [b, setB] = useState(initialB ?? g.b); const [n, setN] = useState(initialN); const [rect, setRect] = useState(showRects);
  const mag = (v: number) => g.magnets.find((m) => Math.abs(m - v) < 0.035) ?? snap(v, 0.05); const lim = g.x[1] - 0.1;
  const moveA = (v: number) => setA(clamp(mag(v), g.min, b)); const moveB = (v: number) => setB(clamp(mag(v), a, lim)); const I = g.F(b) - g.F(a); const area = trueArea(g, a, b); const sum = riemann(g.f, a, b, n); const cuts = [a, ...g.zeros.filter((z) => z > a && z < b), b]; const mixed = Math.abs(area - Math.abs(I)) > 1e-9; const h = (b - a) / n;
  return (
    <Sim embed={embed} name="AreaIntegral" title="אינטגרל מסוים כשטח" ask="מלבנים צרים מתקרבים לשטח. איך פונקציה קדומה נותנת אותו מיד, ומתי התוצאה **אינה** השטח?"
      stage={
        <Plot x={g.x} y={g.y} aspect={0.8} label="שטח מתחת לגרף">
          {cuts.slice(1).map((c, i) => <Fill key={i} f={g.f} a={cuts[i]} b={c} fill={g.f((cuts[i] + c) / 2) >= 0 ? C.a : C.d} opacity={rect ? 0.14 : 0.3} />)}
          {rect && b > a && Array.from({ length: n }, (_, i) => { const l = a + i * h; const y = g.f(l + h / 2); return <Poly key={i} close pts={[p(l, 0), p(l, y), p(l + h, y), p(l + h, 0)]} stroke={y >= 0 ? C.a : C.d} width={n > 40 ? 0.6 : 1.25} fill={y >= 0 ? C.a : C.d} fillOpacity={0.24} />; })}
          <Fn f={g.f} from={id === 'inv' ? 0.02 : undefined} stroke={C.fg} />
          <Handle at={p(a, 0)} name="a" label="a" color={C.b} ldy={26} ldx={-22} onMove={(q) => moveA(q.x)} onArrow={(dx, dy) => setA(clamp(snap(a + (dx + dy) * 0.05, 0.05), g.min, b))} />
          <Handle at={p(b, 0)} name="b" label="b" color={C.c} ldy={26} ldx={12} onMove={(q) => moveB(q.x)} onArrow={(dx, dy) => moveB(snap(b + (dx + dy) * 0.05, 0.05))} />
        </Plot>
      }>
      <Pick k="f" label="הפונקציה:" value={id} onChange={(v) => { const q = INTEGRANDS.find((z) => z.id === v)!; setId(v); setA(q.a); setB(q.b); }} options={INTEGRANDS.map((q) => [q.id, `$${q.tex}$`] as const)} />
      <Readout lines={[
        `$\\displaystyle\\int_{${name(a)}}^{${name(b)}} ${g.sum ? `(${g.tex})` : g.tex}\\,dx=\\Big[${g.Ftex}\\Big]_{${name(a)}}^{${name(b)}} ${eq(I, 4)}$`,
        rect && `סכום $${n}$ מלבנים: $${fmt(sum, 4)}$, הפרש $${fmt(Math.abs(sum - I), 4)}$`,
        a === b ? 'הגבולות שווים, ולכן האינטגרל $0$.' : mixed ? `**הגרף חוצה את הציר.** השטח הגאומטרי הוא $${fmt(area, 4)}$: מפצלים ב־$x=${g.zeros.map(name).join(',')}$ ומחברים ערכים מוחלטים.` : I < 0 ? `כל השטח מתחת לציר: האינטגרל שלילי, והשטח הוא $${fmt(area, 4)}$.` : 'הגרף מעל הציר בכל הקטע, ולכן האינטגרל הוא השטח.',
      ]} />
      <Controls><Slider k="n" label="מספר המלבנים" value={n} min={1} max={80} onChange={setN} /><Check k="rects" label="הראו מלבנים" on={rect} set={setRect} /></Controls>
      <Tasks key={id} items={{
        inv: [{ ask: 'קבעו $a=1$ וגררו את $b$ עד שהשטח מתחת ל־$\\frac1x$ יהיה בדיוק $1$.', ok: near(a, 1) && near(b, Math.E), why: '$\\int_1^b\\frac1x\\,dx=\\ln b=1$, ולכן $b=e$. זו דרך נוספת לפגוש את $e$.' }, { ask: 'השטח מ־$1$ עד $2$ הוא $\\ln2$. מצאו קטע אחר, שמתחיל ב־$a=2$, עם אותו שטח.', ok: near(a, 2) && near(b, 4), why: '$\\ln4-\\ln2=\\ln\\frac42=\\ln2$. השטח תלוי רק ביחס $\\frac ba$.' }],
        exp: [{ ask: 'קבעו $b=0$ וגררו את $a$ שמאלה ככל האפשר. לאיזה מספר מתקרב השטח?', ok: near(b, 0) && a <= -2.9, why: '$1-e^a$ מתקרב ל־$1$, כי $e^a\\to0$. שטח שנמשך בלי סוף יכול להיות סופי.' }],
        exp2: [{ ask: 'קבעו $a=0$ ומצאו $b>0$ שעבורו האינטגרל קרוב ל־$0$ (עד $0.03$), אף על פי שהשטח אינו $0$.', ok: near(a, 0) && b > 0.9 && Math.abs(I) < 0.03, why: 'החלק השלילי והחלק החיובי מתקזזים. בשאלת שטח חייבים לפצל בנקודת החיתוך $x=\\ln2$.' }],
        odd: [{ ask: 'מצאו קטע שאינו מתחיל ב־$0$, שבו האינטגרל **בדיוק** $0$ והשטח גדול מ־$0.5$.', ok: a !== 0 && a !== b && Math.abs(I) < 1e-9 && area > 0.5, why: '$xe^{-x^2}$ אי־זוגית, ולכן בכל קטע סימטרי $[-c,c]$ החלקים מתקזזים. השטח הוא $1-e^{-c^2}$.' }],
      }[id] ?? []} />
    </Sim>
  );
}
