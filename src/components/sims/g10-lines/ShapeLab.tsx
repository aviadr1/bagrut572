import { useState } from 'react';
import { C, Dot, Handle, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Tasks } from '../../../lib/plot/ui';
import { Cells } from './grid';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, lerp, p, type P } from '../../../lib/plot/math';
import { cross, dotOf, len2, same, slopeTex, sqrtTex } from './line-math';

export type Facts = 'slopes' | 'lengths' | 'diagonals';
const OPTIONS = [['slopes', 'שיפועים'], ['lengths', 'אורכים'], ['diagonals', 'אלכסונים']] as const;
/** A quadrilateral ABCD on the grid and three ways to examine it. */
export default function ShapeLab({ initial = [p(-4, -2), p(1, -3), p(4, 1), p(-2, 3)], initialFacts = 'slopes', ...embed }: { initial?: [P, P, P, P]; initialFacts?: Facts } & Embed) {
  const [v, setV] = useState<P[]>(initial); const [facts, setFacts] = useState<Facts>(initialFacts);
  const [A, B, Cc, D] = v as [P, P, P, P]; const names = ['A', 'B', 'C', 'D'];
  const put = (i: number) => (q: P) => { const n = p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5)); if (!v.some((o, j) => j !== i && same(o, n))) setV(v.map((o, j) => (j === i ? n : o))); };
  const side = (a: P, b: P) => slopeTex(a, b) ?? '\\text{אין}'; const len = (a: P, b: P) => sqrtTex(len2(a, b)); const mid = (a: P, b: P) => `\\left(${(a.x + b.x) / 2},${(a.y + b.y) / 2}\\right)`;
  // Every corner turns the same way: a real convex quadrilateral, not one that crosses itself or folds.
  const turns = v.map((a, i) => cross(a, v[(i + 1) % 4]!, v[(i + 1) % 4]!, v[(i + 2) % 4]!)); const real = turns.every((t) => t > 0) || turns.every((t) => t < 0);
  const p1 = real && cross(A, B, D, Cc) === 0, p2 = real && cross(B, Cc, A, D) === 0; const para = p1 && p2; const right = dotOf(A, B, B, Cc) === 0; const equal = len2(A, B) === len2(B, Cc); const tilted = A.x !== B.x && A.y !== B.y;
  return (
    <Sim embed={embed} name="ShapeLab" title="מעבדת מרובעים" ask="גררו את הקודקודים ובנו צורה. המספרים יגידו אם היא באמת מה שהיא נראית."
      stage={<Plot x={[-6.8, 6.8]} y={[-5.8, 5.8]} aspect={0.853} grid={false} label="מרובע ABCD על רשת">
        <Cells x={[-6.8, 6.8]} y={[-5.8, 5.8]} />
        <Poly pts={v} close stroke={C.a} width={3} fill={C.a} fillOpacity={0.12} />
        {facts === 'diagonals' && <><Seg a={A} b={Cc} stroke={C.c} width={2.25} dash="6 5" /><Seg a={B} b={D} stroke={C.d} width={2.25} dash="6 5" /><Dot at={lerp(A, Cc, 0.5)} r={6} fill={C.c} /><Dot at={lerp(B, D, 0.5)} r={6} fill={C.d} /></>}
        {v.map((q, i) => { const c = p((A.x + B.x + Cc.x + D.x) / 4, (A.y + B.y + Cc.y + D.y) / 4); return <Handle key={i} at={q} name={names[i]!} label={names[i]} color={C.b} step={1} ldx={q.x >= c.x ? 13 : -25} ldy={q.y >= c.y ? -12 : 24} onMove={put(i)} />; })}
      </Plot>}>
      <Controls><Pick k="facts" label="מה לבדוק" options={OPTIONS} value={facts} onChange={setFacts} /></Controls>
      <Readout lines={facts === 'slopes' ? [`$AB$ ו־$CD$: $${side(A, B)}$, $${side(Cc, D)}$`, `$BC$ ו־$AD$: $${side(B, Cc)}$, $${side(A, D)}$`]
        : facts === 'lengths' ? [`$AB=${len(A, B)}$, $\\;CD=${len(Cc, D)}$`, `$BC=${len(B, Cc)}$, $\\;AD=${len(A, D)}$`]
          : [`אמצע $AC$: $${mid(A, Cc)}$, אמצע $BD$: $${mid(B, D)}$`, `$AC=${len(A, Cc)}$, $\\;BD=${len(B, D)}$`]} />
      <Tasks items={[
        { ask: 'בנו מקבילית שאף צלע שלה אינה מקבילה לצירים.', ok: para && tilted && B.x !== Cc.x && B.y !== Cc.y, why: 'שיפועים שווים בכל זוג נגדי. עברו ל״אלכסונים״: האמצעים שלהם באותה נקודה.' },
        { ask: 'בנו מלבן נטוי.', ok: para && right && tilted, why: 'במקבילית מספיקה זווית ישרה אחת. מכפלת השיפועים של צלעות סמוכות היא $-1$, והאלכסונים שווים.' },
        { ask: 'בנו מעוין שאינו ריבוע.', ok: para && equal && !right, why: 'כל הצלעות שוות, אבל האלכסונים באורכים שונים. לכן ארבע צלעות שוות עדיין לא מבטיחות ריבוע.' },
        { ask: 'בנו טרפז: זוג אחד בלבד של צלעות מקבילות.', ok: p1 !== p2, why: 'זוג אחד עם שיפועים שווים, וזוג אחר עם שיפועים שונים. צריך לבדוק את שניהם.' },
      ]} />
    </Sim>
  );
}
