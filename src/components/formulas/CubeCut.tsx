import { useState } from 'react';
import { C, Dot, Poly } from '../../lib/plot/Plot';
import { Controls, Readout, Sim, Slider } from '../../lib/plot/ui';
import { Scene, Solid, useView } from '../../lib/plot/Scene';
import { v3, type V3 } from '../../lib/plot/math';

const O: V3 = [0, 0, 0];
/** The three faces of the unit cube that miss the corner O; each one is the base of a pyramid with apex O. */
const PARTS: { base: V3[]; away: V3; color: string }[] = [
  { base: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], away: [1, 0, 0], color: C.a },
  { base: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], away: [0, 1, 0], color: C.b },
  { base: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], away: [0, 0, 1], color: C.c },
];
const FACES = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];

/** A cube that comes apart into three congruent pyramids. */
export default function CubeCut() {
  const [gap, setGap] = useState(0.35); const [view, setView] = useView(-28, 22);
  return (
    <Sim name="CubeCut" title="קובייה משלוש פירמידות" ask="הזיזו את המחוון וסובבו את הציור. לאיזה קודקוד מגיעות שלוש הפירמידות?"
      stage={<Scene half={1.5} centre={[0.5 + gap / 3, 0.5 + gap / 3, 0.5 + gap / 3]} view={view} setView={setView} label="קובייה שמתפרקת לשלוש פירמידות זהות">{(pr) => <>
        {PARTS.map(({ base, away, color }, i) => {
          const verts = [O, ...base].map((v) => v3.add(v, v3.mul(away, gap)));
          return <g key={i}><Poly pts={verts.slice(1).map(pr)} close stroke="none" width={0} fill={color} fillOpacity={0.3} /><Solid verts={verts} faces={FACES} view={view} pr={pr} fill={color} /><Dot at={pr(verts[0])} r={5} fill={C.d} /></g>;
        })}
      </>}</Scene>}>
      <Readout lines={['לכל פירמידה בסיס שהוא פאה של הקובייה, וגובה שהוא מקצוע שלה.', '$3\\cdot V=S\\cdot h$, ולכן $V=\\dfrac{S\\cdot h}3$.']} />
      <Controls><Slider label="ההפרדה" value={gap} min={0} max={0.8} step={0.05} show={`${Math.round(gap * 125)}\\%`} onChange={setGap} /></Controls>
    </Sim>
  );
}
