import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks, type Task } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { p, type P } from '../../../lib/plot/math';

export type Show = 'sum' | 'diff';
const box = (x: number, y: number, w: number, h: number): P[] => [p(x, y), p(x + w, y), p(x + w, y + h), p(x, y + h)];

/** Geometric area proof of (a+b)^2 = a^2 + 2ab + b^2 and a^2 - b^2 = (a+b)(a-b). */
export default function SquareAreaLab({ show = 'sum', ...embed }: { show?: Show } & Embed) {
  const [mode, setMode] = useState<Show>(show);
  const [vals, setVals] = useState<Record<Show, { a: number; b: number }>>({ sum: { a: 5, b: 2 }, diff: { a: 6, b: 2 } });
  const { a, b } = vals[mode];
  const setA = (v: number) => setVals((s) => ({ ...s, [mode]: { ...s[mode], a: v } }));
  const setB = (v: number) => setVals((s) => ({ ...s, [mode]: { ...s[mode], b: v } }));

  const s = a + b;
  const gap = 1.6;
  const x0 = a + gap;
  const dxMax = x0 + a + b + 0.9;
  const dyMin = -1.3;
  const dyMax = a + 1;

  const stage = mode === 'sum' ? (
    <Plot x={[-1.4, s + 0.8]} y={[-1.2, s + 0.8]} aspect={(s + 2) / (s + 2.2)} axes={false} grid={false}
      label={`ריבוע שצלעו ${a} ועוד ${b}, מחולק לארבעה חלקים: ${a * a}, פעמיים ${a * b}, ו־${b * b}`}>
      <Poly pts={box(0, 0, a, a)} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.2} />
      <Poly pts={box(a, 0, b, a)} close stroke={C.b} width={2.5} fill={C.b} fillOpacity={0.22} />
      <Poly pts={box(0, a, a, b)} close stroke={C.b} width={2.5} fill={C.b} fillOpacity={0.22} />
      <Poly pts={box(a, a, b, b)} close stroke={C.c} width={2.5} fill={C.c} fillOpacity={0.28} />
      <Label at={p(a / 2, a / 2)} text={`a^2=${a * a}`} fill={C.a} anchor="middle" dx={0} dy={5} />
      <Label at={p(a + b / 2, a / 2)} text={`${a * b}`} fill={C.b} anchor="middle" dx={0} dy={5} />
      <Label at={p(a / 2, a + b / 2)} text={`${a * b}`} fill={C.b} anchor="middle" dx={0} dy={5} />
      <Label at={p(a + b / 2, a + b / 2)} text={`${b * b}`} fill={C.c} anchor="middle" dx={0} dy={5} />
      <Label at={p(a / 2, -0.55)} text={`a=${a}`} fill={C.a} anchor="middle" dx={0} dy={4} />
      <Label at={p(a + b / 2, -0.55)} text={`b=${b}`} fill={C.c} anchor="middle" dx={0} dy={4} />
      <Label at={p(-0.7, a / 2)} text={`a=${a}`} fill={C.a} anchor="middle" dx={0} dy={4} />
      <Label at={p(-0.7, a + b / 2)} text={`b=${b}`} fill={C.c} anchor="middle" dx={0} dy={4} />
    </Plot>
  ) : (
    <Plot x={[-1.2, dxMax]} y={[dyMin, dyMax]} aspect={(dyMax - dyMin) / (dxMax + 1.2)} axes={false} grid={false}
      label={`ריבוע ${a} על ${a} שנגזר ממנו ריבוע ${b} על ${b}, ומסודר מחדש כמלבן של ${a + b} על ${a - b}`}>
      <Poly pts={box(0, 0, a, a - b)} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.2} />
      <Poly pts={box(0, a - b, a - b, b)} close stroke={C.b} width={2.5} fill={C.b} fillOpacity={0.26} />
      <Poly pts={box(a - b, a - b, b, b)} close stroke={C.d} width={2} dash="5 4" fill={C.d} fillOpacity={0.08} />
      <Poly pts={box(x0, 0, a, a - b)} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.2} />
      <Poly pts={box(x0 + a, 0, b, a - b)} close stroke={C.b} width={2.5} fill={C.b} fillOpacity={0.26} />
      <Label at={p(a / 2, (a - b) / 2)} text={`${a * (a - b)}`} fill={C.a} anchor="middle" dx={0} dy={5} />
      <Label at={p(a - b / 2, a - b / 2)} text={`b^2=${b * b}`} fill={C.d} anchor="middle" dx={0} dy={5} />
      <Label at={p(a / 2, -0.6)} text={`a=${a}`} fill={C.a} anchor="middle" dx={0} dy={4} />
      <Label at={p(-0.65, (a - b) / 2)} text={`${a - b}`} fill={C.a} anchor="middle" dx={0} dy={4} />
      <Label at={p(x0 + (a + b) / 2, (a - b) / 2)} text={`${(a + b) * (a - b)}`} fill={C.c} anchor="middle" dx={0} dy={5} />
      <Label at={p(x0 + (a + b) / 2, -0.6)} text={`a+b=${a + b}`} fill={C.c} anchor="middle" dx={0} dy={4} />
    </Plot>
  );

  const readout = mode === 'sum'
    ? [
        `$(a+b)^2 = (${a}+${b})^2 = ${s * s}$`,
        `$a^2 + 2ab + b^2 = ${a * a} + 2\\cdot${a * b} + ${b * b} = ${s * s}$`,
        `שני הפסים המלבניים ($2ab$) מוסיפים יחד $${2 * a * b}$`,
      ]
    : [
        `$a^2 - b^2 = ${a}^2 - ${b}^2 = ${a * a} - ${b * b} = ${a * a - b * b}$`,
        `$(a+b)(a-b) = (${a}+${b})(${a}-${b}) = ${a + b}\\cdot${a - b} = ${(a + b) * (a - b)}$`,
      ];

  const tasks: Task[] = mode === 'sum'
    ? [{
        ask: 'השאירו $a=5$ והגדילו את $b$ ל־$3$. בכמה גדל השטח הכולל לעומת $b=2$, ואיזה חלק מזה הוא ריבוע הפינה $b^2$?',
        ok: a === 5 && b === 3,
        why: 'השטח גדל מ־$49$ ל־$64$ (תוספת של $15$), אבל ריבוע הפינה גדל רק מ־$4$ ל־$9$. שאר $10$ היחידות באו משני הפסים $ab$.',
      }]
    : [{
        ask: 'כוונו ל־$a=7$ ו־$b=3$. מהן צלעות המלבן מימין ומה שטחו?',
        ok: a === 7 && b === 3,
        why: 'הצלעות הן $7+3=10$ ו־$7-3=4$, ולכן השטח הוא $10\\cdot 4=40$, בדיוק כמו $7^2-3^2=49-9$.',
      }];

  return (
    <Sim embed={embed} name="SquareAreaLab" title="שטח של כפל מקוצר"
      ask={mode === 'sum'
        ? 'הזיזו את $a$ ו־$b$ ועקבו אחרי ארבעת החלקים של הריבוע. למה $(a+b)^2$ גדול יותר מ־$a^2+b^2$?'
        : 'גזרו ריבוע קטן $b^2$ מתוך ריבוע $a^2$ והעבירו את הפס העליון הצידה. איזה מלבן מתקבל?'}
      stage={stage}>
      <Controls>
        <Pick k="mode" label="נוסחה" options={[['sum', '$(a+b)^2$'], ['diff', '$a^2-b^2$']]} value={mode} onChange={setMode} />
        <Slider k="a" label="$a$" value={a} min={mode === 'sum' ? 2 : 4} max={mode === 'sum' ? 8 : 9} onChange={setA} />
        <Slider k="b" label="$b$" value={b} min={1} max={mode === 'sum' ? 4 : 3} onChange={setB} />
      </Controls>
      <Readout lines={readout} />
      <Tasks items={tasks} />
    </Sim>
  );
}
