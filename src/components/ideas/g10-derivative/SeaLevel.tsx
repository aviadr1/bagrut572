import { useState } from 'react';
import { C, Dot, Fn, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { islands, land, seaReply, shores, type SeaGuess } from './04-investigation.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/SeaLevel.json';

const wording = bindMoment(wordingData, 'g10-derivative/SeaLevel', ['always', 'heights', 'end'], 2);

const R = 5.06; const N = 253;
const LAND = [p(0, 0), ...Array.from({ length: N + 1 }, (_, i) => p((R * i) / N, Math.max(0, land((R * i) / N)))), p(R, 0)];
const ROWS: { key: string; name: string; at: (k: number) => boolean; k: number }[] = [
  { key: 'low', name: '$k\\lt32$', at: (k) => k < 32, k: 20 }, { key: 'mid', name: '$32\\lt k\\lt37$', at: (k) => k > 32 && k < 37, k: 35 }, { key: 'high', name: '$37\\lt k\\lt64$', at: (k) => k > 37 && k < 64, k: 50 }, { key: 'over', name: '$k\\gt64$', at: (k) => k > 64, k: 66 },
];
/** Places where the ground is exactly at height k. */
function crossings(k: number): number[] { const out: number[] = []; for (const t of [1, 2, 4]) if (land(t) === k) out.push(t); for (let i = 0; i < N; i++) { const a = (R * i) / N, b = (R * (i + 1)) / N; if ((land(a) - k) * (land(b) - k) < 0 && !out.some((t) => Math.abs(t - a) < 0.05)) out.push((a + b) / 2); } return out; }
export default function SeaLevel() {
  const [guess, setGuess] = useState<SeaGuess | ''>(''); const [k, setK] = useState(20); const [top, setTop] = useState(20); const n = shores(k);
  return (
    <Sim name="SeaLevel" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.5, 5.6]} y={[0, 74]} aspect={0.7} axes={false} grid={false} label={`שתי גבעות, והמים בגובה ${k} מטר: ${n} קווי חוף`}>
          <Poly pts={LAND} close stroke={C.a} fill={C.a} fillOpacity={0.25} width={2} />
          <Poly pts={[p(-0.5, 0), p(5.6, 0), p(5.6, k), p(-0.5, k)]} close stroke="none" fill={C.c} fillOpacity={0.32} width={0} />
          <Fn f={land} from={0} to={R} stroke={C.a} width={2.5} /><Seg a={p(-0.5, k)} b={p(5.6, k)} stroke={C.c} width={2} />
          {crossings(k).map((x) => <Dot key={x} at={p(x, k)} r={6} fill={C.b} />)}
        </Plot></>}>
      <Controls><Slider label="גובה המים $k$" value={k} min={10} max={70} step={1} show={`${k}`} onChange={(v) => { setK(v); setTop((t) => Math.max(t, v)); }} /></Controls>
      <Live items={[{ text: `קווי חוף $${n}$`, tone: C.b, strong: true }, { text: `איים $${islands(k)}$` }]} />
      <Reply {...seaReply(guess, top > 64)} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map((r) => ({ key: r.key, seen: top >= r.k || r.at(k), now: r.at(k), cells: [r.name, `$${shores(r.k)}$`] }))} />
    </Sim>
  );
}
