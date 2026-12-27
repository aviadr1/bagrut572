import { useState } from 'react';
import { C, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { fmt, p } from '../../../lib/plot/math';

const N = 1000;
export interface FlowNames { /** first source */ A: string; /** second source */ notA: string; B: string; notB: string; /** what flows */ unit: string }
const PARTS: FlowNames = { A: 'מכונה 1', notA: 'מכונה 2', B: 'תקול', notB: 'תקין', unit: 'מוצרים' };
/** A thousand items go down a two-stage tree. The width of a branch is the number of items in it. */
export default function TreeFlow({ initialA = 60, initialP = 5, initialQ = 10, names = PARTS, initialBack = false, ...embed }: { initialA?: number; initialP?: number; initialQ?: number; names?: FlowNames; /** colour only the ends that give B */ initialBack?: boolean } & Embed) {
  const [a, setA] = useState(initialA); const [pp, setP] = useState(initialP); const [qq, setQ] = useState(initialQ); const [back, setBack] = useState(initialBack);
  const nA = 10 * a, nO = N - nA, ab = (nA * pp) / 100, ob = (nO * qq) / 100, ends = [ab, nA - ab, ob, nO - ob], total = ab + ob;
  const xs = [8.9, 6.35, 3.65, 1.1], col = [C.b, C.muted, C.b, C.muted];
  const w = (n: number) => (n > 0 ? Math.max(1.5, (n / N) * 26) : 0);
  const say = (n: number) => fmt(n, 1);
  return (
    <Sim embed={embed} name="TreeFlow" title="אלף יורדים בעץ" ask="עובי הענף הוא כמה הולכים בו. מאיפה מגיעים אלה שמסומנים בצבע?"
      stage={<Plot x={[-0.3, 10.3]} y={[-0.9, 8.2]} aspect={0.84} axes={false} grid={false} label={`עץ: מתוך ${N}, ${nA} דרך ${names.A} ו־${nO} דרך ${names.notA}. בסוף ${say(total)} עם התוצאה ${names.B}`}>
        <Seg a={p(5, 7.1)} b={p(7.6, 4.75)} stroke={C.a} width={w(nA)} opacity={back ? 0.25 : 0.75} /><Seg a={p(5, 7.1)} b={p(2.4, 4.75)} stroke={C.c} width={w(nO)} opacity={back ? 0.25 : 0.75} />
        {xs.map((x, i) => (ends[i]! > 0 ? <Seg key={i} a={p(i < 2 ? 7.6 : 2.4, 3.35)} b={p(x, 1.25)} stroke={col[i]} width={w(ends[i]!)} opacity={back && i % 2 ? 0.2 : 0.8} /> : null))}
        <Label at={p(5, 7.6)} text={String(N)} anchor="middle" dx={0} dy={2} size={18} />
        <Label at={p(7.6, 4.05)} text={names.A} anchor="middle" dx={0} dy={-4} /><Label at={p(7.6, 4.05)} text={String(nA)} anchor="middle" dx={0} dy={14} size={17} fill={C.a} />
        <Label at={p(2.4, 4.05)} text={names.notA} anchor="middle" dx={0} dy={-4} /><Label at={p(2.4, 4.05)} text={String(nO)} anchor="middle" dx={0} dy={14} size={17} fill={C.c} />
        {xs.map((x, i) => <g key={`t${i}`}><Label at={p(x, 0.65)} text={i % 2 ? names.notB : names.B} anchor="middle" dx={0} dy={2} fill={i % 2 ? C.muted : C.fg} /><Label at={p(x, 0.65)} text={say(ends[i]!)} anchor="middle" dx={0} dy={21} size={17} fill={col[i]} /></g>)}
      </Plot>}>
      <Readout lines={[
        `דרך ${names.A}: $${fmt(a / 100)}\\cdot${fmt(pp / 100)}=${fmt((a * pp) / 1e4, 4)}$, ודרך ${names.notA}: $${fmt(1 - a / 100)}\\cdot${fmt(qq / 100)}=${fmt(((100 - a) * qq) / 1e4, 4)}$`,
        `יחד, ${names.B}: $${say(total)}$ מתוך $${N}$, כלומר $${fmt(total / N, 4)}$`,
        total > 0 ? `מתוך אלה, דרך ${names.A}: $\\dfrac{${say(ab)}}{${say(total)}}\\approx${(ab / total).toFixed(3)}$` : `אף אחד לא מגיע אל ${names.B}.`,
      ]} />
      <Controls>
        <Slider k="a" label={`כמה עוברים דרך ${names.A}`} value={a} min={0} max={100} step={5} onChange={setA} show={`${a}\\%`} />
        <Slider k="p" label={`${names.B}, אחרי ${names.A}`} value={pp} min={0} max={100} step={1} onChange={setP} show={`${pp}\\%`} />
        <Slider k="q" label={`${names.B}, אחרי ${names.notA}`} value={qq} min={0} max={100} step={1} onChange={setQ} show={`${qq}\\%`} />
        <Check k="back" label={`להדגיש רק את מי שהגיעו אל ${names.B}`} on={back} set={setBack} />
      </Controls>
      <Tasks items={[
        { ask: `קבעו ש־$50\\%$ עוברים דרך ${names.A}. האם עכשיו התוצאה היא הממוצע הרגיל של שני האחוזים?`, ok: a === 50, why: 'כן. כשהמשקלים שווים, הממוצע המשוקלל הוא הממוצע הרגיל. בכל חלוקה אחרת הוא נמשך אל המקור הגדול.' },
        { ask: `מצאו מצב שבו שני אחוזים **שונים** נותנים יחד בדיוק $80$ ${names.unit} עם התוצאה ${names.B}.`, ok: Math.abs(total - 80) < 1e-9 && pp !== qq, why: '$80$ מתוך $1000$ הם $8\\%$. אחוז אחד חייב להיות קטן מ־$8\\%$ והשני גדול ממנו.' },
        { ask: `הגיעו למצב שבו רוב מי שהתוצאה שלהם ${names.B} עברו דרך ${names.notA}, אף על פי שרוב כולם עברו דרך ${names.A}.`, ok: a > 50 && ob > ab, why: 'המקור הקטן שולח מעט, אבל אחוז גבוה מהם מגיע לתוצאה. כדי לדעת מאיפה הגיעו משווים את המספרים בקצות העץ, לא את האחוזים.' },
      ]} />
    </Sim>
  );
}
