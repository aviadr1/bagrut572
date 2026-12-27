import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import { Cells } from './grid';
import type { Embed } from '../../../lib/plot/embed';
import { add, clamp, lerp, p, scale, sub, type P } from '../../../lib/plot/math';
import { fracTex, len2, lineTex, par, pt, same, slopeTex, sqrtTex } from './line-math';

export type LineShow = 'points' | 'distance' | 'midpoint' | 'slope' | 'line';
const ASK: Record<LineShow, string> = {
  points: 'גררו את $A$ ואת $B$. מה קורה לשני המספרים שבסוגריים?',
  distance: 'גררו את $B$. איך משתנים הניצבים, ואיך משתנה המרחק?',
  midpoint: 'גררו את $B$. בכמה זז $M$ כש־$B$ זזה שני צעדים?',
  slope: 'גררו את $B$. מתי השיפוע חיובי, מתי שלילי ומתי הוא נעלם?',
  line: 'גררו את הנקודות. אילו מספרים במשוואה משתנים?',
};
const TITLE: Record<LineShow, string> = { points: 'שתי נקודות על הצירים', distance: 'מרחק בין שתי נקודות', midpoint: 'אמצע של קטע', slope: 'שיפוע של ישר', line: 'ישר, שיפוע ומשוואה' };

