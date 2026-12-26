import { useState } from 'react';
import { C, Handle, Label, Plot, Seg, usePlot, px } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Pick, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide, usePlay } from '../../lib/plot/hooks';
import { clamp, eq, fmt, p, snap } from '../../lib/plot/math';

function Box({ x, y, w, h, fill, opacity }: { x: number; y: number; w: number; h: number; fill: string; opacity: number }) {
  const { X, Y, ux, uy } = usePlot(); const r = (n: number) => Math.round(n * 100) / 100;
  if (w * ux < 0.3 || h * uy < 0.3) return null;
  return <rect x={px(X(x))} y={px(Y(y + h))} width={r(w * ux)} height={r(h * uy)} fill={fill} fillOpacity={opacity} stroke={C.bg} strokeWidth={Math.min(1.5, w * ux * 0.1)} />;
}
/** Unit square cut again and again: each step takes the fraction 1-q of what is left. */
export function cutSquare(q: number, n: number) {
  const out: { x: number; y: number; w: number; h: number }[] = []; let x = 0; let y = 0; let w = 1; let h = 1;
  for (let i = 0; i < n; i++) { if (i % 2 === 0) { const c = w * (1 - q); out.push({ x, y, w: c, h }); x += c; w -= c; } else { const c = h * (1 - q); out.push({ x, y, w, h: c }); y += c; h -= c; } }
  return { cuts: out, left: { x, y, w, h } };
}
const COL = [C.a, C.c, C.d, C.b];
type Mode = 'cut' | 'row';
export default function InfiniteSquares({ initialMode = 'cut' as Mode, initialQ = 0.5, initialN = 3, show = 'all', ...embed }: { show?: 'limit' | 'all'; initialMode?: Mode; initialQ?: number; initialN?: number } & Embed) {
  const [mode, setMode] = useState<Mode>(initialMode); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN); const [line, setLine] = useState(true);
  const { play, stop, playing } = usePlay((v) => setN(Math.round(v)));
  const { cuts, left } = cutSquare(q, n); const total = 1 / (1 - q); const W = useGlide(clamp(total * 1.12, 1.7, 7)); let s = 0;
  const row = Array.from({ length: n }, (_, i) => { const side = q ** i; const o = { x: s, side }; s += side; return o; });
  const rest = q ** n; const showQ = q === 0.5 ? '\\tfrac12' : fmt(q);
  return (
    <Sim embed={{ ...(show === 'limit' ? { controls: ['n', 'q', 'play'], lines: [1, 2, 4] } : {}), ...embed }} name="InfiniteSquares" title="סכום אינסופי כשטח" ask={mode === 'cut' ? 'מוסיפים עוד ועוד שטחים, בלי סוף. איך ייתכן שהסכום נשאר סופי?' : 'שורה אינסופית של ריבועים, כל אחד קטן פי $q$ מקודמו. איפה השורה נגמרת?'}
      stage={mode === 'cut' ? (
        <Plot x={[-0.06, 1.06]} y={[-0.06, 1.06]} axes={false} grid={false} label="ריבוע יחידה שמתמלא">
          <Box x={0} y={0} w={1} h={1} fill={C.grid} opacity={0.5} />
          {cuts.map((c, i) => <Box key={i} {...c} fill={COL[i % 4]} opacity={0.55} />)}
          {cuts.slice(0, 6).map((c, i) => Math.min(c.w, c.h) > 0.08 && <Label key={i} at={p(c.x + c.w / 2, c.y + c.h / 2)} text={`a_${i + 1}`} anchor="middle" dx={0} dy={6} size={18} />)}
          <Box {...left} fill={C.bg} opacity={0.6} />
          <Handle at={p(1 - q, 0.5)} name="חתך ראשון" k="q" color={C.a} step={0.05} onMove={(v) => { stop(); setQ(clamp(snap(1 - v.x, 0.05), 0.05, 0.9)); }} />
        </Plot>
      ) : (
        <Plot x={[-0.08 * W, W]} y={[-0.2 * W * 0.5, W * 0.5]} aspect={0.6 / 1.08} label="שורת ריבועים מתכנסת" yName="">
          {row.map((o, i) => <Box key={i} x={o.x} y={0} w={o.side} h={o.side} fill={COL[i % 4]} opacity={0.5} />)}
          {line && <Seg a={p(0, 1)} b={p(total, 0)} stroke={C.b} width={2} dash="7 5" />}
          <Seg a={p(total, -0.02 * W)} b={p(total, 0.12 * W)} stroke={C.b} width={3} /><Label at={p(total, 0)} text="S" anchor="middle" dx={0} dy={32} fill={C.b} />
          {row.slice(0, 4).map((o, i) => o.side / W > 0.06 && <Label key={i} at={p(o.x + o.side / 2, 0)} text={i ? (i === 1 ? 'q' : `q^${i}`) : '1'} anchor="middle" dx={0} dy={-8} size={15} />)}
          <Handle at={p(1 + q, q)} name="פינת הריבוע השני" k="q" color={C.c} onMove={(v) => { stop(); setQ(clamp(snap(v.x - 1, 0.05), 0.05, 0.9)); }} onArrow={(dx, dy) => setQ(clamp(snap(q + (dx + dy) * 0.05, 0.05), 0.05, 0.9))} />
        </Plot>
      )}>
      <Pick k="mode" value={mode} onChange={setMode} options={[['cut', 'מילוי ריבוע'], ['row', 'ריבועים בשורה']]} />
      <Readout lines={mode === 'cut' ? [
        `בכל צעד צובעים $${fmt(1 - q)}$ ממה שנשאר: $a_1=${fmt(1 - q)}$, $\\;q=${showQ}$`,
        `$S_{${n}}=1-q^{${n}} ${eq(1 - rest, 4)}$, ונשאר לא צבוע $q^{${n}} ${eq(rest, 5)}$`,
        `השטח שלא נצבע שואף ל־$0$, ולכן $S=\\dfrac{a_1}{1-q}=\\dfrac{${fmt(1 - q)}}{1-${fmt(q)}}=1$.`,
        show === 'limit' && 'השטח שלא נצבע שואף ל־$0$, ולכן הסכום מתייצב: הוא מתקרב לשטח הריבוע השלם, $1$.',
      ] : [
        `צלעות: $1,\\,q,\\,q^2,\\dots$ עם $q=${fmt(q)}$. אורך השורה: $S_{${n}} ${eq((1 - rest) / (1 - q), 4)}$`,
        `$S=\\dfrac{1}{1-q} ${eq(total, 3)}$: הנקודה שבה הישר דרך הפינות פוגש את הציר.`,
        `סכום **השטחים** הוא סדרה אחרת, עם מנה $q^2$: $\\dfrac{1}{1-q^2} ${eq(1 / (1 - q * q), 3)}$.`,
      ]} />
      <Controls>
        <Slider k="n" label="מספר הצעדים $n$" value={n} min={1} max={30} onChange={(v) => { stop(); setN(v); }} />
        <Slider k="q" label="$q$" value={q} min={0.05} max={0.9} step={0.05} onChange={(v) => { stop(); setQ(v); }} show={fmt(q)} />
        <Row k="play"><Btn primary onClick={() => (playing ? stop() : play(1, 16, 5200))}>{playing ? 'עצרו' : 'המשיכו להוסיף'}</Btn></Row>
        {mode === 'row' && <Check k="line" label="הישר דרך הפינות" on={line} set={setLine} />}
      </Controls>
      <Tasks key={mode} items={mode === 'cut' ? [
        { ask: 'עם $q=\\frac12$: כמה צעדים צריך כדי לצבוע יותר מ־$99\\%$ מהריבוע? עצרו במספר הקטן ביותר.', ok: q === 0.5 && n === 7, why: '$1-\\left(\\frac12\\right)^n>0.99$ נותן $2^n>100$, ולכן $n=7$. אחרי 6 צעדים צבועים רק $98.4\\%$.' },
        { ask: 'שנו את $q$ ל־$0.9$. האם הריבוע עדיין יתמלא? הגיעו ליותר מ־$90\\%$.', ok: q === 0.9 && 1 - rest > 0.9, why: 'כן, רק לאט יותר: כל עוד $0<q<1$ מתקיים $q^n\\to0$. כאן נדרשו $22$ צעדים.' },
      ] : [
        { ask: 'מצאו $q$ שעבורו אורך השורה כולה הוא $4$.', ok: q === 0.75, why: '$\\frac1{1-q}=4$, ולכן $q=\\frac34$.' },
        { ask: 'מצאו $q$ שעבורו סכום ה**שטחים** הוא $\\frac43$.', ok: q === 0.5, why: '$\\frac{1}{1-q^2}=\\frac43$ נותן $q^2=\\frac14$, ולכן $q=\\frac12$. בשאלות על שטחים המנה היא $q^2$, לא $q$.' },
      ]} />
    </Sim>
  );
}
