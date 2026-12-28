import { useState } from 'react';
import { C, Label, Plot, Poly, Seg } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim } from '../../../lib/plot/ui';
import { fmt, p } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { FRIENDS, likeness, NOA, tasteReply, type Friend, type TasteGuess } from './02-dot-product.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/vectors/TasteMatch.json';

const wording = bindMoment(wordingData, 'vectors/TasteMatch', ['itai', 'rona', 'tie'], 3);

const IDS = Object.keys(FRIENDS) as Friend[]; const FILMS = ['סרט ראשון', 'סרט שני', 'סרט שלישי'];
const Bar = ({ x, v, fill }: { x: number; v: number; fill: string }) => (v ? <Poly pts={[p(x, 0), p(x + 0.3, 0), p(x + 0.3, v), p(x, v)]} close stroke={fill} width={1} fill={fill} fillOpacity={0.85} /> : <Seg a={p(x, 0)} b={p(x + 0.3, 0)} stroke={fill} width={5} />);
/** Ratings as arrows: the same product 5, and yet not the same direction. */
export default function TasteMatch() {
  const [guess, setGuess] = useState<TasteGuess | ''>(''); const [who, setWho] = useState<Friend>('maya'); const [seen, setSeen] = useState<Friend[]>(['maya']); const f = FRIENDS[who]; const { cos } = likeness(who);
  return (
    <Sim name="TasteMatch" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.15, 3.05]} y={[-2.9, 2.6]} aspect={0.7} axes={false} grid={false} label={`הציונים של נועה ושל ${f.name} לשלושה סרטים`}>
          {[-2, -1, 1, 2].map((v) => <Seg key={v} a={p(-0.15, v)} b={p(3.05, v)} stroke={C.grid} width={1} />)}<Seg a={p(-0.15, 0)} b={p(3.05, 0)} stroke={C.axis} width={1.5} />
          {[0, 1, 2].map((i) => <g key={i}><Bar x={i + 0.15} v={NOA[i]!} fill={C.a} /><Bar x={i + 0.5} v={f.v[i]!} fill={C.b} /><Label at={p(i + 0.475, -2.75)} text={FILMS[i]!} anchor="middle" dx={0} dy={0} size={15} fill={C.muted} /></g>)}
        </Plot></>}>
      <Controls><Row label="משווים את נועה עם">{IDS.map((k) => <Btn key={k} on={k === who} onClick={() => { setWho(k); setSeen((s) => (s.includes(k) ? s : [...s, k])); }}>{FRIENDS[k].name}</Btn>)}</Row></Controls>
      <Live items={[{ text: `נועה $(${NOA.join(',')})$`, tone: C.a }, { text: `${f.name} $(${f.v.join(',')})$`, tone: C.b }, { text: `קוסינוס $${fmt(cos)}$`, strong: true }]} />
      <Reply {...tasteReply(guess, seen.includes('itai') && seen.includes('rona'))} />
      <Found caption={wording.caption} head={wording.headers} rows={IDS.map((k) => ({ key: k, seen: seen.includes(k), now: k === who, cells: [FRIENDS[k].name, `$${likeness(k).dot}$`, `$${fmt(likeness(k).cos)}$`] }))} />
    </Sim>
  );
}