/** Two points on the grid. `show` decides what the student sees about them; nothing that is taught later appears. */
export default function LineLab({ show = 'line', initialA = p(-2, -1), initialB = p(2, 1), ...embed }: { show?: LineShow; initialA?: P; initialB?: P } & Embed) {
  const [a, setA] = useState(initialA); const [b, setB] = useState(initialB); const [step, setStep] = useState(true);
  const grid = (q: P) => p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5));
  const dx = b.x - a.x, dy = b.y - a.y; const one = same(a, b); const m = slopeTex(a, b); const corner = p(b.x, a.y); const mid = lerp(a, b, 0.5); const d2 = len2(a, b);
  const line = show === 'slope' || show === 'line'; const sx = a.x + b.x, sy = a.y + b.y; const b0 = m === null ? null : a.y - (dy / dx) * a.x;
  const steps = `מ־$A$ ל־$B$: $x$ משתנה ב־$${dx}$, $y$ משתנה ב־$${dy}$`;
  const lines: Record<LineShow, (string | false)[]> = {
    points: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, one ? 'שתי הנקודות באותו מקום.' : dy === 0 ? `אותו $y$, ולכן הקטע אופקי. אורכו $${Math.abs(dx)}$` : dx === 0 ? `אותו $x$, ולכן הקטע אנכי. אורכו $${Math.abs(dy)}$` : 'הקטע נטוי: גם $x$ וגם $y$ שונים.'],
    distance: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, `הניצבים: $${Math.abs(dx)}$ ו־$${Math.abs(dy)}$`, `$AB=\\sqrt{${Math.abs(dx)}^2+${Math.abs(dy)}^2}=${Number.isInteger(Math.sqrt(d2)) ? Math.sqrt(d2) : `\\sqrt{${d2}}${sqrtTex(d2) === `\\sqrt{${d2}}` ? '' : `=${sqrtTex(d2)}`}`}$`],
    midpoint: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, `$x_M=\\dfrac{${a.x}+${par(b.x)}}{2}=${sx / 2}$`, `$y_M=\\dfrac{${a.y}+${par(b.y)}}{2}=${sy / 2}$`],
    slope: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, steps, one ? 'דרך נקודה אחת עוברים אינסוף ישרים.' : m === null ? 'הישר אנכי. $x$ לא השתנה, אי אפשר לחלק ב־$0$, ולכן אין שיפוע.' : `$m=\\dfrac{${dy}}{${dx}}=${m}$`],
    line: [`$${pt('A', a)}$, $\\;${pt('B', b)}$`, one ? 'דרך נקודה אחת עוברים אינסוף ישרים.' : m === null ? 'ישר אנכי, אין לו שיפוע.' : `השיפוע: $m=${m}$`, !one && `**המשוואה:** $${lineTex(a, b)}$`, !one && m !== null && `פוגש את ציר $y$ בגובה $${fracTex(a.y * dx - dy * a.x, dx)}$`],
  };
  const tasks: Record<LineShow, Task[]> = {
    points: [
      { ask: 'הביאו את $B$ למקום שבו $x$ שלילי ו־$y$ חיובי.', ok: b.x < 0 && b.y > 0, why: 'הפינה הזאת נמצאת משמאל לציר $y$ ומעל ציר $x$. קוראים לה הרביע השני.' },
      { ask: 'צרו קטע אופקי באורך $7$ שחוצה את ציר $y$.', ok: dy === 0 && Math.abs(dx) === 7 && a.x * b.x < 0, why: 'צד אחד של הקטע שלילי וצד אחד חיובי. האורך הוא המרחק עד האפס ועוד המרחק ממנו.' },
      { ask: 'הביאו את $B$ אל ציר $x$, אבל לא לראשית.', ok: b.y === 0 && b.x !== 0, why: 'על ציר $x$ הגובה הוא $0$. לכן כל נקודה עליו נראית כך: $(x,0)$.' },
    ],
    distance: [
      { ask: 'מצאו מקום שבו $AB=5$, והקטע נטוי.', ok: d2 === 25 && dx !== 0 && dy !== 0, why: 'הניצבים הם $3$ ו־$4$, ו־$9+16=25$.' },
      { ask: 'מצאו מקום שבו $AB=\\sqrt{10}$.', ok: d2 === 10, why: 'סכום הריבועים צריך להיות $10$, ולכן הניצבים הם $1$ ו־$3$.' },
      { ask: 'הביאו את שתי הנקודות לשני הצירים, כך ש־$AB=\\sqrt{20}$.', ok: d2 === 20 && a.x * a.y === 0 && b.x * b.y === 0 && dx !== 0 && dy !== 0, why: '$20=4+16$. לדוגמה $(4,0)$ ו־$(0,2)$.' },
    ],
    midpoint: [
      { ask: 'הביאו את $M$ בדיוק לראשית.', ok: !one && sx === 0 && sy === 0, why: 'הממוצע הוא $0$ כששני המספרים נגדיים. לכן $B$ היא הנקודה הנגדית ל־$A$.' },
      { ask: 'צרו קטע שהאמצע שלו $M(1.5,2)$.', ok: sx === 3 && sy === 4 && !one, why: 'סכום שיעורי ה־$x$ הוא $3$ וסכום שיעורי ה־$y$ הוא $4$. יש הרבה קטעים כאלה.' },
    ],
    slope: [
      { ask: 'הביאו את השיפוע ל־$-2$.', ok: dx !== 0 && dy / dx === -2, why: 'על כל צעד ימינה יורדים שניים. הישר יורד משמאל לימין.' },
      { ask: 'הביאו את השיפוע ל־$\\frac13$ כש־$A$ מימין ל־$B$.', ok: dx < 0 && dy / dx === 1 / 3, why: 'שני ההפרשים שליליים, והמנה חיובית. הסדר של הנקודות לא משנה את השיפוע.' },
      { ask: 'צרו ישר שאין לו שיפוע.', ok: dx === 0 && dy !== 0, why: 'בישר אנכי $x$ לא משתנה, ואי אפשר לחלק ב־$0$.' },
    ],
    line: [
      { ask: 'צרו ישר שמשוואתו $y=2x+1$.', ok: dx !== 0 && dy / dx === 2 && b0 === 1, why: 'כל שתי נקודות על אותו ישר נותנות אותה משוואה.' },
      { ask: 'צרו ישר שיורד ועובר בראשית.', ok: dx !== 0 && dy / dx < 0 && Math.abs(b0!) < 1e-9, why: 'בראשית $y=0$ כש־$x=0$, ולכן המספר החופשי נעלם מהמשוואה.' },
      { ask: 'צרו ישר שמשוואתו $x=3$.', ok: dx === 0 && dy !== 0 && a.x === 3, why: 'כל הנקודות עליו חולקות אותו $x$. ה־$y$ יכול להיות כל מספר, ולכן הוא לא מופיע.' },
    ],
  };
  return (
    <Sim embed={embed} name="LineLab" title={TITLE[show]} ask={ASK[show]}
      stage={<Plot x={[-6.8, 6.8]} y={[-5.8, 5.8]} aspect={0.853} grid={false} label={`${TITLE[show]}: A ו־B על רשת`}>
        <Cells x={[-6.8, 6.8]} y={[-5.8, 5.8]} />
        {line && !one && <Seg a={sub(a, scale(p(dx, dy), 20))} b={add(b, scale(p(dx, dy), 20))} stroke={C.c} width={2.5} />}
        {show === 'points' && <><Seg a={p(b.x, 0)} b={b} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={p(0, b.y)} b={b} stroke={C.muted} width={1.5} dash="4 4" /></>}
        {show !== 'points' && show !== 'midpoint' && step && dx !== 0 && dy !== 0 && <><Seg a={a} b={corner} stroke={C.d} width={3} /><Seg a={corner} b={b} stroke={C.e} width={3} />
          <Label at={p((a.x + b.x) / 2, a.y)} text={`${line ? dx : Math.abs(dx)}`} anchor="middle" dx={0} dy={dy > 0 ? 20 : -9} fill={C.d} /><Label at={p(b.x, (a.y + b.y) / 2)} text={`${line ? dy : Math.abs(dy)}`} anchor={dx > 0 ? 'start' : 'end'} dx={dx > 0 ? 9 : -9} dy={5} fill={C.e} /></>}
        {!line && <Seg a={a} b={b} stroke={C.c} width={3} />}
        {show === 'midpoint' && <><Dot at={mid} r={7} fill={C.b} /><Label at={mid} text="M" dx={10} dy={-10} fill={C.b} size={18} /></>}
        <Handle at={a} name="A" label="A" color={C.a} step={1} onMove={(q) => setA(grid(q))} /><Handle at={b} name="B" label="B" color={C.b} step={1} onMove={(q) => setB(grid(q))} />
      </Plot>}>
      <Readout lines={lines[show]} />
      <Controls><Check k="step" label="לצייר את המדרגה בין הנקודות" on={step} set={setStep} /></Controls>
      <Tasks key={show} items={tasks[show]} />
    </Sim>
  );
}
