import { useState } from 'react';
import { C, Fn, Plot } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt } from '../../../lib/plot/math';
import { Guess, Live, Reply } from '../Story';
import { heard, left, noise, quietReply, type QuietGuess } from './04-transformations.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/QuietNoise.json';

const wording = bindMoment(wordingData, 'g10-functions/QuietNoise', ['weak', 'flip', 'mirror'], 0);

/** Moment 2: noise plus a times the same noise. Silence at a = -1, and only without a delay. */
export default function QuietNoise() {
  const [guess, setGuess] = useState<QuietGuess | ''>(''); const [a, setA] = useState(0); const [late, setLate] = useState(0); const [met, setMet] = useState(false);
  const go = (na: number, nl: number) => { setA(na); setLate(nl); if (na === -1 && nl === 0) setMet(true); }; const rest = left(a, late); const reply = quietReply(guess, met);
  return (
    <Sim name="QuietNoise" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[0, 13]} y={[-4, 4]} aspect={0.62} grid={false} xName="t" yName="" label={`הרעש אחרי ההוספה: ${rest} אחוזים מהגובה המקורי`}>
          <Fn f={noise} stroke={C.muted} width={1.75} /><Fn f={(t) => a * noise(t - late)} stroke={C.b} width={2} dash="5 5" /><Fn f={(t) => heard(t, a, late)} stroke={C.a} width={4} />
        </Plot></>}>
      <Controls>
        <Slider label="המקדם $a$ של האוזניות" value={a} min={-2} max={1} step={0.25} show={fmt(a)} onChange={(v) => go(v, late)} />
        <Slider label="איחור של האוזניות" value={late} min={0} max={1} step={0.1} show={fmt(late)} onChange={(v) => go(a, v)} />
      </Controls>
      <Live items={[{ text: `נשאר בערך $${rest}\\%$ מגובה הרעש`, tone: C.a, strong: true }]} />
      <Reply {...reply} />
    </Sim>
  );
}
