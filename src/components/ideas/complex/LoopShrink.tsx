import { useState } from 'react';
import { C, Dot, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, p, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { loop, loopReply, POLYS, touches, winding, type LoopGuess } from './06-equations.story';
import { join, passed } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/LoopShrink.json';

const wording = bindMoment(wordingData, 'complex/LoopShrink', ['must', 'slip', 'depends'], 2);

/** The image of a circle of radius R: it cannot stop winding round the origin without passing through it. */
export default function LoopShrink() {
  const [guess, setGuess] = useState<LoopGuess | ''>(''); const [i, setI] = useState(0); const [R, setR] = useState(1.8); const [seen, setSeen] = useState<string[]>([]);
  const f = POLYS[i]!; const pts = loop(f, R); const hit = touches(f, R); const turns = winding(pts);
  const set = (v: number) => { const n = snap(v, 0.05); setSeen((s) => join(s, [...passed([...f.hits], R, n).map((h) => `${f.id}${h}`), ...(n <= 0.4 ? [`${f.id}end`] : [])])); setR(n); };
  return (
    <Sim name="LoopShrink" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-4.8, 7.4]} aspect={0.95} xName="Re" yName="Im" label={`הלולאה ברדיוס ${fmt(R)} ${hit ? 'עוברת בראשית' : `מקיפה את הראשית ${turns} פעמים`}`}>
          <Poly pts={pts} close stroke={hit ? C.b : C.a} width={3} />
          <Dot at={p(0, 0)} r={hit ? 9 : 7} fill={hit ? C.b : C.c} />
        </Plot></>}>
      <Controls>
        <Slider label="הרדיוס $R$" value={R} min={0.2} max={1.8} step={0.05} show={fmt(R)} onChange={set} />
        <Row label="הפולינום">{POLYS.map((q, j) => <Btn key={q.id} on={i === j} onClick={() => { setI(j); setR(1.8); }}>{`$${q.tex}$`}</Btn>)}</Row>
      </Controls>
      <Live items={[{ text: `$R=${fmt(R)}$`, tone: C.a }, { text: hit ? 'החוט עובר דרך העמוד' : `הקפות סביב העמוד: $${turns}$`, tone: hit ? C.b : C.c, strong: true }]} />
      <Reply {...loopReply(guess, POLYS.every((q) => seen.includes(`${q.id}end`)))} />
      <Found caption={wording.caption} head={wording.headers} rows={POLYS.map((q) => ({ key: q.id, seen: q.hits.every((h) => seen.includes(`${q.id}${h}`)), now: q.id === f.id, cells: [`$${q.tex}$`, `$${[...q.hits].reverse().join(',\\ ')}$`] }))} />
    </Sim>
  );
}
