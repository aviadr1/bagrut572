import { useState } from 'react';
import { C, Dot, Handle, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp, cTex, p } from '../../../lib/plot/math';
import { Found, Guess, Reply } from '../Story';
import { FIRST, isPair, pairReply, prodOf, sumOf, type PairGuess } from './06-equations.story';

/** One solution is 2+3i. Where must the other be for the coefficients to be real? */
export default function PairSearch() {
  const [guess, setGuess] = useState<PairGuess | ''>(''); const [w, setW] = useState(p(-1, 1)); const [found, setFound] = useState(false); const s = sumOf(w); const q = prodOf(w); const ok = isPair(w);
  const move = (x: number, y: number) => { const v = p(clamp(Math.round(x), -4, 4) || 0, clamp(Math.round(y), -4, 4) || 0); setW(v); if (isPair(v)) setFound(true); };
  const yes = (v: { y: number }) => (v.y === 0 ? 'כן' : 'לא');
  return (
    <Sim name="PairSearch" title="הפתרון השני" ask="$z_1=2+3i$ קבוע. גררו את $z_2$."
      stage={<>
        <Guess ask="המשוואה $z^2-Sz+P=0$ פתורה על ידי $z_1$ ו־$z_2$. איפה $z_2$, אם $S$ ו־$P$ ממשיים?" value={guess} onChange={setGuess} options={[['any', 'בכל מקום'], ['mirror', '$2-3i$'], ['minus', '$-2-3i$']]} />
        <Plot x={[-5, 5]} aspect={0.95} xName="Re" yName="Im" label={`הפתרון הראשון 2+3i והשני ${cTex(w)}`}>
          {ok && <Seg a={FIRST} b={w} stroke={C.b} width={2.5} dash="6 5" />}
          <Dot at={FIRST} r={7} fill={C.b} /><Label at={FIRST} text="z_1" fill={C.b} size={18} />
          <Handle at={w} name="הפתרון השני" label="z_2" ldy={w.y < 0 ? 22 : -12} color={ok ? C.b : C.a} valueText={cTex(w)} onMove={(z) => move(z.x, z.y)} onArrow={(dx, dy) => move(w.x + dx, w.y + dy)} />
        </Plot></>}>
      <Controls>
        <Slider label="החלק הממשי של $z_2$" value={w.x} min={-4} max={4} onChange={(v) => move(v, w.y)} />
        <Slider label="החלק המדומה של $z_2$" value={w.y} min={-4} max={4} onChange={(v) => move(w.x, v)} />
      </Controls>
      <Reply {...pairReply(guess, found)} />
      <Found caption="הסכום והמכפלה של שני הפתרונות" head={['', 'הערך', 'ממשי?']} rows={[{ key: 's', seen: true, cells: ['הסכום $S$', `$${cTex(s)}$`, yes(s)] }, { key: 'p', seen: true, cells: ['המכפלה $P$', `$${cTex(q)}$`, yes(q)] }]} />
    </Sim>
  );
}
