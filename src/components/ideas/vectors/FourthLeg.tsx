import { useState } from 'react';
import { C, Dot, Label, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, near, snap, type V3 } from '../../../lib/plot/math';
import { Scene, useView } from '../../../lib/plot/Scene';
import { Found, Guess, Live, Reply } from '../Story';
import { FLOORS, legReply, needed, type LegGuess } from './03-lines-and-planes.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/FourthLeg.json';

const wording = bindMoment(wordingData, 'vectors/FourthLeg', ['every', 'one', 'none'], 2);

const AT = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]] as const; const NAMES = ['A', 'B', 'C', 'D'];
/** A board on posts: three always touch, the fourth touches at one height only. */
export default function FourthLeg() {
  const [guess, setGuess] = useState<LegGuess | ''>(''); const [i, setI] = useState(0); const [h, setH] = useState(0.6); const [found, setFound] = useState<number[]>([]); const [view, setView] = useView(-22, 16);
  const need = needed(FLOORS[i]!); const gap = snap(need - h, 0.01); const heights = [...FLOORS[i]!, h]; const at = (k: number, z: number): V3 => [AT[k]![0], AT[k]![1], z];
  const board = [...FLOORS[i]!, need].map((z, k) => at(k, z));
  const lift = (v: number) => { setH(v); if (near(v, need)) setFound((s) => (s.includes(i) ? s : [...s, i])); };
  const next = () => { setI((i + 1) % FLOORS.length); setH(0.4); };
  return (
    <Sim name="FourthLeg" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={3} view={view} setView={setView} centre={[0, 0, 1]} label={`לוח על שלושה עמודים, העמוד הרביעי בגובה ${fmt(h)} והרווח ${fmt(gap)}`} aspect={0.78}>{(pr) => <>
          <Poly pts={AT.map((_, k) => pr(at(k, 0)))} close stroke={C.muted} width={1} />
          {heights.map((z, k) => <Seg key={k} a={pr(at(k, 0))} b={pr(at(k, z))} stroke={k === 3 ? C.b : C.c} width={8} />)}
          <Poly pts={board.map(pr)} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.22} />
          {gap !== 0 && <Seg a={pr(at(3, h))} b={pr(at(3, need))} stroke={C.d} width={3} dash="4 5" />}
          {heights.map((z, k) => (k < 3 || gap === 0) && <Dot key={k} at={pr(at(k, z))} r={6} fill={C.e} />)}
          {NAMES.map((n, k) => <Label key={n} at={pr(at(k, 0))} text={n} anchor="middle" dx={0} dy={22} fill={k === 3 ? C.b : C.c} size={18} />)}
        </>}</Scene></>}>
      <Controls><Slider label="הגובה של $D$" value={h} min={0.2} max={2.6} step={0.2} show={fmt(h)} onChange={(v) => lift(snap(v, 0.2))} /><Row><Btn onClick={next}>רצפה אחרת</Btn></Row></Controls>
      <Live items={[{ text: 'שלושה עמודים נוגעים', tone: C.c }, { text: gap > 0 ? `חסרים ל־$D$ $${fmt(gap)}$` : gap < 0 ? `$D$ גבוה מדי ב־$${fmt(-gap)}$` : 'גם $D$ נוגע. הרווח $0$', tone: C.b, strong: true }]} />
      <Reply {...legReply(guess, found.length > 0)} />
      <Found caption={wording.caption} head={wording.headers} rows={FLOORS.map((f, k) => ({ key: String(k), seen: found.includes(k), now: k === i, cells: [`$${f.join(',\\ ')}$`, `$${fmt(needed(f))}$`] }))} />
    </Sim>
  );
}
