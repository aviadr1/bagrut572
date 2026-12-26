import { useState } from 'react';
import { Arrow, C, Dot, Handle, Label, Plot, Ring, Seg } from '../../lib/plot/Plot';
import { Btn, Check, Controls, Dial, Readout, Row, Sim, Slider, Tasks } from '../../lib/plot/ui';
import type { Embed } from '../../lib/plot/embed';
import { useGlide, usePlay } from '../../lib/plot/hooks';
import { abs, cEq, cis, clamp, cTex, dist, fmt, lerp, near, p, partialSums, polygonOf, snap, sumCentre, toP, type P, type Polar } from '../../lib/plot/math';

const O = p(0, 0);
const PRESETS: [string, Polar, number][] = [['מתכנס', { r: 0.8, deg: 50 }, 20], ['מצולע סגור', { r: 1, deg: 60 }, 6], ['כמעט מתבטל', { r: 1, deg: 175 }, 24], ['מתפזר', { r: 1.1, deg: 40 }, 20]];

export default function ComplexSumPath({ initialA = p(1.5, 0), initialQ = { r: 0.8, deg: 50 }, initialN = 5, showCentre = true, ...embed }: { initialA?: P; initialQ?: Polar; initialN?: number; showCentre?: boolean } & Embed) {
  const [a, setA] = useState(initialA); const [q, setQ] = useState(initialQ); const [n, setN] = useState(initialN); const [centre, setCentre] = useState(showCentre); const [held, setHeld] = useState<number | null>(null);
  // While playing, t runs through fractional n and the last arrow grows.
  const [t, setT] = useState<number | null>(null); const { play, playing, stop } = usePlay((v) => { setT(v); setN(Math.max(1, Math.ceil(v))); });
  const Q = toP(q); const S = partialSums(a, Q, n); const c = q.r > 0 || q.deg === 0 ? sumCentre(a, Q) : a; const poly = polygonOf(q);
  const conv = q.r < 1; const Sn = S[n];
  const all = partialSums(a, Q, 24); const reach = conv || near(q.r, 1) ? Math.max(...all.map(abs)) : Math.max(...S.map(abs));
  const R = useGlide(held ?? clamp(reach * 1.18, 1.8, 60));
  const frac = playing && t !== null ? t - Math.floor(t) || 1 : 1;
  const closed = abs(Sn) < 1e-9 * Math.max(1, abs(a)) && n > 1; const isOne = near(q.r, 1) && q.deg === 0;
  const change = (v: Polar) => { stop(); setQ(v); };
  return (
    <Sim embed={embed} name="ComplexSumPath" title="סכום סדרה הנדסית מרוכבת כמסלול" ask="מניחים את האיברים זה אחרי זה, זנב לראש. לאן מגיע המסלול $S_1,S_2,S_3,\ldots$?"
      stage={
        <Plot x={[-R, R]} label="מסלול הסכומים החלקיים" xName="Re" yName="Im">
          {centre && c && near(q.r, 1) && <Ring at={c} r={dist(c, O)} dash="5 5" />}
          {centre && c && !conv && !isOne && <><Dot at={c} r={5} fill={C.c} hollow /><Label at={c} text="c" fill={C.c} dx={10} /></>}
          {S.slice(1).map((s, i) => { const from = S[i]; const last = i === n - 1; const col = i % 2 ? C.d : C.a; return <Arrow key={i} a={from} b={last ? lerp(from, s, frac) : s} stroke={col} width={2.75} head={10} />; })}
          <Seg a={O} b={lerp(S[n - 1], Sn, frac)} stroke={C.b} width={2} dash="6 5" />
          {conv && c && <><Ring at={c} r={9 / 200 * R} stroke={C.c} width={2} /><Dot at={c} r={5} fill={C.c} /><Label at={c} text="S" fill={C.c} dx={14} dy={-12} size={18} /></>}
          {n > 1 && <Dot at={lerp(S[n - 1], Sn, frac)} r={6} fill={C.b} />}
          {!playing && n > 1 && !closed && !(conv && c && dist(c, Sn) < R * 0.25) && <Label at={Sn} text={`S_{${n}}`} fill={C.b} dx={12} dy={20} size={17} />}
          <Handle at={a} name="a1" label="a_1" color={C.a} onStart={() => setHeld(R)} onEnd={() => setHeld(null)} step={0.25} ldy={20}
            onMove={(z) => { const v = p(clamp(snap(z.x, 0.25), -3, 3), clamp(snap(z.y, 0.25), -3, 3)); if (abs(v) > 0) { stop(); setA(v); } }} />
        </Plot>
      }>
      <Readout lines={[
        `$a_1 = ${cTex(a)}$, $\\;q=${cis(q)}$`,
        isOne ? `$q=1$: אי אפשר להשתמש בנוסחה (מחלקים ב־$0$). כאן פשוט $S_n=n\\,a_1$, ו־$S_{${n}} ${cEq(Sn)}$` : `$S_{${n}}=\\dfrac{a_1(q^{${n}}-1)}{q-1} ${cEq(Sn)}$`,
        conv && c ? `$|q|<1$, לכן המסלול מתכנס: $S=\\dfrac{a_1}{1-q} ${cEq(c)}$. נשאר מרחק $|S-S_{${n}}| \\approx ${fmt(dist(c, Sn), 3)}$.`
          : near(q.r, 1) && !isOne ? `$|q|=1$: אין התכנסות. כל הסכומים על מעגל שמרכזו $c=\\dfrac{a_1}{1-q}$.${poly ? ` המסלול נסגר כל $${poly.k}$ צעדים, כי $q^{${poly.k}}=1$.` : ''}`
            : !isOne ? '$|q|>1$: הצעדים מתארכים והמסלול בורח. $c=\\dfrac{a_1}{1-q}$ הוא רק מרכז הספירלה, לא סכום.' : null,
        closed && `**המסלול נסגר: $S_{${n}}=0$.**`,
      ]} />
      <Controls>
        <Row k="play"><Btn primary onClick={() => { if (playing) stop(); else { const to = Math.max(n, 6); play(0.001, to, 260 * to + 400); } }}>{playing ? 'עצרו' : 'הוסיפו איבר אחר איבר'}</Btn></Row>
        <Slider k="n" label="$n$" value={n} min={1} max={24} onChange={(v) => { stop(); setN(v); }} />
      </Controls>
      <Dial q={q} onChange={change} max={1.4} />
      <Controls>
        <Slider k="r" label="$|q|$" value={q.r} min={0} max={1.4} step={0.05} onChange={(r) => change({ ...q, r })} show={fmt(q.r)} />
        <Slider k="arg" label="$\arg q$" value={q.deg} min={0} max={359} onChange={(deg) => change({ ...q, deg })} show={`${q.deg}^\\circ`} />
        <Row k="presets">{PRESETS.map(([l, v, k]) => <Btn key={l} onClick={() => { change(v); setN(k); }}>{l}</Btn>)}</Row>
        <Check k="centre" label="הראו את המרכז $c=\frac{a_1}{1-q}$" on={centre} set={setCentre} />
      </Controls>
      <Tasks items={[
        { ask: 'סגרו את המסלול בדיוק אחרי **8** צעדים, ולא לפני כן.', ok: poly?.k === 8 && n === 8, why: 'סכום 8 האיברים הוא $0$ כש־$q^8=1$ ו־$q\\neq1$. כדי שהמסלול לא ייסגר קודם, $\\arg q$ הוא $45^\\circ$, $135^\\circ$, $225^\\circ$ או $315^\\circ$. המסלול הוא מתומן (או כוכב).' },
        { ask: 'מצאו $q$ שעבורו הסכום האינסופי הוא בדיוק $2a_1$.', ok: q.r === 0.5 && q.deg === 0, why: '$\\frac{a_1}{1-q}=2a_1$ נותן $1-q=\\frac12$, ולכן $q=\\frac12$. פתרון יחיד, גם במרוכבים.' },
        { ask: 'קבעו $\\arg q=180^\\circ$ ו־$|q|<1$. איפה נמצא $S$ ביחס ל־$a_1$? בדקו לפחות 6 איברים.', ok: q.deg === 180 && conv && q.r > 0 && n >= 6, why: '$q$ ממשי שלילי, ולכן $S=\\frac{a_1}{1+|q|}$: באותו כיוון כמו $a_1$ אבל קצר ממנו. הסכומים קופצים משני צדי $S$ ומתקרבים אליו.' },
      ]} />
    </Sim>
  );
}
