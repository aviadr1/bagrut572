import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Check, Controls, Readout, Sim, Tasks, type Task } from '../../../lib/plot/ui';
import { Cells } from './grid';
import type { Embed } from '../../../lib/plot/embed';
import { add, clamp, p, scale, sub, type P } from '../../../lib/plot/math';
import { cross, dotOf, fracTex, lineTex, meet, same, slopeTex } from './line-math';

export type TwoShow = 'parallel' | 'perpendicular' | 'meeting';
const ASK: Record<TwoShow, string> = {
  parallel: 'גררו את $Q$ וסובבו את הישר השני. מתי שני הישרים לא ייפגשו אף פעם?',
  perpendicular: 'גררו את $Q$ עד שהישרים ייפגשו בזווית ישרה. מה קרה לשני השיפועים?',
  meeting: 'גררו את הנקודות. מתי יש נקודת חיתוך, ומתי אין?',
};
const Rise = ({ a, b, color }: { a: P; b: P; color: string }) => (a.x === b.x || a.y === b.y ? null : <><Seg a={a} b={p(b.x, a.y)} stroke={color} width={1.75} dash="5 4" /><Seg a={p(b.x, a.y)} b={b} stroke={color} width={1.75} dash="5 4" /></>);

/** Line 1 through A and B, line 2 through P and Q, all on the grid, so that every slope is exact. */
export default function TwoLines({ show = 'meeting', initialA = p(-3, -2), initialB = p(1, 0), initialP = p(-2, 2), initialQ = p(1, 4), ...embed }: { show?: TwoShow; initialA?: P; initialB?: P; initialP?: P; initialQ?: P } & Embed) {
  const [s, setS] = useState({ A: initialA, B: initialB, P: initialP, Q: initialQ }); const [step, setStep] = useState(show === 'perpendicular');
  const { A, B, P: E, Q } = s; const grid = (q: P) => p(clamp(Math.round(q.x), -6, 6), clamp(Math.round(q.y), -5, 5));
  /** Two points of one line may not meet: a line would disappear. */
  const put = (k: keyof typeof s, mate: keyof typeof s) => (q: P) => { const v = grid(q); if (!same(v, s[mate])) setS({ ...s, [k]: v }); };
  const m1 = slopeTex(A, B), m2 = slopeTex(E, Q); const flat = cross(A, B, E, Q) === 0; const equal = flat && cross(A, B, A, E) === 0; const right = dotOf(A, B, E, Q) === 0; const x = meet(A, B, E, Q);
  const inside = !!x && Math.abs(x.at.x) <= 6.8 && Math.abs(x.at.y) <= 5.8; const axes = m1 === null || m2 === null;
  const product = axes ? '' : fracTex((B.y - A.y) * (Q.y - E.y), (B.x - A.x) * (Q.x - E.x));
  const ends = (a: P, b: P) => ({ a: sub(a, scale(sub(b, a), 20)), b: add(b, scale(sub(b, a), 20)) });
  const relation = equal ? '**אותו ישר.** כל נקודה משותפת.' : flat ? '**מקבילים.** אין נקודה משותפת.' : right ? '**מאונכים.**' : 'נחתכים, לא בזווית ישרה.';
  const tasks: Record<TwoShow, Task[]> = {
    parallel: [
      { ask: 'הביאו את הישר השני להיות מקביל לראשון.', ok: flat && !equal, why: 'אותו שיפוע, ומספר חופשי אחר. על כל צעד ימינה שניהם עולים אותו דבר, ולכן המרווח ביניהם נשאר קבוע.' },
      { ask: 'עכשיו הביאו אותם להיות אותו ישר.', ok: equal, why: 'גם השיפוע וגם המספר החופשי שווים. $P$ ו־$Q$ הן פשוט שתי נקודות אחרות על הישר הראשון.' },
      { ask: 'צרו שני ישרים מקבילים שאין להם שיפוע.', ok: flat && !equal && m1 === null, why: 'שני ישרים אנכיים. אי אפשר להשוות שיפועים שלא קיימים, אבל רואים שהם מקבילים.' },
    ],
    perpendicular: [
      { ask: 'הביאו את הישרים להיות מאונכים.', ok: right && !axes, why: `המכפלה היא $-1$. המונה והמכנה התחלפו, והסימן התהפך.` },
      { ask: 'סובבו את הישר הראשון לשיפוע $-3$, ומצאו לו מאונך.', ok: right && m1 === '-3', why: 'השיפוע של המאונך הוא $\\frac13$. הישר הראשון תלול ויורד, המאונך מתון ועולה.' },
      { ask: 'מצאו ישרים מאונכים שהכלל של המכפלה לא מתאים להם.', ok: right && axes, why: 'ישר אופקי וישר אנכי. לאנכי אין שיפוע, ולכן אין מה לכפול.' },
    ],
    meeting: [
      { ask: 'הביאו את הישרים להיפגש בדיוק ב־$(2,1)$.', ok: !!x && Math.abs(x.at.x - 2) < 1e-9 && Math.abs(x.at.y - 1) < 1e-9, why: 'הנקודה הזאת מקיימת את שתי המשוואות יחד. זו המשמעות של נקודת חיתוך.' },
      { ask: 'הביאו אותם למצב שאין נקודת חיתוך.', ok: flat && !equal, why: 'שיפועים שווים ומספרים חופשיים שונים. במשוואה ה־$x$ יצטמצם, ותישאר טענה שקרית.' },
      { ask: 'הביאו אותם להיפגש מחוץ לציור.', ok: !!x && !inside, why: 'הם כמעט מקבילים. האלגברה מוצאת את הנקודה גם כשהדף נגמר.' },
    ],
  };
  return (
    <Sim embed={embed} name="TwoLines" title={{ parallel: 'שני ישרים: מתי הם מקבילים', perpendicular: 'שני ישרים: מתי הם מאונכים', meeting: 'שני ישרים ונקודת החיתוך' }[show]} ask={ASK[show]}
      stage={<Plot x={[-6.8, 6.8]} y={[-5.8, 5.8]} aspect={0.853} grid={false} label="ישר דרך A ו־B וישר דרך P ו־Q">
        <Cells x={[-6.8, 6.8]} y={[-5.8, 5.8]} />
        <Seg {...ends(A, B)} stroke={C.a} width={2.75} /><Seg {...ends(E, Q)} stroke={C.b} width={2.75} />
        {step && <><Rise a={A} b={B} color={C.a} /><Rise a={E} b={Q} color={C.b} /></>}
        {show !== 'parallel' && inside && <><Dot at={x.at} r={6} fill={C.d} />{show === 'meeting' && <Label at={x.at} text="M" dx={0} dy={24} anchor="middle" fill={C.d} />}</>}
        <Handle at={A} name="A" label="A" color={C.a} step={1} onMove={put('A', 'B')} /><Handle at={B} name="B" label="B" color={C.a} step={1} onMove={put('B', 'A')} />
        <Handle at={E} name="P" label="P" color={C.b} step={1} onMove={put('P', 'Q')} /><Handle at={Q} name="Q" label="Q" color={C.b} step={1} onMove={put('Q', 'P')} />
      </Plot>}>
      <Readout lines={[
        `הישר הראשון: $${lineTex(A, B)}$`, `הישר השני: $${lineTex(E, Q)}$`,
        show === 'perpendicular' ? (axes ? 'לישר אנכי אין שיפוע, ולכן אין מכפלה.' : `$m_1\\cdot m_2=${product}$`) : show === 'parallel' && `השיפועים: ${m1 === null ? 'אין' : `$${m1}$`} ו${m2 === null ? 'אין' : `־$${m2}$`}`,
        show === 'meeting' ? (x ? `נפגשים ב־$${x.tex}$${inside ? '' : ', מחוץ לציור'}` : relation) : relation,
      ]} />
      <Controls><Check k="step" label="לצייר את המדרגות" on={step} set={setStep} /></Controls>
      <Tasks key={show} items={tasks[show]} />
    </Sim>
  );
}
