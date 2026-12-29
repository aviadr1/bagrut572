import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Ring } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { cTex, p, scale, snap } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { act, twiceReply, works, type Act } from './topic.story';
import { join } from './talk';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex/HalfMinus.json';

const wording = bindMoment(wordingData, 'complex/HalfMinus', ['flip', 'step', 'turn'], 3);

const NAMES: [Act, string][] = wording.options;
/** Which action, done twice, turns every number into its minus? */
export default function HalfMinus() {
  const [guess, setGuess] = useState<Act | ''>(''); const [a, setA] = useState<Act>('flip'); const [deg, setDeg] = useState(40); const [from, setFrom] = useState(1); const [found, setFound] = useState(false);
  const key = (n: number, b = a, d = deg) => `${b}${b === 'turn' ? d : ''}/${n}`; const [seen, setSeen] = useState<string[]>([key(1)]);
  const go = (b: Act, d: number, n: number) => { setA(b); setDeg(d); setFrom(n); setSeen((s) => join(s, [key(n, b, d)])); if (works(b, d)) setFound(true); };
  const z = p(from, 0); const one = act(a, deg, z); const two = act(a, deg, one); const goal = scale(z, -1); const hit = Math.hypot(two.x - goal.x, two.y - goal.y) < 1e-6;
  return (
    <Sim name="HalfMinus" title={wording.title} ask={wording.instructions}
      stage={<>
        <Guess ask={wording.question} value={guess} onChange={(g) => { setGuess(g); go(g, deg, from); }} options={NAMES} />
        <Plot x={[-3.9, 3.9]} aspect={0.95} xName="" yName="" label={`חץ שמתחיל ב ${from}, אחרי פעולה אחת ואחרי שתיים`}>
          <Ring at={p(0, 0)} r={from} stroke={C.muted} dash="4 5" />
          <Ring at={goal} r={0.27} stroke={hit ? C.b : C.muted} width={2.5} /><Label at={goal} text="היעד" anchor="middle" dx={0} dy={-22} fill={C.muted} />
          <Arrow a={p(0, 0)} b={z} stroke={C.a} width={3} /><Arrow a={p(0, 0)} b={one} stroke={C.c} width={3} /><Arrow a={p(0, 0)} b={two} stroke={C.b} width={4} dash="7 5" />
          <Dot at={one} r={5} fill={C.c} /><Dot at={two} r={6} fill={C.b} />
        </Plot></>}>
      <Controls>
        <Row label="מתחילים מ ">{[1, 2, 3].map((n) => <Btn key={n} on={n === from} onClick={() => go(a, deg, n)}>{`$${n}$`}</Btn>)}</Row>
        <Row label="הפעולה">{NAMES.map(([id, t]) => <Btn key={id} on={id === a} onClick={() => go(id, deg, from)}>{t}</Btn>)}</Row>
        {a === 'turn' && <Slider label="זווית הסיבוב" value={deg} min={0} max={360} step={10} show={`${deg}^\\circ`} onChange={(v) => go(a, snap(v, 10), from)} />}
      </Controls>
      <Live items={[{ text: `התחלה $${from}$`, tone: C.a }, { text: `אחרי פעם אחת $${cTex(one)}$`, tone: C.c }, { text: `אחרי פעמיים $${cTex(two)}$`, tone: C.b, strong: true }]} />
      <Reply {...twiceReply(guess, found)} />
      <Found caption={wording.caption} head={wording.headers} rows={[1, 2, 3].map((n) => ({ key: String(n), seen: seen.includes(key(n)), now: n === from, cells: [`$${n}$`, `$${cTex(act(a, deg, act(a, deg, p(n, 0))), 1)}$`, `$-${n}$`] }))} />
    </Sim>
  );
}
