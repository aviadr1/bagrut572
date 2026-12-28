import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { bone, K_ROWS, load, loadReply, weight, type LoadGuess } from './03-powers-and-parity.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-functions/GiantCube.json';

const wording = bindMoment(wordingData, 'g10-functions/GiantCube', ['same', 'ten', 'hundred'], 4);

const sx = 0.42, sy = 0.36;
/** Moment 1: a cube k times longer. The base it stands on grows by k^2 and what stands on it by k^3. */
export default function GiantCube() {
  const [guess, setGuess] = useState<LoadGuess | ''>(''); const [k, setK] = useState(1); const [far, setFar] = useState(1);
  const go = (v: number) => { setK(v); setFar(Math.max(far, v)); }; const reply = loadReply(guess, far >= 10);
  const at = (x: number, y: number, z: number) => p(x + z * sx, y + z * sy); const lines = Array.from({ length: k - 1 }, (_, i) => i + 1);
  return (
    <Sim name="GiantCube" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-1.5, 15.5]} y={[-1.8, 14.6]} aspect={0.95} axes={false} grid={false} label={`קובייה שצלעה ${k}: בסיס ${bone(k)}, נפח ${weight(k)}`}>
          <Poly pts={[at(0, 0, 0), at(k, 0, 0), at(k, k, 0), at(0, k, 0)]} close stroke={C.a} width={2} fill={C.a} fillOpacity={0.2} />
          <Poly pts={[at(k, 0, 0), at(k, 0, k), at(k, k, k), at(k, k, 0)]} close stroke={C.a} width={2} fill={C.a} fillOpacity={0.35} />
          <Poly pts={[at(0, k, 0), at(k, k, 0), at(k, k, k), at(0, k, k)]} close stroke={C.a} width={2} fill={C.a} fillOpacity={0.1} />
          {lines.map((i) => <g key={i}>
            <Seg a={at(i, 0, 0)} b={at(i, k, 0)} stroke={C.a} width={0.8} /><Seg a={at(0, i, 0)} b={at(k, i, 0)} stroke={C.a} width={0.8} /><Seg a={at(i, k, 0)} b={at(i, k, k)} stroke={C.a} width={0.8} />
            <Seg a={at(0, k, i)} b={at(k, k, i)} stroke={C.a} width={0.8} /><Seg a={at(k, 0, i)} b={at(k, k, i)} stroke={C.a} width={0.8} /><Seg a={at(k, i, 0)} b={at(k, i, k)} stroke={C.a} width={0.8} /></g>)}
          <Poly pts={[at(0, 0, 0), at(k, 0, 0), at(k, 0, k)]} stroke={C.b} width={4} /><Label at={at(k / 2, 0, 0)} text={String(k)} dy={22} anchor="middle" fill={C.b} size={17} />
        </Plot></>}>
      <Controls><Slider label="פי כמה גדלו האורכים" value={k} min={1} max={10} step={1} show={String(k)} onChange={go} /></Controls>
      <Live items={[{ text: `שטח הבסיס פי $${bone(k)}$`, tone: C.b }, { text: `משקל פי $${weight(k)}$`, tone: C.a }, { text: `עומס פי $${load(k)}$`, strong: true }]} />
      <Reply {...reply} />
      <Found caption={wording.caption} head={wording.headers} rows={K_ROWS.map((r) => ({ key: String(r), cells: [`$${r}$`, `$${bone(r)}$`, `$${weight(r)}$`, `$${load(r)}$`], seen: far >= r, now: r === k }))} />
    </Sim>
  );
}
