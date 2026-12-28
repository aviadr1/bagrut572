import { useState } from 'react';
import { C, Dot, Label, Seg } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { fmt, type V3 } from '../../../lib/plot/math';
import { Scene, useView } from '../../../lib/plot/Scene';
import { Guess, Live, Reply } from '../Story';
import { gapReply, rod, UP, type GapGuess } from './05-distances.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/RouteGap.json';

const wording = bindMoment(wordingData, 'vectors/RouteGap', ['zero', 'three', 'depends'], 0);

/** A segment between two routes: its horizontal part can shrink to 0, its vertical part cannot change. */
export default function RouteGap() {
  const [guess, setGuess] = useState<GapGuess | ''>(''); const [a, setA] = useState(4); const [b, setB] = useState(-3); const [done, setDone] = useState(false); const [view, setView] = useView(-30, 38);
  const P: V3 = [a, 0, 0]; const Q: V3 = [0, b, UP]; const under: V3 = [0, b, 0]; const mark = (x: number, y: number) => { if (!x && !y) setDone(true); };
  return (
    <Sim name="RouteGap" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question.replace('{{value}}', () => String(fmt(rod(4, -3), 0)))} value={guess} onChange={setGuess} options={wording.options} />
        <Scene half={5} view={view} setView={setView} centre={[0, 0, 1.4]} label={`קטע באורך ${fmt(rod(a, b), 0)} מטר בין שני נתיבים`} aspect={0.8}>{(pr) => <>
          <Seg a={pr([-4.8, 0, 0])} b={pr([4.8, 0, 0])} stroke={C.a} width={3} /><Seg a={pr([0, -4.8, UP])} b={pr([0, 4.8, UP])} stroke={C.b} width={3} />
          <Seg a={pr(P)} b={pr(under)} stroke={C.muted} width={2} dash="5 5" /><Seg a={pr(under)} b={pr(Q)} stroke={C.c} width={5} /><Seg a={pr(P)} b={pr(Q)} stroke={C.d} width={3} />
          <Dot at={pr(P)} r={7} fill={C.a} /><Dot at={pr(Q)} r={7} fill={C.b} /><Label at={pr(P)} text="P" dx={9} dy={20} fill={C.a} size={19} /><Label at={pr(Q)} text="Q" anchor="end" dx={-12} dy={-6} fill={C.b} size={19} />
        </>}</Scene></>}>
      <Controls>
        <Slider label="$P$ לאורך הנתיב הראשון" value={a} min={-4} max={4} step={1} show={fmt(a * 100)} onChange={(v) => { setA(v); mark(v, b); }} />
        <Slider label="$Q$ לאורך הנתיב השני" value={b} min={-4} max={4} step={1} show={fmt(b * 100)} onChange={(v) => { setB(v); mark(a, v); }} />
      </Controls>
      <Live items={[{ text: `אורך $PQ$: $${fmt(rod(a, b), 0)}$`, tone: C.d }, { text: `חלק אופקי $${fmt(100 * Math.hypot(a, b), 0)}$` }, { text: 'חלק אנכי $300$', tone: C.c, strong: true }]} />
      <Reply {...gapReply(guess, done)} />
    </Sim>
  );
}
