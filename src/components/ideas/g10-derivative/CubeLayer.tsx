import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { bars, corner, CUBES, cubeReply, EDGE as S, layers, more, type CubeGuess } from './02-rules.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/CubeLayer.json';

const wording = bindMoment(wordingData, 'g10-derivative/CubeLayer', ['tiny', 'ten', 'thirty'], 3);

/** Box corner to the page: x to the right, y up, z away from us. */
const at = (x: number, y: number, z: number) => p(x + 0.5 * z, y + 0.4 * z);
const front = (x: number, y: number, z: number, w: number, h: number) => [at(x, y, z), at(x + w, y, z), at(x + w, y + h, z), at(x, y + h, z)];
const top = (x: number, y: number, z: number, w: number, d: number) => [at(x, y, z), at(x + w, y, z), at(x + w, y, z + d), at(x, y, z + d)];
const side = (x: number, y: number, z: number, h: number, d: number) => [at(x, y, z), at(x, y + h, z), at(x, y + h, z + d), at(x, y, z + d)];
/** A cube whose edge grows by h, drawn with the three new layers pulled a little away from it. */
export default function CubeLayer() {
  const [guess, setGuess] = useState<CubeGuess | ''>(''); const [h, setH] = useState(2); const [low, setLow] = useState(2); const g = 1.3;
  const slab = (key: string, faces: ReturnType<typeof front>[], color: string) => faces.map((f, i) => <Poly key={key + i} pts={f} close stroke={color} fill={color} fillOpacity={[0.32, 0.5, 0.22][i]} width={1.25} />);
  return (
    <Sim name="CubeLayer" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-3, 21]} y={[-3, 20]} aspect={0.92} axes={false} grid={false} label={`קובייה שצלעה 10 ושלוש שכבות בעובי ${fmt(h)}, מלפנים, מימין ומלמעלה`}>
          <Poly pts={front(0, 0, 0, S, S)} close stroke={C.a} fill={C.a} fillOpacity={0.14} /><Poly pts={top(0, S, 0, S, S)} close stroke={C.a} fill={C.a} fillOpacity={0.22} /><Poly pts={side(S, 0, 0, S, S)} close stroke={C.a} fill={C.a} fillOpacity={0.3} />
          {slab('t', [front(0, S + g, 0, S, h), top(0, S + g + h, 0, S, S), side(S, S + g, 0, h, S)], C.b)}
          {slab('r', [front(S + g, 0, 0, h, S), top(S + g, S, 0, h, S), side(S + g + h, 0, 0, S, S)], C.c)}
          <Label at={at(S / 2, S / 2, 0)} text="1000" anchor="middle" dx={0} dy={5} />
          <Label at={at(S / 2, 0, 0)} text="10" anchor="middle" dx={0} dy={20} />
        </Plot></>}>
      <Controls><Slider label="התוספת לצלע $h$" value={h} min={0.1} max={2} step={0.1} show={fmt(h)} onChange={(v) => { const s = snap(v, 0.1); setH(s); setLow((l) => Math.min(l, s)); }} /></Controls>
      <Live items={[{ text: `שלוש שכבות $${fmt(layers(h))}$`, tone: C.b, strong: true }, { text: `מוטות $${fmt(bars(h))}$` }, { text: `פינה $${fmt(corner(h), 3)}$` }]} />
      <Reply {...cubeReply(guess, low <= 0.1)} />
      <Found caption={wording.caption} head={wording.headers} rows={CUBES.map((s) => ({ key: String(s), seen: low <= s, now: h === s, cells: [`$${s}$`, `$${fmt(more(s), 3)}$`, `$${fmt(more(s) / s)}$`] }))} />
    </Sim>
  );
}
