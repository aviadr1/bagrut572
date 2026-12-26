import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, eq, fmt, near, p, snap } from '../../lib/plot/math';

const E = Math.E; const magnet = (v: number) => { const s = clamp(snap(v, 0.05), 0.2, 4); return Math.abs(v - E) < 0.035 || s === 2.7 ? E : s; };
export default function ExpLogGraph({ initialB = 2, initialX = 1.5, showLog = false, showTangent = true, show = 'all', ...embed }: { show?: 'exp' | 'all'; /** 2.7 means e */ initialB?: number; initialX?: number; showLog?: boolean; showTangent?: boolean } & Embed) {
  const [b, setB] = useState(() => magnet(initialB)); const [x, setX] = useState(initialX); const [log, setLog] = useState(showLog); const [zero, setZero] = useState(showTangent);
  const isE = b === E; const one = near(b, 1); const L = Math.log(b); const y = b ** x; const m = y * L; const bt = isE ? 'e' : fmt(b); const logOn = log && !one; const base = isE ? '\\ln' : `\\log_{${bt}}`;
  return (
    <Sim embed={{ ...(show === 'exp' ? { controls: ['b', 'tangent', 'presets'], lines: [1, 2, 3], tasks: [1, 2] } : {}), ...embed }} name="ExpLogGraph" title="הגרפים של מעריכית ולוגריתם" ask="כל גרף $b^x$ עובר ב־$(0,1)$, אבל בשיפוע אחר. לאיזה בסיס השיפוע שם הוא בדיוק $1$?"
      stage={
        <Plot x={[-4, 4.6]} label="גרף מעריכי וגרף לוגריתמי">
          {logOn && <><Seg a={p(-6, -6)} b={p(6, 6)} stroke={C.muted} width={1.25} dash="5 5" /><Fn f={(t) => (t > 0 ? Math.log(t) / L : NaN)} from={0.0005} stroke={C.c} /></>}
          {zero && <Seg a={p(-6, 1 - 6 * L)} b={p(6, 1 + 6 * L)} stroke={isE ? C.d : C.b} width={2} dash={isE ? undefined : '7 5'} />}
          <Fn f={(t) => b ** t} stroke={C.a} />
          <Seg a={p(x - 1.4, y - 1.4 * m)} b={p(x + 1.4, y + 1.4 * m)} stroke={C.d} width={2.25} />
          {logOn && <><Seg a={p(x, y)} b={p(y, x)} stroke={C.muted} width={1.25} dash="3 4" /><Dot at={p(y, x)} r={6} fill={C.c} /><Label at={p(y, x)} text="P'" fill={C.c} dy={20} /></>}
          <Dot at={p(0, 1)} r={5} fill={C.b} />
          <Handle at={p(1, b)} name="בסיס" k="b" label="b" square r={7} color={C.b} valueText={`בסיס ${fmt(b)}`} onMove={(q) => setB(magnet(q.y))} onArrow={(dx, dy) => setB(magnet((isE ? 2.7 : b) + (dx + dy) * 0.05))} />
          <Handle at={p(x, y)} name="P" label="P" color={C.a} ldx={-22} onMove={(q) => setX(clamp(snap(q.x, 0.1), -3.5, 3))} onArrow={(dx, dy) => setX(clamp(snap(x + (dx + dy) * 0.1, 0.1), -3.5, 3))} />
        </Plot>
      }>
      <Readout lines={[
        `$f(x)=${bt}^x$${one ? ': פונקציה קבועה, $1^x=1$.' : b < 1 ? ', יורדת כי $0<b<1$' : ', עולה כי $b>1$'}`,
        `שיפוע ב־$x=0$: $\\;\\ln ${bt}${isE ? '=1' : ` ${eq(L, 3)}`}$`,
        `$f'(x)=${isE ? 'e^x' : `${bt}^x\\cdot\\ln ${bt}`}$, וב־$P$: $\\;f'(${fmt(x)}) ${eq(m)}$${isE ? `, בדיוק כמו $f(${fmt(x)})$` : ''}`,
        logOn && `$P(${fmt(x)},${fmt(y)})$ משתקפת אל $P'(${fmt(y)},${fmt(x)})$, כי $${base} ${fmt(y)}${near(y, Number(fmt(y))) ? '=' : '\\approx'}${fmt(x)}$`, log && one && 'לוגריתם בבסיס $1$ לא מוגדר.',
      ]} />
      <Controls>
        <Slider k="b" label="הבסיס $b$" value={b} min={0.2} max={4} step={0.05} onChange={(v) => setB(magnet(v))} show={isE ? 'e\\approx2.718' : fmt(b)} />
        <Check k="tangent" label="המשיק ב־$(0,1)$" on={zero} set={setZero} /><Check k="log" label="הפונקציה ההפוכה: לוגריתם באותו בסיס" on={log} set={setLog} />
        <Row k="presets">{[['$\\frac12$', 0.5], ['$2$', 2], ['$e$', E]].map(([t, v]) => <Btn key={t as string} on={b === v} onClick={() => setB(v as number)}>{t as string}</Btn>)}</Row>
      </Controls>
      <Tasks items={[
        { ask: 'שנו את $b$ עד שהשיפוע ב־$(0,1)$ יהיה בדיוק $1$.', ok: isE, why: 'זו ההגדרה של $e\\approx2.718$. רק בבסיס הזה הנגזרת שווה לפונקציה עצמה, ולכן אין צורך בגורם $\\ln b$.' },
        { ask: 'מצאו שני בסיסים שהגרפים שלהם סימטריים ביחס לציר $y$. התחילו מ־$b=2$ ועברו לשני.', ok: b === 0.5, why: '$\\left(\\frac12\\right)^x=2^{-x}$: החלפת $x$ ב־$-x$ היא שיקוף בציר $y$. השיפועים ב־$0$ נגדיים: $\\ln\\frac12=-\\ln2$.' },
        { ask: 'הדליקו את הלוגריתם ומצאו $b$ שעבורו $\\log_b 4=2$. הביאו את $P\'$ לנקודה $(4,2)$.', ok: log && near(b, 2) && near(x, 2), why: '$\\log_b4=2$ פירושו $b^2=4$, ולכן $b=2$. הנקודה $(2,4)$ על המעריכית הופכת ל־$(4,2)$ על הלוגריתם.' },
      ]} />
    </Sim>
  );
}
