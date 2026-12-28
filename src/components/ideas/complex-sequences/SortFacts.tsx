import { useState } from 'react';
import { Arrow, C, Dot, Label, Plot, Poly, Ring } from '../../../lib/plot/Plot';
import { Btn, Controls, Row, Sim, Slider } from '../../../lib/plot/ui';
import { cis, dist, fmt, geoTerms, p, toP } from '../../../lib/plot/math';
import { Found, Guess, Live, Reply } from '../Story';
import { join } from '../sequences/talk';
import { FACTS, holds, sortReply, tried, type Part } from './04-exam-strategy.story';
import { bindMoment } from '../../../data/moments/read';
import wordingData from '../../../data/moments/complex-sequences/SortFacts.json';

const wording = bindMoment(wordingData, 'complex-sequences/SortFacts', ['size', 'turn', 'both'], 3);

const O = p(0, 0);
/** Moment 2: change only the size, then only the direction. The knob that breaks a fact is the one it speaks about. */
export default function SortFacts() {
  const [i, setI] = useState(0); const [q, setQ] = useState(FACTS[0]!.start); const [guesses, setGuesses] = useState<Record<string, Part>>({}); const [seen, setSeen] = useState<string[]>([]);
  const f = FACTS[i]!; const pts = geoTerms({ r: 1, deg: 0 }, q, f.terms).map(toP); const at = pts[f.point - 1]!; const ok = holds(f.id, q); const done = (id: string) => seen.includes(`${id}-r`) && seen.includes(`${id}-deg`);
  const pick = (k: number) => { setI(k); setQ(FACTS[k]!.start); }; const move = (to: typeof q) => { setQ(to); setSeen((s) => join(s, tried(f, to).map((x) => `${f.id}-${x}`))); };
  const side = at.x > f.view * 0.55 ? -1 : 1; const home = f.id === 'back' && dist(at, p(1, 0)) < f.view * 0.16;
  return (
    <Sim name="SortFacts" title={wording.title} ask={wording.instructions}
      stage={<>
        <Row label="נתון">{FACTS.map((x, k) => <Btn key={x.id} on={k === i} onClick={() => pick(k)}>{`$${k + 1}$`}</Btn>)}</Row>
        <Guess ask={wording.question.replace('{{value}}', () => String(f.text))} options={wording.options} value={guesses[f.id] ?? ''} onChange={(g) => setGuesses((s) => ({ ...s, [f.id]: g }))} />
        <Plot x={[-f.view, f.view]} aspect={0.86} xName="Re" yName="Im" label={`${f.terms} איברים, מודול ${fmt(q.r)} וזווית ${q.deg}. הנתון ${ok ? 'מתקיים' : 'לא מתקיים'}`}>
          {f.ring && <Ring at={O} r={f.ring} dash="5 5" />}
          <Poly pts={pts} stroke={C.a} width={1.5} opacity={0.5} />
          {pts.map((z, k) => <Dot key={k} at={z} r={4.5} />)}
          {f.id !== 'sum' && <><Arrow a={O} b={at} stroke={ok ? C.c : C.b} width={3} /><Dot at={at} r={7} fill={ok ? C.c : C.b} /><Label at={at} text={`a_${f.point}`} anchor={side < 0 ? 'end' : 'start'} dx={side * 11} dy={at.y < 0 ? 20 : -10} fill={ok ? C.c : C.b} size={18} /></>}
          {f.id === 'back' && !home && <Label at={p(1, 0)} text="a_1" dx={8} dy={20} fill={C.a} />}
        </Plot></>}>
      <Controls>
        <Slider label="הגודל $r$" value={q.r} min={f.r[0]} max={f.r[1]} step={0.1} show={fmt(q.r)} onChange={(r) => move({ r, deg: q.deg })} />
        <Slider label="הכיוון $\theta$" value={q.deg} min={0} max={355} step={5} show={`${q.deg}^\\circ`} onChange={(deg) => move({ r: q.r, deg })} />
        <Row><Btn onClick={() => setQ(f.start)}>החזירו את הנתון</Btn></Row>
      </Controls>
      <Live items={[{ text: `$q=${cis(q)}$` }, { text: ok ? 'הנתון מתקיים' : 'הנתון נשבר', tone: ok ? C.c : C.b, strong: true }]} />
      <Reply {...sortReply(f.id, guesses[f.id] ?? '', done(f.id))} />
      <Found caption={wording.caption} head={wording.headers} rows={FACTS.map((x, k) => ({ key: x.id, cells: [x.short, x.part === 'turn' ? 'נשמר' : 'נשבר', x.part === 'size' ? 'נשמר' : 'נשבר'], seen: done(x.id), now: k === i }))} />
    </Sim>
  );
}
