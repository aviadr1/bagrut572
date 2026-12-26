import { useState } from 'react';
import { Arrow, C, Handle, Label, Plot, Seg, usePlot, px } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide } from '../../lib/plot/hooks';
import { clamp, eq, fmt, geoSumReal, p, snap } from '../../lib/plot/math';

function Bar({ x, y, w = 0.62, fill, opacity }: { x: number; y: number; w?: number; fill: string; opacity?: number }) {
  const { X, Y, ux } = usePlot(); const a = px(Y(Math.max(0, y))); const b = px(Y(Math.min(0, y)));
  return <rect x={px(X(x) - (w * ux) / 2)} y={a} width={px(w * ux)} height={Math.max(1, Math.round((b - a) * 100) / 100)} rx="2" fill={fill} opacity={opacity} />;
}
const par = (n: number) => (n < 0 ? `(${fmt(n)})` : fmt(n));
export default function GeometricBars({ initialA = 4, initialQ = 0.75, initialN = 8, showSums = false, showOdd = false, show = 'all', ...embed }: { show?: 'ratio' | 'sum' | 'all'; initialA?: number; initialQ?: number; initialN?: number; showSums?: boolean; showOdd?: boolean } & Embed) {
  const [a1, setA1] = useState(initialA); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN); const [sums, setSums] = useState(showSums); const [odd, setOdd] = useState(showOdd); const [held, setHeld] = useState<number | null>(null);
  const a = Array.from({ length: n }, (_, i) => a1 * q ** i); const S = a.map((_, i) => geoSumReal(a1, q, i + 1));
  const top = useGlide(held ?? clamp(Math.max(...a.map(Math.abs), ...(sums ? S.map(Math.abs) : []), sums && show === 'all' && Math.abs(q) < 1 ? Math.abs(a1 / (1 - q)) : 0, 1) * 1.25, 1.5, 5e4));
  const neg = useGlide(q < 0 || a1 < 0 ? 1 : 0.14); const pos = useGlide(a1 < 0 && q >= 0 && !sums ? 0.3 : 1);
  const conv = Math.abs(q) < 1; const hold = { onStart: () => setHeld(top), onEnd: () => setHeld(null) };
  const lim = a1 / (1 - q);
  return (
    <Sim embed={{ ...(show === 'ratio' ? { controls: ['q', 'n', 'presets'] } : show === 'sum' ? { controls: ['q', 'n', 'sums', 'presets'] } : {}), ...embed }} name="GeometricBars" title="סדרה הנדסית כעמודות" ask="שני איברים קובעים את כל הסדרה. גררו את הראש של $a_1$ ושל $a_2$ וראו מה קורה לשאר."
      stage={
        <Plot x={[-0.15, n + 0.8]} y={[-top * neg, top * pos]} aspect={0.72} label="איברי הסדרה כעמודות" xName="n" yName="">
          {sums && S.map((s, i) => <Bar key={i} x={i + 1} y={s} w={0.86} fill={C.c} opacity={0.3} />)}
          {a.map((v, i) => <Bar key={i} x={i + 1} y={v} fill={odd && i % 2 === 0 ? C.b : C.a} opacity={odd && i % 2 ? 0.3 : 0.85} />)}
          {sums && conv && show === 'all' && <><Seg a={p(-0.15, lim)} b={p(n + 0.8, lim)} stroke={C.c} width={2} dash="7 5" /><Label at={p(n + 0.6, lim)} text="S" anchor="end" dx={0} dy={-8} fill={C.c} /></>}
          {n > 2 && [0, 1, 2].map((i) => i + 1 < n && Math.abs(a[i + 1]) > top * 0.05 && <g key={i}><Arrow a={p(i + 1, a[i])} b={p(i + 2, a[i + 1])} stroke={C.muted} width={1.5} head={7} dash="4 3" /></g>)}
          {a.slice(0, 5).map((v, i) => n <= 12 && <Label key={i} at={p(i + 1, v)} text={`a_${i + 1}`} anchor="middle" dx={0} dy={v < 0 ? 24 : -15} size={14} fill={i === 0 ? C.a : i === 1 ? C.b : C.fg} />)}
          <Handle at={p(1, a1)} name="a1" color={C.a} step={0.5} {...hold} onMove={(v) => { const y = clamp(snap(v.y, 0.5), -10, 10); if (y) setA1(y); }} />
          <Handle at={p(2, a1 * q)} name="a2" color={C.b} step={0.05 * Math.abs(a1)} {...hold} onMove={(v) => setQ(clamp(snap(v.y / a1, 0.05), -2, 2))} />
        </Plot>
      }>
      <Readout lines={show === 'ratio' ? [
        `$a_1=${fmt(a1)}$, $\\;a_2=${fmt(a1 * q)}$`, `$q=\\dfrac{a_2}{a_1}=\\dfrac{${fmt(a1 * q)}}{${fmt(a1)}}=${fmt(q)}$`,
        q === 0 ? 'המנה לא יכולה להיות $0$: כל איברי הסדרה שונים מאפס.' : q < 0 ? 'המנה שלילית: הסימן מתחלף בכל צעד.' : 'המנה חיובית: כל האיברים באותו סימן.',
        q !== 0 && (Math.abs(q) === 1 ? 'גודל המנה הוא $1$: גובה העמודות לא משתנה.' : Math.abs(q) < 1 ? 'גודל המנה קטן מ־$1$: כל עמודה נמוכה מקודמתה.' : 'גודל המנה גדול מ־$1$: כל עמודה גבוהה מקודמתה.'),
      ] : show === 'sum' ? [
        `$a_1=${fmt(a1)}$, $\\;q=${fmt(q)}$, $\\;n=${n}$`, q === 1 ? `$q=1$: כל האיברים שווים, $S_{${n}}=${n}\\cdot${par(a1)}=${fmt(S[n - 1])}$` : `$S_{${n}}=\\dfrac{${fmt(a1)}\\left(${par(q)}^{${n}}-1\\right)}{${fmt(q)}-1} ${eq(S[n - 1], 3)}$`,
        sums ? 'העמודות הרחבות שברקע הן הסכומים $S_1,S_2,S_3,\\ldots$' : 'הדליקו את הסכומים כדי לראות איך הם נבנים.',
      ] : [
        `$a_1=${fmt(a1)}$, $\\;q=\\dfrac{a_2}{a_1}=${fmt(q)}$, $\\;a_n=${par(a1)}\\cdot ${par(q)}^{\\,n-1}$`,
        `$a_{${n}} ${eq(a[n - 1], 3)}$, $\\;S_{${n}} ${eq(S[n - 1], 3)}$`,
        q === 0 ? '$q=0$: בסדרה הנדסית דורשים $q\\neq0$.' : q === 1 ? '$q=1$: סדרה קבועה, $S_n=n\\,a_1$.' : q === -1 ? '$q=-1$: האיברים מתחלפים בסימן ואינם מתקרבים לדבר.' : conv ? `$|q|<1$: האיברים שואפים ל־$0$, והסכום האינסופי הוא $S=\\dfrac{a_1}{1-q} ${eq(lim, 3)}$.` : '$|q|>1$: האיברים מתרחקים מ־$0$, ואין סכום אינסופי.',
        q < 0 && '$q<0$: הסימנים מתחלפים לסירוגין.',
        odd && `המקומות האי־זוגיים הם סדרה הנדסית בפני עצמה, עם מנה $q^2 ${eq(q * q, 4)}$${q < 0 ? ' (ותמיד באותו סימן)' : ''}.`,
      ]} />
      <Controls>
        <Slider k="q" label="$q$" value={q} min={-2} max={2} step={0.05} onChange={setQ} show={fmt(q)} />
        <Slider k="n" label="מספר האיברים $n$" value={n} min={3} max={16} onChange={setN} />
        <Check k="sums" label="סכומים חלקיים $S_n$" on={sums} set={setSums} /><Check k="odd" label="רק המקומות האי־זוגיים" on={odd} set={setOdd} />
        <Row k="presets"><Btn onClick={() => { setQ(-0.8); }}>$q=-0.8$</Btn><Btn onClick={() => { setQ(1.4); }}>$q=1.4$</Btn></Row>
      </Controls>
      <Tasks key={show} items={show === 'ratio' ? [
        { ask: 'גררו את $a_2$ כך שכל איבר יהיה **חצי** מקודמו.', ok: Math.abs(q - 0.5) < 1e-9, why: '$q=\\frac{a_2}{a_1}=\\frac12$. כל עמודה היא חצי מזו שלפניה, ולכן מספיק להשוות שני איברים סמוכים.' },
        { ask: 'גרמו לסימנים להתחלף **ולעמודות לגדול**.', ok: q < -1, why: 'המנה צריכה להיות שלילית (הסימן מתחלף) וגדולה בגודלה מ־$1$ (העמודות גדלות), למשל $q=-1.5$.' },
        { ask: 'מצאו $q$ שעבורו כל האיברים שווים.', ok: q === 1, why: 'כשכופלים ב־$1$ שום דבר לא משתנה. גם סדרה קבועה היא סדרה הנדסית.' },
      ] : show === 'sum' ? [
        { ask: 'מצאו $q$ שעבורו $S_2=3a_1$.', ok: Math.abs(q - 2) < 1e-9, why: '$S_2=a_1+a_1q=a_1(1+q)$, ולכן $1+q=3$ ו־$q=2$.' },
        { ask: 'מצאו $q$ שעבורו $S_2=S_4=0$. הדליקו את הסכומים ובדקו.', ok: q === -1 && sums, why: 'עם $q=-1$ האיברים מתבטלים בזוגות, ולכן כל סכום של מספר זוגי של איברים הוא $0$.' },
        { ask: 'קבעו $q=1$. למה אי אפשר להציב בנוסחה, ומהו הסכום?', ok: q === 1, why: 'המכנה $q-1$ מתאפס. כל האיברים שווים ל־$a_1$, ולכן פשוט $S_n=n\\,a_1$.' },
      ] : [
        { ask: 'קבעו $q$ כך ש־$a_4=-8a_1$.', ok: Math.abs(q + 2) < 1e-9, why: '$a_4=a_1q^3$, ולכן $q^3=-8$ ו־$q=-2$. במספרים ממשיים יש רק פתרון אחד; במרוכבים יש שלושה.' },
        { ask: 'הדליקו סכומים חלקיים, ומצאו סדרה שסכומה האינסופי קטן מ־$a_1>0$.', ok: sums && a1 > 0 && conv && q < 0, why: 'צריך $\\frac{a_1}{1-q}<a_1$, כלומר $1-q>1$ ו־$q<0$: האיבר השני כבר מחסר.' },
        { ask: 'מצאו $q$ שעבורו הסכום האינסופי גדול פי $4$ מהאיבר הראשון.', ok: Math.abs(q - 0.75) < 1e-9 && sums, why: '$\\frac{1}{1-q}=4$ נותן $q=\\frac34$. שימו לב שהתשובה לא תלויה ב־$a_1$. (הדליקו את הסכומים כדי לראות את הגבול.)' },
      ]} />
    </Sim>
  );
}
