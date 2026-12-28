import { useState } from 'react';
import { C, Label, Plot, Poly } from '../../../lib/plot/Plot';
import { Btn, Controls, Readout, Row, Sim } from '../../../lib/plot/ui';
import { cTex, p } from '../../../lib/plot/math';
import { Found, Guess, Reply } from '../Story';
import { tileReply, tiles, timesZ, W, type TileGuess } from './01-algebraic-form.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/TileExpand.json';

const wording = bindMoment(wordingData, 'complex/TileExpand', ['plus', 'i', 'minus'], 3);

const AT = [[0, 1], [1, 1], [0, 0], [1, 0]] as const;
const num = (v: number) => String(v).replace('-', '−');
/** The four products of (2+i)(3±2i) as tiles. Only the last one needs the new rule. */
export default function TileExpand() {
  const [guess, setGuess] = useState<TileGuess | ''>(''); const [k, setK] = useState(0); const [id, setId] = useState<'plus' | 'minus'>('plus'); const [seen, setSeen] = useState<string[]>([]);
  const w = W[id]; const list = tiles(w); const s = id === 'plus' ? '' : '−'; const raw = ['6', `${s}4i`, '3i', `${s}2i^2`];
  const go = (n: number, j = id) => { setK(n); setId(j); if (n >= 5) setSeen((o) => join(o, [j])); };
  const sum = list.slice(0, Math.min(k, 3)).reduce((q, t) => p(q.x + t.re, q.y + t.im), p(0, 0));
  return (
    <Sim name="TileExpand" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-0.75, 2.15]} y={[-0.15, 2.6]} aspect={0.8} axes={false} grid={false} label={`הכפל של 2+i ב־${cTex(w)} בארבע משבצות, ${Math.min(k, 4)} פתוחות`}>
          {AT.map(([x, y], j) => { const real = j === 0 || j === 3; const c = real ? C.b : C.a; const open = j < k; return <g key={j}>
            <Poly close pts={[p(x + 0.03, y + 0.03), p(x + 0.97, y + 0.03), p(x + 0.97, y + 0.97), p(x + 0.03, y + 0.97)]} stroke={open ? c : C.muted} fill={open ? c : 'none'} fillOpacity={0.16} />
            <Label at={p(x + 0.5, y + 0.5)} text={open ? (j === 3 && k >= 5 ? num(list[3]!.re) : raw[j]!) : '?'} anchor="middle" dx={0} dy={8} fill={open ? c : C.muted} size={24} /></g>; })}
          {[['2', -0.3, 1.5], ['i', -0.3, 0.5], ['3', 0.5, 2.25], [`${s}2i`, 1.5, 2.25]].map(([t, x, y]) => <Label key={`${t}${x}`} at={p(x as number, y as number)} text={t as string} anchor="middle" dx={0} dy={7} size={21} />)}
        </Plot></>}>
      <Controls>
        <Row><Btn primary onClick={() => go(k < 5 ? k + 1 : 0)}>{k < 4 ? 'פתחו משבצת' : k === 4 ? 'החליפו $i^2$ ב־$-1$' : 'מההתחלה'}</Btn></Row>
        <Row label="כופלים את $2+i$ ב־">{(['plus', 'minus'] as const).map((j) => <Btn key={j} on={j === id} onClick={() => go(0, j)}>{`$${cTex(W[j])}$`}</Btn>)}</Row>
      </Controls>
      <Readout lines={[k === 0 ? 'עוד לא פתחנו משבצות.' : k === 4 ? `עד כאן $${cTex(sum)}$, ועוד המשבצת עם $i^2$.` : k === 5 ? `סך הכול: $${cTex(timesZ(w))}$` : `עד כאן: $${cTex(sum)}$`]} />
      <Reply {...tileReply(guess, seen.length > 0)} />
      <Found caption={wording.caption} head={wording.headers} rows={(['plus', 'minus'] as const).map((j) => { const q = timesZ(W[j]); return { key: j, seen: seen.includes(j), now: j === id, cells: [`$${cTex(W[j])}$`, `$${cTex(q)}$`, `$${q.x}^2+${Math.abs(q.y)}^2$`] }; })} />
    </Sim>
  );
}
