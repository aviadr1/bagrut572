/** A drawing of topics/g10-trig/draw.ts inside the text of a unit. Built once, no client code. */
import Fig from '../../formulas/Fig';
import { layout, type Shape as Data } from '../../../data/topics/g10-trig/draw.ts';

export default function Shape({ caption, ...q }: Data & { caption?: string }) {
  const g = layout(q), u = (g.x[1] - g.x[0]) / 340;
  return <Fig alt={q.alt} caption={caption} x={g.x} y={g.y} width={340}
    polys={g.polys.map((p) => ({ pts: p.pts, color: p.tone }))}
    segs={g.segs.map((s) => ({ a: s.a, b: s.b, color: s.tone ?? 2, dash: s.dash, thin: s.thin }))}
    arcs={g.arcs.map((c) => ({ at: c.at, r: c.r / u, from: c.from, to: c.to, color: c.tone }))}
    texts={g.texts.map((t) => ({ at: t.at, text: t.text, color: t.tone }))} />;
}
