import { useMemo, useState } from 'react';
import { C, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, fmt, p, sgn, snap } from '../../lib/plot/math';
import { ID, sameGraph, transform, type Trans } from '../../lib/plot/functions';

type Base = 'exp' | 'ln' | 'xe';
/** anchor: the point of the parent graph that carries the drag handle. */
const BASES: Record<Base, { f: (x: number) => number; tex: string; anchor: [number, number]; of: (inner: string, simple: boolean) => string }> = {
  exp: { f: Math.exp, tex: 'e^x', anchor: [0, 1], of: (s) => `e^{${s}}` },
  ln: { f: (x) => (x > 0 ? Math.log(x) : NaN), tex: '\\ln x', anchor: [1, 0], of: (s, simple) => (simple ? `\\ln ${s}` : `\\ln(${s})`) },
  xe: { f: (x) => x * Math.exp(-x), tex: 'xe^{-x}', anchor: [1, Math.exp(-1)], of: (s, simple) => (simple ? 'xe^{-x}' : `(${s})e^{-(${s})}`) },
};
const T = (o: Partial<Trans>): Trans => ({ ...ID, ...o });
const GOALS: Record<Base, { t: Trans; why: string }[]> = {
  exp: [{ t: T({ k: -2 }), why: 'הזזה של $2$ מטה. גם האסימפטוטה ירדה ל־$y=-2$, והגרף חותך עכשיו את ציר $x$ ב־$\\ln2$.' }, { t: T({ flip: true }), why: '$e^{-x}$ הוא שיקוף בציר $y$, ולא הפיכת סימן של הפונקציה.' }, { t: T({ a: -1, k: 3 }), why: 'קודם שיקוף בציר $x$ ואז $3$ מעלה: $y=3-e^x$. הסדר חשוב.' }, { t: T({ k: -2, abs: 'out' }), why: '$|e^x-2|$: החלק שמתחת לציר מתקפל מעלה, ובנקודת הקיפול $x=\\ln2$ אין נגזרת.' }],
  ln: [{ t: T({ h: 2 }), why: '$\\ln(x-2)$: הזזה **ימינה** ב־$2$. התחום הוא $x>2$, והאסימפטוטה האנכית זזה איתו.' }, { t: T({ flip: true }), why: '$\\ln(-x)$: שיקוף בציר $y$, והתחום $x<0$.' }, { t: T({ abs: 'out' }), why: '$|\\ln x|$: החלק של $0<x<1$ מתקפל מעלה. יש שפיץ ב־$(1,0)$.' }, { t: T({ abs: 'in' }), why: '$\\ln|x|$: פונקציה זוגית, שני ענפים סימטריים, תחום $x\\ne0$.' }],
  xe: [{ t: T({ a: -1 }), why: 'שיקוף בציר $x$: המקסימום הפך למינימום באותו $x$.' }, { t: T({ h: -2 }), why: 'הזזה שמאלה ב־$2$: בתוך הסוגריים מופיע $x+2$. המקסימום עבר מ־$x=1$ ל־$x=-1$.' }, { t: T({ a: 2, abs: 'in' }), why: '$2|x|e^{-|x|}$: רק הצד הימני נשאר, והוא משתקף שמאלה. מתקבלת פונקציה זוגית עם שני מקסימומים.' }],
};
export function formula(b: Base, t: Trans): string {
  const v = t.abs === 'in' ? '|x|' : 'x'; const simple = t.h === 0 && !t.flip; const inner = t.flip ? `-${v}${sgn(t.h)}` : `${v}${sgn(-t.h)}`; let s = b === 'xe' && t.abs === 'in' && simple ? '|x|e^{-|x|}' : BASES[b].of(inner, simple);
  s = t.a === 0 ? '0' : `${t.a === 1 ? '' : t.a === -1 ? '-' : fmt(t.a)}${s}`; s = t.a === 0 ? fmt(t.k) : `${s}${sgn(t.k)}`; return t.abs === 'out' ? `\\left|${s}\\right|` : s;
}
export default function TransformLab({ initial = 'exp' as Base, initialT, initialGoal = 1, showGoal = true, ...embed }: { initial?: Base; initialT?: Partial<Trans>; initialGoal?: number; showGoal?: boolean } & Embed) {
  const [b, setB] = useState<Base>(initial); const [t, setT] = useState<Trans>({ ...ID, ...initialT }); const [gi, setGi] = useState(clamp(initialGoal - 1, 0, GOALS[initial].length - 1)); const [goalOn, setGoalOn] = useState(showGoal); const B = BASES[b]; const goal = GOALS[b][gi]; const g = transform(B.f, t); const bare = transform(B.f, t, true);
  const ok = useMemo(() => sameGraph(transform(B.f, t), transform(B.f, goal.t)), [B, t, goal]); const s = t.flip ? -1 : 1; const at = p(t.h + s * B.anchor[0], t.a * B.anchor[1] + t.k); const up = (o: Partial<Trans>) => setT({ ...t, ...o });
  const move = (x: number, y: number) => up({ h: clamp(snap(x - s * B.anchor[0], 0.5), -3, 3), k: clamp(snap(y - t.a * B.anchor[1], 0.5), -3, 3) });
  const list = [t.flip && 'שיקוף בציר $y$', t.a < 0 && 'שיקוף בציר $x$', Math.abs(t.a) !== 1 && t.a !== 0 && `${Math.abs(t.a) > 1 ? 'מתיחה' : 'כיווץ'} אנכי פי $${fmt(Math.abs(t.a))}$`, t.h !== 0 && `הזזה $${fmt(Math.abs(t.h))}$ ${t.h > 0 ? 'ימינה' : 'שמאלה'}`, t.k !== 0 && `הזזה $${fmt(Math.abs(t.k))}$ ${t.k > 0 ? 'מעלה' : 'מטה'}`, t.abs === 'out' && 'ערך מוחלט על הפונקציה', t.abs === 'in' && 'החלפת $x$ ב־$|x|$'].filter(Boolean).join(', ');
  const asy = t.a === 0 ? null : t.abs === 'out' ? Math.abs(t.k) : t.k; const oneSide = b !== 'ln' && !(t.abs === 'in' && (b === 'exp') !== t.flip);
  return (
    <Sim embed={embed} name="TransformLab" title="הזזות, שיקופים וערך מוחלט" ask="הגרף המקווקו הוא היעד. אילו פעולות יביאו אליו את הגרף שלכם?"
      stage={
        <Plot x={[-5, 5]} label="גרף הפונקציה אחרי טרנספורמציה">
          <Fn f={B.f} stroke={C.muted} width={1.75} opacity={0.7} />
          {goalOn && <Fn f={transform(B.f, goal.t)} stroke={C.b} width={5} dash="2 9" />}
          {b !== 'ln' && oneSide && asy !== null && <Seg a={p(-5, asy)} b={p(5, asy)} stroke={C.d} width={1.5} dash="8 5" />}
          {b === 'ln' && t.a !== 0 && (t.abs === 'in' ? [t.h, -t.h].filter((v) => (t.flip ? v !== 0 : true) && (t.flip ? t.h > 0 : t.h >= 0)) : [t.h]).map((v, i) => <Seg key={i} a={p(v, -5)} b={p(v, 5)} stroke={C.d} width={1.5} dash="8 5" />)}
          {t.abs !== 'none' && <Fn f={bare} stroke={C.a} width={1.5} dash="4 4" opacity={0.6} />}
          <Fn f={g} stroke={C.a} width={3} />
          <Label at={p(-5, 5)} text={goalOn ? (ok ? 'התאמה!' : '') : ''} dx={14} dy={24} fill={C.c} />
          <Handle at={at} name="גרירת הגרף" k="graph" color={C.a} onMove={(q) => move(q.x, q.y)} onArrow={(dx, dy) => up({ h: clamp(t.h + dx * 0.5, -3, 3), k: clamp(t.k + dy * 0.5, -3, 3) })} />
        </Plot>
      }>
      <Pick k="f" label="הפונקציה:" value={b} onChange={(v) => { setB(v); setT(ID); setGi(0); }} options={(Object.keys(BASES) as Base[]).map((k) => [k, `$${BASES[k].tex}$`] as const)} />
      <Readout lines={[`$g(x)=${formula(b, t)}$`, list || 'עוד לא שיניתם דבר.', b !== 'ln' && oneSide && asy !== null && `אסימפטוטה אופקית: $y=${fmt(asy)}$`, b === 'ln' && t.abs !== 'in' && `תחום: $x${t.flip ? '<' : '>'}${fmt(t.h)}$, אסימפטוטה אנכית $x=${fmt(t.h)}$`]} />
      <Controls>
        <Slider k="h" label="הזזה אופקית" value={t.h} min={-3} max={3} step={0.5} onChange={(h) => up({ h })} show={fmt(t.h)} /><Slider k="k" label="הזזה אנכית" value={t.k} min={-3} max={3} step={0.5} onChange={(k) => up({ k })} show={fmt(t.k)} /><Slider k="a" label="כפל בקבוע" value={t.a} min={-3} max={3} step={0.5} onChange={(a) => up({ a })} show={fmt(t.a)} />
        <Check k="flip" label="שיקוף בציר $y$: $\;f(-x)$" on={t.flip} set={(flip) => up({ flip })} />
        <Pick k="abs" label="ערך מוחלט:" value={t.abs} onChange={(abs) => up({ abs })} options={[['none', 'בלי'], ['out', '$|g(x)|$'], ['in', '$g(|x|)$']]} />
        <Row k="goal"><Btn onClick={() => setT(ID)}>איפוס</Btn><Btn onClick={() => { setGi((gi + 1) % GOALS[b].length); setT(ID); }}>יעד אחר</Btn></Row><Check k="goalOn" label="הראו את היעד" on={goalOn} set={setGoalOn} />
      </Controls>
      <Tasks key={`${b}${gi}`} items={[{ ask: `יעד ${gi + 1} מתוך ${GOALS[b].length}: הביאו את הגרף אל הקו המקווקו. נסו להחליט על הפעולות **לפני** שמזיזים.`, ok, why: goal.why }]} />
    </Sim>
  );
}
