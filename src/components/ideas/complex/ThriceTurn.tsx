import { useState } from 'react';
import { Arc, Arrow, C, Handle, Label, Plot, Ring } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { argDeg, fmt, mod, p, snap, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { countReply, THIRDS, type CountGuess } from './05-roots.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/ThriceTurn.json';

const wording = bindMoment(wordingData, 'complex/ThriceTurn', ['one', 'three', 'many'], 2);

/** Three equal turns that end where they began. */
export default function ThriceTurn() {
  const [guess, setGuess] = useState<CountGuess | ''>(''); const [deg, setDeg] = useState(50); const [found, setFound] = useState<number[]>([]);
  const set = (v: number) => { const d = snap(mod(v, 360), 5) % 360; setDeg(d); if ((THIRDS as readonly number[]).includes(d)) setFound((f) => join(f, [d])); };
  const hit = (3 * deg) % 360 === 0; const tones = [C.a, C.c, C.b];
  return (
    <Sim name="ThriceTurn" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.55, 1.55]} aspect={0.94} axes={false} grid={false} label={`שלושה סיבובים של ${deg} מעלות, ביחד ${3 * deg}`}>
          <Ring at={p(0, 0)} r={1} /><Arrow a={p(0, 0)} b={p(1.22, 0)} stroke={hit ? C.b : C.muted} width={hit ? 4 : 2} dash={hit ? undefined : '5 4'} />
          {[0, 1, 2].map((k) => <Arc key={k} at={p(0, 0)} rpx={30 + 17 * k} a={k * deg} b={(k + 1) * deg} stroke={tones[k]} width={3} />)}
          {[3, 2, 1].map((k) => <Arrow key={k} a={p(0, 0)} b={toP({ r: 1, deg: k * deg })} stroke={tones[k - 1]} width={k === 3 ? 4 : 2.5} />)}
          <Label at={p(1.22, 0)} text="1" dx={7} dy={6} />
          {!hit && [2, 3].map((k) => <Label key={k} at={toP({ r: k === 2 ? 1.15 : 1.38, deg: k * deg })} text={String(k)} anchor="middle" dx={0} dy={6} fill={tones[k - 1]} />)}
          <Handle at={toP({ r: 1, deg })} name="הסיבוב הראשון" color={C.a} valueText={`${deg} מעלות, ביחד ${3 * deg}`} onMove={(z) => { const d = argDeg(z); if (d !== null) set(d); }} onArrow={(dx, dy) => set(deg + 5 * (dy - dx))} />
        </Plot></>}>
      <Controls><Slider label="הזווית בכל סיבוב" value={deg} min={0} max={355} step={5} show={`${deg}^\\circ`} onChange={set} /></Controls>
      <Live items={[{ text: `ביחד $3\\cdot${deg}^\\circ=${3 * deg}^\\circ$`, tone: C.b, strong: true }, { text: hit ? 'חזרנו להתחלה' : `סיבובים שלמים $${fmt((3 * deg) / 360)}$` }]} />
      <Reply {...countReply(guess, found.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={THIRDS.map((d, k) => ({ key: String(d), seen: found.includes(d), now: d === deg, cells: [`$${k}$`, `$${d}^\\circ$`] }))} />
    </Sim>
  );
}
