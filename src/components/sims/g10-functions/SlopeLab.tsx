import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim, Slider, Tasks } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, sgn, snap } from '../../../lib/plot/math';

const TARGETS = [{ a: [-2, -3], b: [2, 5], m: 2, k: 1 }, { a: [-4, 4], b: [4, 0], m: -0.5, k: 2 }, { a: [-3, -2], b: [4, -2], m: 0, k: -2 }] as const;
const mx = (m: number) => (m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '-x' : `${fmt(m)}x`);
export const lineTex = (m: number, b: number) => (m === 0 ? fmt(b) : `${mx(m)}${sgn(b)}`);
/** y = mx + b: one handle sets the height at x = 0, the other the climb of one step to the right. */
export default function SlopeLab({ initialM = 1, initialB = 0, ...embed }: { initialM?: number; initialB?: number } & Embed) {
  const [m, setM] = useState(initialM); const [b, setB] = useState(initialB); const [ti, setTi] = useState(0); const f = (x: number) => m * x + b; const T = TARGETS[ti]!; const zero = m === 0 ? null : -b / m;
  const slope = (v: number) => setM(clamp(snap(v, 0.5), -4, 4)); const lift = (v: number) => setB(clamp(snap(v, 0.5), -5, 5));
  return (
    <Sim embed={embed} name="SlopeLab" title="ישר לפי שיפוע וגובה התחלתי" ask="הביאו את הישר כך שיעבור בשתי הנקודות הריקות."
      stage={
        <Plot x={[-6, 6]} label={`הישר y=${lineTex(m, b)}`}>
          <Fn f={f} stroke={C.a} width={3} />
          <Seg a={p(0, b)} b={p(1, b)} stroke={C.muted} width={2.5} /><Seg a={p(1, b)} b={p(1, b + m)} stroke={C.b} width={3.5} />
          {[T.a, T.b].map(([x, y]) => <Dot key={x} at={p(x, y)} r={8} hollow fill={near(f(x), y) ? C.c : C.d} />)}
          {zero !== null && Math.abs(zero) < 6 && <Dot at={p(zero, 0)} r={5} fill={C.d} />}
          <Handle at={p(0, b)} name="הגובה ב־x=0" k="b" label="b" ldx={-22} color={C.c} onMove={(q) => lift(q.y)} onArrow={(dx, dy) => lift(b + (dx + dy) * 0.5)} />
          <Handle at={p(1, b + m)} name="העלייה בצעד אחד" k="m" label="m" color={C.b} onMove={(q) => slope(q.y - b)} onArrow={(dx, dy) => slope(m + (dx + dy) * 0.5)} />
          <Label at={p(-6, 6)} text={[T.a, T.b].every(([x, y]) => near(f(x), y)) ? 'עובר בשתיהן' : ''} dx={12} dy={24} fill={C.c} />
        </Plot>
      }>
      <Readout lines={[`$f(x)=${lineTex(m, b)}$`, m > 0 ? 'עולה: בכל צעד ימינה הגובה גדל' : m < 0 ? 'יורדת: בכל צעד ימינה הגובה קטן' : 'קבועה: הגובה לא משתנה', `חיתוך עם ציר $y$: $(0,${fmt(b)})$`, zero === null ? (b === 0 ? 'הישר הוא ציר $x$ עצמו' : 'אין חיתוך עם ציר $x$') : `חיתוך עם ציר $x$${Math.abs(zero - Number(fmt(zero))) < 1e-9 ? '' : ', בקירוב'}: $(${fmt(zero)},0)$`,
        zero === null ? (b === 0 ? null : `$f(x)${b > 0 ? '\\gt' : '\\lt'}0$ לכל $x$`) : `$f(x)\\gt0$ כאשר $x${m > 0 ? '\\gt' : '\\lt'}${fmt(zero)}$`]} />
      <Controls><Slider k="m" label="השיפוע $m$" value={m} min={-4} max={4} step={0.5} onChange={slope} show={fmt(m)} /><Slider k="b" label="הגובה ב־$x=0$, כלומר $b$" value={b} min={-5} max={5} step={0.5} onChange={lift} show={fmt(b)} />
        <Row k="next"><Btn onClick={() => setTi((ti + 1) % TARGETS.length)}>נקודות אחרות</Btn></Row></Controls>
      <Tasks key={ti} items={[{ ask: `העבירו את הישר דרך $(${T.a.join(',')})$ ודרך $(${T.b.join(',')})$.`, ok: m === T.m && b === T.k, why: `בין הנקודות זזים $${T.b[0] - T.a[0]}$ ימינה והגובה משתנה ב־$${T.b[1] - T.a[1]}$. לכן $m=${fmt(T.m)}$, והישר הוא $y=${lineTex(T.m, T.k)}$.` }]} />
    </Sim>
  );
}
