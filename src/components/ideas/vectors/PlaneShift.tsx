import { useState } from 'react';
import { Arrow, C, Dot, Label, Poly, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, v3, type V3 } from '../../../lib/plot/math';
import { corner3, Scene, useView } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { useStops } from './moment';
import { depth, NORMAL, shiftReply, SHIFTS, type ShiftGuess } from './03-lines-and-planes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/PlaneShift.json';

const wording = bindMoment(wordingData, 'vectors/PlaneShift', ['tilt', 'move', 'both'], 3);

const N = v3.mul(NORMAL, 1 / v3.len(NORMAL)); const E1 = v3.mul([-1, 2, 0], 1 / Math.sqrt(5)); const E2 = v3.cross(N, E1); const foot = (k: number): V3 => v3.mul(N, k / 3);
const patch = (k: number) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => v3.add(foot(k), v3.add(v3.mul(E1, i * 2), v3.mul(E2, j * 2))));
/** 2x + y + 2z = k: changing k slides the plane along its normal. */
export default function PlaneShift() {
  const [guess, setGuess] = useState<ShiftGuess | ''>(''); const { v: k, move, seen, has } = useStops(4, SHIFTS); const [view, setView] = useView(-62, 14); const o: V3 = [0, 0, 0]; const c = foot(k);
  return (
    <Sim name="PlaneShift" title={wording.title} ask={wording.instructions.replace('{{value}}', () => String(k))}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={4.2} view={view} setView={setView} centre={[0.7, 0.4, 1]} label={`המישור 2x+y+2z=${k}, במרחק ${fmt(depth(k))} מהראשית`} aspect={0.85}>{(pr) => <>
          {(['x', 'y', 'z'] as const).map((l, i) => { const e: V3 = [0, 0, 0]; e[i] = 3.4; return <g key={l}><Arrow a={pr(o)} b={pr(e)} stroke={C.axis} width={1.5} head={7} /><Label at={pr(e)} text={l} dx={6} dy={-4} fill={C.muted} /></g>; })}
          {k !== 4 && <Poly pts={patch(4).map(pr)} close stroke={C.muted} width={1.5} dash="6 5" />}
          <Poly pts={patch(k).map(pr)} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.2} />
          {k !== 0 && <Seg a={pr(o)} b={pr(c)} stroke={C.b} width={2.5} dash="5 4" />}
          <Poly pts={corner3(c, N, E1, 0.35).map(pr)} stroke={C.c} width={2} /><Arrow a={pr(c)} b={pr(v3.add(c, v3.mul(N, 1.6)))} stroke={C.c} width={4} /><Label at={pr(v3.add(c, v3.mul(N, 1.6)))} text="\u{n}" fill={C.c} dx={9} dy={-6} size={19} /><Dot at={pr(o)} r={4.5} fill={C.fg} />
        </>}</Scene></>}>
      <Controls><Slider label="המספר בצד ימין" value={k} min={-2} max={8} step={1} show={String(k)} onChange={move} /></Controls>
      <Live items={[{ text: 'מאונך למישור: $(2,1,2)$', tone: C.c, strong: true }, { text: `מרחק מהראשית $${fmt(depth(k))}$`, tone: C.b }]} />
      <Reply {...shiftReply(guess, has(8))} />
      <Found caption={wording.caption} head={wording.headers} rows={SHIFTS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === k, cells: [`$${s}$`, `$${fmt(depth(s))}$`, '$(2,1,2)$'] }))} />
    </Sim>
  );
}
