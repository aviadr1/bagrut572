import { useState } from 'react';
import { C, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { clamp } from '../../../lib/plot/math';
import { Scene, useView } from '../../../lib/plot/Scene';
import { Guess, Live, Reply } from '../Story';
import { crossOnPaper, RODS, rodReply, type RodGuess } from './topic.story';

/** Two rods that cross in the picture and never touch in space. */
export default function CrossingRods() {
  const [guess, setGuess] = useState<RodGuess | ''>(''); const [view, setView] = useView(-35, 60); const [apart, setApart] = useState(false); const cross = crossOnPaper(view.yaw, view.pitch);
  const look = (v: { yaw: number; pitch: number }) => { const n = { yaw: v.yaw, pitch: clamp(v.pitch, 0, 90) }; setView(n); if (!crossOnPaper(n.yaw, n.pitch)) setApart(true); };
  return (
    <Sim name="CrossingRods" title="שני מוטות ישרים במרחב" ask="שני מוטות, וציור אחד שלהם."
      stage={<>
        <Guess ask="בציור המוטות נחתכים. האם הם נוגעים זה בזה?" value={guess} onChange={setGuess} options={[['yes', 'כן'], ['no', 'לא'], ['unknown', 'אי אפשר לדעת']]} />
        <Scene half={3.1} view={view} setView={look} label={`שני מוטות, ${cross ? 'נחתכים' : 'לא נחתכים'} בציור`} aspect={0.8}>{(pr) => <>
          <Seg a={pr(RODS[0]![0])} b={pr(RODS[0]![1])} stroke={C.a} width={9} /><Seg a={pr(RODS[1]![0])} b={pr(RODS[1]![1])} stroke={C.b} width={9} />
        </>}</Scene></>}>
      <Controls><Slider label="גובה המבט" value={Math.round(view.pitch)} min={0} max={90} step={5} show={`${Math.round(view.pitch)}^\\circ`} onChange={(v) => look({ yaw: view.yaw, pitch: v })} /></Controls>
      <Live items={[{ text: cross ? 'בציור: נחתכים' : 'בציור: לא נחתכים', strong: true }, { text: view.pitch > 80 ? 'מבט מלמעלה' : view.pitch < 10 ? 'מבט מהצד' : 'מבט אלכסוני' }]} />
      <Reply {...rodReply(guess, apart)} />
    </Sim>
  );
}
