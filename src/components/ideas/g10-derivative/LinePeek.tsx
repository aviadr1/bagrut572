import { useState } from 'react';
import { C, Dot, Fn, Label, Plot, Seg } from '../../../lib/plot/Plot';
import { Pick, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { cube, guide, peekReply, PEEKS, type PeekGuess } from './03-tangent.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-derivative/LinePeek.json';

const wording = bindMoment(wordingData, 'g10-derivative/LinePeek', ['two', 'six', 'eight'], 3);

/** The cube curve and its tangent at 1; the window shrinks with the distance that is asked about. */
export default function LinePeek() {
  const [guess, setGuess] = useState<PeekGuess | ''>(''); const [id, setId] = useState('1.5'); const [seen, see] = useSeen<number>([1.5]); const x = Number(id), h = x - 1;
  return (
    <Sim name="LinePeek" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[1 - 0.5 * h, 1 + 1.4 * h]} y={[1 - 2.2 * h, 1 + 6.8 * h]} aspect={0.8} axes={false} grid={false} label={`הגרף של x בשלישית והמשיק ב־1, בחלון סביב 1 עד ${fmt(x)}`}>
          <Seg a={p(x, 1)} b={p(x, cube(x))} stroke={C.muted} width={1.5} dash="4 4" /><Seg a={p(1, 1)} b={p(x, 1)} stroke={C.muted} width={1.5} dash="4 4" />
          <Seg a={p(1 - 0.5 * h, guide(1 - 0.5 * h))} b={p(1 + 1.4 * h, guide(1 + 1.4 * h))} stroke={C.b} width={2.25} /><Fn f={cube} stroke={C.a} />
          <Dot at={p(1, 1)} r={6} fill={C.c} /><Dot at={p(x, cube(x))} r={5.5} fill={C.a} /><Dot at={p(x, guide(x))} r={5.5} fill={C.b} />
          <Label at={p(1, 1)} text="(1,1)" dx={-6} dy={24} /><Label at={p(x, 1)} text={fmt(x)} dx={0} dy={20} anchor="middle" />
        </Plot></>}>
      <Pick label="המקום $x$:" value={id} onChange={(v) => { setId(v); see(Number(v)); }} options={PEEKS.map((s) => [String(s), `$${s}$`] as const)} />
      <Live items={[{ text: `הגרף $${fmt(cube(x), 4)}$`, tone: C.a }, { text: `הישר $${fmt(guide(x), 4)}$`, tone: C.b, strong: true }]} />
      <Reply {...peekReply(guess, seen.includes(1.02))} />
      <Found caption={wording.caption} head={wording.headers} rows={PEEKS.map((s) => ({ key: String(s), seen: seen.includes(s), now: s === x, cells: [`$${s}$`, `$${fmt(cube(s), 4)}$`, `$${fmt(cube(s) - guide(s), 4)}$`] }))} />
    </Sim>
  );
}
