import { useState } from 'react';
import { C, Dot, Fill, Fn, Handle, Label, Plot, Seg } from '../../lib/plot/Plot';
import { Pick, Quiz, Readout, Sim, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { clamp, fmt, p, snap } from '../../lib/plot/math';
import { STUDIES } from '../../lib/plot/functions';

const ORDER: [number, number, number][] = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [2, 0, 1]]; const ROMAN = ['I', 'II', 'III'];
export default function DerivativeLink({ initial = 'xe', initialMode = 'read', initialX = 0.4, ...embed }: { initial?: string; initialMode?: 'read' | 'quiz'; initialX?: number } & Embed) {
  const [id, setId] = useState(initial); const [mode, setMode] = useState<'read' | 'quiz'>(initialMode); const [x, setX] = useState(initialX); const [open, setOpen] = useState(false);
  const si = Math.max(0, STUDIES.findIndex((q) => q.id === id)); const s = STUDIES[si]; const from = s.from ?? s.x[0]; const marks = [...s.ext.map((e) => e.x), ...s.inf.map((e) => e.x)];
  const setAt = (v: number) => { const m = marks.find((t) => Math.abs(t - v) < (s.x[1] - s.x[0]) * 0.012); setX(m ?? clamp(snap(v, 0.05), Math.max(from, s.x[0] + 0.05), s.x[1] - 0.1)); };
  const choose = (v: string) => { setId(v); setOpen(false); const n = STUDIES.find((q) => q.id === v)!; setX(snap(n.ext[0].x + 0.5, 0.05)); };
  const cuts = [from, ...s.ext.map((e) => e.x), s.x[1]]; const quiz = mode === 'quiz' && !open;
  const rows = [
    { f: s.f, y: s.y, tex: 'f', col: C.a }, { f: s.f1, y: s.y1, tex: "f'", col: C.b }, { f: s.f2, y: s.y2, tex: "f''", col: C.c },
  ]; const order = mode === 'quiz' ? ORDER[si] : [0, 1, 2]; const f1 = s.f1(x); const f2 = s.f2(x); const ex = s.ext.find((e) => Math.abs(e.x - x) < 1e-9); const inf = s.inf.find((e) => Math.abs(e.x - x) < 1e-9);
  const xs = (s.x[1] - s.x[0]) * 0.16; const ans = ROMAN[order.indexOf(0)]; const ansD = ROMAN[order.indexOf(1)];
  return (
    <Sim embed={embed} name="DerivativeLink" title="הקשר בין הגרפים של פונקציה ונגזרותיה" ask={mode === 'read' ? "כש־$f$ עולה, איפה נמצא הגרף של $f'$? גררו את הנקודה ובדקו." : "שלושה גרפים בלי שמות: $f$, $f'$ ו־$f''$. מי זה מי?"}
      stage={<>{order.map((k, i) => { const r = rows[k]; const at = p(x, r.f(x)); return (
        <Plot key={`${id}${mode}${k}`} x={s.x} y={r.y} aspect={0.4} label={quiz ? `גרף ${ROMAN[i]}` : `הגרף של ${r.tex}`} yName="">
          {!quiz && k === 1 && cuts.slice(1).map((c, j) => { const up = s.f1((cuts[j] + c) / 2) > 0; return <Fill key={j} f={s.f1} a={cuts[j]} b={c} fill={up ? C.c : C.d} opacity={0.22} />; })}
          {!quiz && marks.map((t, j) => <Seg key={j} a={p(t, r.y[0])} b={p(t, r.y[1])} stroke={j < s.ext.length ? C.b : C.c} width={1.25} dash="4 5" opacity={0.7} />)}
          <Seg a={p(x, r.y[0])} b={p(x, r.y[1])} stroke={C.fg} width={1} opacity={0.5} />
          {quiz ? <Fn f={r.f} from={from} stroke={C.fg} /> : k === 0 ? cuts.slice(1).map((c, j) => <Fn key={j} f={s.f} from={cuts[j]} to={c} stroke={s.f1((cuts[j] + c) / 2) > 0 ? C.c : C.d} width={3} />) : <Fn f={r.f} from={from} stroke={r.col} />}
          {!quiz && k === 0 && <Seg a={p(x - xs, at.y - xs * f1)} b={p(x + xs, at.y + xs * f1)} stroke={C.fg} width={2} />}
          {!quiz && k === 0 && s.ext.map((e) => <Dot key={e.tex} at={p(e.x, s.f(e.x))} r={4.5} fill={C.b} />)}{!quiz && k === 0 && s.inf.map((e) => <Dot key={e.tex} at={p(e.x, s.f(e.x))} r={4.5} fill={C.c} hollow />)}
          <Label at={p(s.x[1], r.y[1])} text={quiz ? ROMAN[i] : r.tex} anchor="end" dx={-12} dy={24} size={20} fill={quiz ? C.fg : r.col} />
          {i === 0 ? <Handle at={at} name="x" color={quiz ? C.fg : r.col} onMove={(q) => setAt(q.x)} onArrow={(dx, dy) => setX(clamp(snap(x + (dx + dy) * 0.05, 0.05), Math.max(from, s.x[0] + 0.05), s.x[1] - 0.1))} /> : <Dot at={at} r={6} fill={quiz ? C.fg : r.col} />}
        </Plot>); })}</>}>
      <Pick k="mode" value={mode} onChange={(m) => { setMode(m); setOpen(false); }} options={[['read', 'קוראים את הקשר'], ['quiz', 'מזהים גרפים']]} />
      <Pick k="f" label={mode === 'quiz' ? 'שאלה:' : 'הפונקציה:'} value={id} onChange={choose} options={STUDIES.map((q, i) => [q.id, mode === 'quiz' ? String(i + 1) : `$${q.tex}$`] as const)} />
      {!quiz && <Readout lines={[
        `$f(x)=${s.tex}$, $\\;f'(x)=${s.t1}$, $\\;f''(x)=${s.t2}$`, `$x\\approx${fmt(x)}$, $\\;f'\\approx${fmt(f1)}$, $\\;f''\\approx${fmt(f2)}$`,
        ex ? `**${ex.kind} ב־$x=${ex.tex}$**: $f'=0$ ומחליפה סימן, ו־$f''${ex.kind === 'מקסימום' ? '<' : '>'}0$.` : f1 > 0 ? "$f'>0$ (הגרף שלה מעל הציר): $f$ עולה." : "$f'<0$ (הגרף שלה מתחת לציר): $f$ יורדת.",
        inf ? `**פיתול ב־$x=${inf.tex}$**: $f''$ מחליפה סימן, ול־$f'$ יש שם קיצון.` : f2 > 0 ? "$f''>0$: $f$ קעורה כלפי מעלה $\\cup$, ו־$f'$ עולה." : "$f''<0$: $f$ קעורה כלפי מטה $\\cap$, ו־$f'$ יורדת.",
      ]} />}
      {mode === 'quiz' ? <Quiz key={id} ask="איזה מהגרפים הוא $f$?" options={ROMAN} answer={ans} onAnswer={() => setOpen(true)} hint="חפשו קיצון באחד הגרפים, ובדקו מי מהאחרים מתאפס באותו $x$." why={`בכל קיצון של ${ans} הגרף ${ansD} חותך את ציר $x$, ולכן ${ansD} הוא $f'$. הגרף הנותר הוא $f''$: הוא מתאפס בקיצון של ${ansD}.`} />
        : <Tasks key={id} items={[
          { ask: `הביאו את הנקודה בדיוק אל ה${s.ext[0].kind} של $f$. מה קורה באותו $x$ בגרף של $f'$?`, ok: !!ex, why: "$f'$ חותכת את הציר. מעבר מחיובי לשלילי הוא מקסימום, ומשלילי לחיובי הוא מינימום." },
          s.inf.length ? { ask: "מצאו נקודה שבה $f'$ מגיעה לקיצון. מה מיוחד בה על הגרף של $f$?", ok: !!inf, why: "זו נקודת פיתול: $f''=0$ ומחליפה סימן. השיפוע של $f$ הוא שם הכי תלול בסביבה." } : { ask: 'חפשו נקודת פיתול של $f$. אם אין, עמדו ב־$x=2$ והסבירו למה.', ok: Math.abs(x - 2) < 1e-9, why: "$f''(x)=\\frac1x>0$ בכל התחום, ולכן $f$ תמיד קעורה כלפי מעלה ואין פיתול." },
        ]} />}
    </Sim>
  );
}
