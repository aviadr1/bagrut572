import { useState } from 'react';
import { C, Handle, Plot, Poly } from '../../../lib/plot/Plot';
import { Pick, Sim } from '../../../lib/plot/ui';
import { clamp, p, type P } from '../../../lib/plot/math';
import { Cells } from '../../sims/g10-lines/grid';
import { Found, Guess, Live, Reply, useSeen } from '../Story';
import { ORDER, RULES, SHIP, shipReply, type Rule, type ShipGuess } from './topic.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/g10-lines/PointShip.json';

const wording = bindMoment(wordingData, 'g10-lines/PointShip', ['move', 'mirror', 'turn'], 2);

const t = (a: P) => `(${a.x},${a.y})`;
/** The opener: a ship is four pairs of numbers. A rule on the numbers moves, mirrors or turns it. */
export default function PointShip() {
  const [guess, setGuess] = useState<ShipGuess | ''>(''); const [rule, setRule] = useState<Rule | 'none'>('none'); const [nose, setNose] = useState<P>(SHIP[0]!); const [seen, see] = useSeen<Rule>([]);
  const ship = [nose, ...SHIP.slice(1)]; const after = rule === 'none' ? null : ship.map(RULES[rule].of);
  const drag = (q: P) => setNose(p(clamp(Math.round(q.x), 1, 3), clamp(Math.round(q.y), 4, 6)));
  return (
    <Sim name="PointShip" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={setGuess} options={wording.options} />
        <Plot x={[-6.6, 7.6]} y={[-6.6, 6.6]} aspect={13.2 / 14.2} grid={false} label="חללית לפני הכלל ואחריו">
          <Cells x={[-6.6, 7.6]} y={[-6.6, 6.6]} />
          <Poly pts={ship} close stroke={C.a} width={2.5} fill={C.a} fillOpacity={after ? 0.06 : 0.22} dash={after ? '6 5' : undefined} />
          {after && <Poly pts={after} close stroke={C.b} width={3} fill={C.b} fillOpacity={0.25} />}
          <Handle at={nose} name="החרטום" color={C.a} step={1} valueText={t(nose)} onMove={drag} onArrow={(dx, dy) => drag(p(nose.x + dx, nose.y + dy))} />
        </Plot></>}>
      <Pick label="כלל" options={[['none', 'בלי כלל'], ...ORDER.map((r) => [r, `$${RULES[r].tex}$`] as const)]} value={rule} onChange={(r) => { setRule(r); if (r !== 'none') see(r); }} />
      <Live items={[{ text: `חרטום לפני $${t(nose)}$`, tone: C.a }, { text: after ? `אחרי $${t(after[0]!)}$` : 'אחרי: בחרו כלל', tone: C.b, strong: true }]} />
      <Reply {...shipReply(guess, seen.length === ORDER.length)} />
      <Found caption={wording.caption} head={wording.headers} rows={ORDER.map((r) => ({ key: r, seen: seen.includes(r), now: r === rule, cells: [`$${RULES[r].tex}$`, RULES[r].does] }))} />
    </Sim>
  );
}
