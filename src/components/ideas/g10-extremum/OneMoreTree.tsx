import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Controls, Sim, Slider } from '../../../lib/plot/ui';
import { p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { brings, each, ROWS, takes, total, treeReply, trees, type TreeGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-extremum/OneMoreTree.json';

const wording = bindMoment(wordingData, 'g10-extremum/OneMoreTree', ['none', 'ten', 'many'], 3);

const box = (x: number, y: number, w: number, h: number) => [p(x, y), p(x + w, y), p(x + w, y + h), p(x, y + h)];
/** The yield of an orchard as a rectangle. One more tree adds a strip on the right and cuts a strip from the top. */
export default function OneMoreTree() {
  const [guess, setGuess] = useState<TreeGuess | ''>(''); const [x, setX] = useState(0); const [seen, see] = useSeen<number>([0]);
  const n = trees(x), h = each(x), gain = brings(x), loss = takes(x);
  return (
    <Sim name="OneMoreTree" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-5, 34]} y={[-9, 66]} aspect={0.85} axes={false} grid={false} label={`מלבן: ${n} עצים, ${h} קילוגרם לעץ`}>
          <Poly pts={box(0, 0, n, h)} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={0.18} />
          <Poly pts={box(0, h - 2, n, 2)} close stroke={C.d} width={1.5} fill={C.d} fillOpacity={0.6} />
          <Poly pts={box(n, 0, 1, gain)} close stroke={C.c} width={1.5} fill={C.c} fillOpacity={0.5} />
          <Label at={p(n / 2, 0)} text={String(n)} dx={0} dy={21} anchor="middle" size={17} />
          <Label at={p(0, h / 2)} text={String(h)} dx={-8} dy={5} anchor="end" size={17} />
        </Plot></>}>
      <Controls><Slider label="כמה עצים הוספנו" value={x} min={0} max={20} onChange={(v) => { setX(v); see(v); }} /></Controls>
      <Live items={[{ text: `סך הכול $${total(x)}$ ק״ג`, tone: C.a, strong: true }, { text: `עוד עץ יביא $${gain}$`, tone: C.c }, { text: `וייקח $${loss}$`, tone: C.d }]} />
      <Reply {...treeReply(guess, seen.some((v) => v >= 20))} />
      <Found caption={wording.caption} head={wording.headers} rows={ROWS.map((r) => ({ key: String(r), seen: seen.includes(r), now: r === x, cells: [`$${r}$`, `$${each(r)}$`, `$${total(r)}$`] }))} />
    </Sim>
  );
}
