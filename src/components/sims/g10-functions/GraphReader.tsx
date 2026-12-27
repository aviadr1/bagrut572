import { useState } from 'react';
import { C, Dot, Fn, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Pick, Readout, Sim, Slider, Tasks, type Task } from '../../../lib/plot/ui';
import type { Embed } from '../../../lib/plot/embed';
import { clamp, fmt, near, p, snap } from '../../../lib/plot/math';
import { HILLS, TOUCH, wave } from '../../../data/topics/g10-functions/graphs';

type G = 'hills' | 'touch' | 'parabola' | 'fold' | 'quartic'; type Show = 'value' | 'sign' | 'rise' | 'level';
interface Info { f: (x: number) => number; tex?: string; dom: [number, number]; ends: boolean; turns: number[]; zeros: number[]; y: [number, number]; x: [number, number] }
const INFO: Record<G, Info> = {
  hills: { f: wave(HILLS), dom: [-4, 6], ends: true, turns: [-1, 3], zeros: [-3, 1, 5], x: [-5.5, 7], y: [-5, 5] },
  touch: { f: wave(TOUCH), dom: [-5, 5], ends: true, turns: [-2, 2], zeros: [-4, 2], x: [-6, 6], y: [-6, 6] },
  parabola: { f: (x) => x * x - 4 * x + 1, tex: 'x^2-4x+1', dom: [-1.5, 5.5], ends: false, turns: [2], zeros: [2 - Math.sqrt(3), 2 + Math.sqrt(3)], x: [-2.5, 6.5], y: [-4.5, 6.5] },
  fold: { f: (x) => Math.abs(x * x - 4), tex: '|x^2-4|', dom: [-3.5, 3.5], ends: false, turns: [-2, 0, 2], zeros: [-2, 2], x: [-4.5, 4.5], y: [-2, 7.5] },
  quartic: { f: (x) => x ** 4, tex: 'x^4', dom: [-1.7, 1.7], ends: false, turns: [0], zeros: [0], x: [-2.6, 2.6], y: [-1.5, 6.5] },
};
/** Every x with f(x) = k: scanned, and turning points that only touch the line are added. */
export function solve(g: G, k: number): number[] {
  const { f, dom: [a, b], turns, ends } = INFO[g]; const out: number[] = []; const N = 1400; const add = (x: number) => { if (!out.some((z) => Math.abs(z - x) < 1e-3)) out.push(x); };
  const [lo, hi] = ends ? [a, b] : [a - 4, b + 4]; for (const x of [...turns, ...(ends ? [a, b] : [])]) if (near(f(x), k)) add(x);
  for (let i = 1; i <= N; i++) { let u = lo + ((hi - lo) * (i - 1)) / N, v = lo + ((hi - lo) * i) / N; if ((f(u) - k) * (f(v) - k) > 0) continue; if (near(f(u), k)) { add(u); continue; } if (near(f(v), k)) { add(v); continue; } for (let n = 0; n < 40; n++) { const m = (u + v) / 2; if ((f(u) - k) * (f(m) - k) <= 0) v = m; else u = m; } add((u + v) / 2); }
  return out.sort((x, y) => x - y);
}
const ASK: Record<Show, string> = {
  value: 'גררו את הנקודה לאורך הגרף. מתי קוראים על ציר $x$ ומתי על ציר $y$?', sign: 'טיילו לאורך כל הגרף. הצבע על ציר $x$ מראה איפה הגרף מעל הציר ואיפה מתחתיו.',
  rise: 'טיילו משמאל לימין. בכל רגע אמרו: עולים או יורדים?', level: 'הזיזו את הישר האופקי $y=k$ וספרו כמה פעמים הוא פוגש את הגרף.',
};
/** One graph read in four ways: value, sign, increase, and the number of solutions of f(x) = k. */
export default function GraphReader({ initial = 'hills', show = 'value', initialX = 0, initialK = 0, ...embed }: { initial?: G; show?: Show; initialX?: number; initialK?: number } & Embed) {
  const [mode, setMode] = useState<Show>(show); const I = INFO[initial]; const [x, setX] = useState(initialX); const [k, setK] = useState(initialK); const [[lo, hi], setSeen] = useState([initialX, initialX]); const [moved, setMoved] = useState(false);
  const y = I.f(x); const go = (v: number) => { const n = clamp(snap(v, 0.25), ...I.dom); setMoved(true); setX(n); setSeen(([a, b]) => [Math.min(a, n), Math.max(b, n)]); };
  const cuts = [I.dom[0], ...(mode === 'sign' ? I.zeros : I.turns).filter((c) => c > I.dom[0] && c < I.dom[1]), I.dom[1]]; const parts = cuts.slice(1).map((b, i) => { const a = cuts[i]!; const m = (a + b) / 2; return { a, b, up: mode === 'sign' ? I.f(m) > 0 : I.f(b) > I.f(a) }; });
  const sols = mode === 'level' ? solve(initial, k) : []; const turn = I.turns.find((t) => near(t, x)); const zero = Math.abs(y) < 1e-9; const end = I.ends && (near(x, I.dom[0]) || near(x, I.dom[1]));
  const up = !end && turn === undefined && I.f(x + 0.01) > I.f(x); const all = near(lo, I.dom[0]) && near(hi, I.dom[1]);
  const vals: Record<Show, Task[]> = {
    value: [{ ask: 'מהו $f(3)$? הביאו את הנקודה למקום המתאים.', ok: moved && initial === 'hills' && near(x, 3), why: '$f(3)=-3$. התחלנו ב־$3$ על ציר $x$, ירדנו לגרף, וקראנו את הגובה על ציר $y$.' },
      { ask: 'עכשיו הפוך: מצאו $x$ שעבורו $f(x)=3$.', ok: moved && initial === 'hills' && Math.abs(y - 3) < 0.03, why: 'התחלנו מהגובה $3$ על ציר $y$ וחיפשנו נקודה כזאת על הגרף. $x=-1$ מתאים. יש עוד מקום אחד, קרוב לקצה הימני.' }],
    sign: [{ ask: 'צבעו את כל התחום. באילו ערכים של $x$ הגרף מעל ציר $x$?', ok: moved && all, why: initial === 'touch' ? '$f(x)\\gt0$ כאשר $-4\\lt x\\lt2$ או $2\\lt x\\le5$. ב־$x=2$ הגרף רק נוגע בציר, ושם הערך $0$.' : '$f(x)\\gt0$ כאשר $-3\\lt x\\lt1$ או $5\\lt x\\le6$. התשובה היא ערכים של $x$, לא גבהים.' }],
    rise: [{ ask: 'טיילו מקצה לקצה. איפה הפונקציה עולה?', ok: moved && all, why: initial === 'touch' ? 'עולה כאשר $-5\\lt x\\lt-2$ או $2\\lt x\\lt5$.' : 'עולה כאשר $-4\\lt x\\lt-1$ או $3\\lt x\\lt6$. שימו לב: בין $-4$ ל־$-3$ היא שלילית, ובכל זאת עולה.' }],
    level: [{ ask: initial === 'fold' ? 'מצאו $k$ שנותן בדיוק שלושה פתרונות.' : initial === 'hills' || initial === 'touch' ? 'מצאו $k$ שנותן בדיוק שני פתרונות.' : 'מצאו $k$ שנותן בדיוק פתרון אחד.', ok: sols.length === (initial === 'fold' ? 3 : initial === 'hills' || initial === 'touch' ? 2 : 1), why: `ב־$k=${fmt(k)}$ הישר עובר דרך נקודת קיצון או מחוץ לאזור הפיתולים. שם מספר הפתרונות מתחלף.` }],
  };
  const tone = (u: boolean) => (u ? C.c : C.d);
  return (
    <Sim embed={embed} name="GraphReader" title="קוראים גרף" ask={ASK[mode]}
      stage={
        <Plot x={I.x} y={I.y} aspect={0.86} label={mode === 'level' ? `הישר y=${fmt(k)} פוגש את הגרף ב־${sols.length} נקודות` : `נקודה על הגרף: x=${fmt(x)}, y=${fmt(y)}`}>
          {mode === 'rise' && parts.map((q) => Math.min(q.b, hi) > Math.max(q.a, lo) && <Fn key={q.a} f={I.f} from={Math.max(q.a, lo)} to={Math.min(q.b, hi)} stroke={tone(q.up)} width={9} opacity={0.35} />)}
          {mode === 'sign' && parts.map((q) => Math.min(q.b, hi) > Math.max(q.a, lo) && <Seg key={q.a} a={p(Math.max(q.a, lo), 0)} b={p(Math.min(q.b, hi), 0)} stroke={tone(q.up)} width={8} opacity={0.6} />)}
          <Fn f={I.f} from={I.ends ? I.dom[0] : undefined} to={I.ends ? I.dom[1] : undefined} stroke={C.a} width={3} />
          {I.ends && I.dom.map((e) => <Dot key={e} at={p(e, I.f(e))} fill={C.a} />)}
          {mode === 'level' ? <>
            <Seg a={p(I.x[0], k)} b={p(I.x[1], k)} stroke={C.b} width={2.5} />{sols.map((s) => <Dot key={s} at={p(s, k)} r={6} fill={C.d} />)}
            <Handle at={p(I.x[1] - 0.7, k)} name="הישר" k="k" label="k" color={C.b} onMove={(q) => { setMoved(true); setK(clamp(snap(q.y, 0.5), I.y[0] + 1, I.y[1] - 1)); }} onArrow={(dx, dy) => { setMoved(true); setK(clamp(k + (dx + dy) * 0.5, I.y[0] + 1, I.y[1] - 1)); }} />
          </> : <>
            <Seg a={p(x, 0)} b={p(x, y)} stroke={mode === 'sign' ? tone(y > 0) : C.b} width={2.5} dash="5 4" />
            {mode === 'value' && <><Seg a={p(0, y)} b={p(x, y)} stroke={C.c} width={2.5} dash="5 4" /><Dot at={p(x, 0)} r={5} fill={C.b} /><Dot at={p(0, y)} r={5} fill={C.c} /></>}
            <Handle at={p(x, y)} name="נקודה על הגרף" k="x" color={C.b} onMove={(q) => go(q.x)} onArrow={(dx) => go(x + dx * 0.25)} />
          </>}
          {I.tex && <Label at={p(I.dom[1], I.y[1])} text={initial === 'quartic' ? 'x^4' : 'f'} dx={-4} dy={22} anchor="end" fill={C.a} />}
        </Plot>
      }>
      {/* `mode` is for the gallery; a unit passes show. */}
      <Pick k="mode" label="מה קוראים:" value={mode} onChange={(m) => { setMode(m); setSeen([x, x]); setMoved(false); }} options={[['value', 'ערך'], ['sign', 'חיוביות'], ['rise', 'עלייה'], ['level', 'פתרונות']]} />
      <Readout lines={mode === 'level' ? [I.tex && `$f(x)=${I.tex}$`, `למשוואה $f(x)=${fmt(k)}$ יש ${sols.length === 0 ? 'אפס פתרונות' : sols.length === 1 ? 'פתרון אחד' : `$${sols.length}$ פתרונות`}`, sols.length > 0 && `בקירוב: $x=${sols.map((s) => fmt(s, 1)).join(',\\;')}$`] : [
        `$f(${fmt(x)})${near(y, Number(fmt(y))) ? '=' : '\\approx'}${fmt(y)}$`,
        mode === 'sign' && (zero ? 'הערך $0$: לא חיובי ולא שלילי' : y > 0 ? 'מעל ציר $x$: הפונקציה חיובית כאן' : 'מתחת לציר $x$: הפונקציה שלילית כאן'),
        mode === 'rise' && (end ? 'קצה התחום' : turn !== undefined ? 'כאן הכיוון מתחלף: נקודת קיצון' : up ? 'בהליכה ימינה: עולים' : 'בהליכה ימינה: יורדים'),
      ]} />
      <Controls>{mode === 'level' ? <Slider k="k" label="הגובה $k$" value={k} min={I.y[0] + 1} max={I.y[1] - 1} step={0.5} show={fmt(k)} onChange={(v) => { setMoved(true); setK(v); }} /> : <Slider k="x" label="המקום $x$" value={x} min={I.dom[0]} max={I.dom[1]} step={0.25} show={fmt(x)} onChange={go} />}</Controls>
      <Tasks key={mode} items={vals[mode]} />
    </Sim>
  );
}
