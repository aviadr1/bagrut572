import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Pick, Sim } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { KINDS, kidReply, left, stays, type KidGuess, type Known } from './03-conditional.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-probability/TwoKids.json';

const wording = bindMoment(wordingData, 'g10-probability/TwoKids', ['half', 'third', 'quarter'], 3);

const kid = (girl: boolean) => (girl ? 'בת' : 'בן'), OPTIONS = [['all', 'כל המשפחות'], ['older', 'הבכורה בת'], ['any', 'לפחות בת אחת']] as const;
/** Four equal kinds of families. A condition sends some of them away, and the chance is counted among those who stay. */
export default function TwoKids() {
  const [guess, setGuess] = useState<KidGuess | ''>(''); const [k, setK] = useState<Known>('all'); const [seen, see] = useSeen<Known>(['all']);
  const n = left(k);
  return (
    <Sim name="TwoKids" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} options={wording.options} value={guess} onChange={setGuess} />
        <Plot x={[0, 12]} y={[0, 4.6]} aspect={0.4} axes={false} grid={false} label={`נשארו ${n} סוגים מתוך 4`}>
          {KINDS.map((f, i) => { const x = 9 - 3 * i, on = stays(k, f), two = f[0] && f[1], tone = !on ? C.muted : two ? C.b : C.a; return <g key={i} opacity={on ? 1 : 0.35}>
            <Poly close pts={[p(x + 0.2, 0.3), p(x + 2.8, 0.3), p(x + 2.8, 4.3), p(x + 0.2, 4.3)]} stroke={tone} fill={tone} fillOpacity={on ? 0.22 : 0} width={on ? 2 : 1.25} dash={on ? undefined : '5 4'} />
            <Label at={p(x + 1.5, 3.2)} text={kid(f[0])} anchor="middle" dx={0} dy={5} fill={on ? C.fg : C.muted} size={18} /><Label at={p(x + 1.5, 1.4)} text={kid(f[1])} anchor="middle" dx={0} dy={5} fill={on ? C.fg : C.muted} size={18} /></g>; })}
        </Plot></>}>
      <Controls><Pick label="מי נשאר" options={OPTIONS} value={k} onChange={(v) => { setK(v); see(v); }} /></Controls>
      <Live items={[{ text: 'למעלה הילד הבכור, למטה הצעיר' }, { text: `נשארו: $${n}$ סוגים`, strong: true }]} />
      <Reply {...kidReply(guess, seen.includes('any'))} />
      <Found caption={wording.caption} head={wording.headers} rows={OPTIONS.map(([o, t]) => ({ key: o, cells: [t, `$${left(o)}$`, `$\\frac1${left(o)}$`], seen: seen.includes(o) && (o !== 'all' || guess !== ''), now: o === k }))} />
    </Sim>
  );
}
