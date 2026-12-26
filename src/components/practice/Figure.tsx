import type { Figure as Data, PlotFigure, SolidFigure, Tone } from '../../data/types';
import { compile, project, trace } from '../../lib/figure';
import { p } from '../../lib/plot/math';
import { Arrow, C, Dot, Fill, Fn, Label, Plot, Poly, Ring, Seg } from '../../lib/plot/Plot';
import '../../lib/plot/sim.css';
import './Figure.css';

const tone = (c: Tone = 1) => `var(--plot-${c})`;
const DASH = '6 5';

/** The drawing of an exercise, a part, or one answer option (small). */
export default function Figure({ figure, small = false }: { figure: Data; small?: boolean }) {
  return (
    <span className={`sim ex-figure${small ? ' is-small' : ''}`} role="img" aria-label={figure.alt} dir="ltr">
      {figure.kind === 'plot' ? <PlotView fig={figure} small={small} /> : <SolidView fig={figure} width={small ? 200 : 340} />}
    </span>
  );
}

const CORNER = { ne: [9, -9, 'start'], nw: [-9, -9, 'end'], se: [9, 19, 'start'], sw: [-9, 19, 'end'] } as const;

function PlotView({ fig, small }: { fig: PlotFigure; small: boolean }) {
  const { x, y, square, axes = true, numbers = true } = fig;
  const width = small ? 2.25 : 2.75;
  return (
    <Plot x={x} y={y} aspect={square ? (y[1] - y[0]) / (x[1] - x[0]) : 0.75} axes={axes} grid={axes && numbers} xName={fig.xName} yName={fig.yName} label="" className={numbers ? '' : 'no-numbers'}>
      {fig.areas?.map((a, i) => <Fill key={i} f={compile(a.f)} g={compile(a.g ?? '0')} a={a.a} b={a.b} fill={tone(a.color)} />)}
      {fig.polygons?.map((g, i) => <Poly key={i} pts={g.of.map((q) => p(...q))} stroke={tone(g.color)} fill={tone(g.color)} fillOpacity={0.14} close />)}
      {fig.asymptotes?.map((a, i) => 'x' in a
        ? <Seg key={i} a={p(a.x, y[0])} b={p(a.x, y[1])} stroke={C.muted} width={1.5} dash={DASH} />
        : <Seg key={i} a={p(x[0], a.y)} b={p(x[1], a.y)} stroke={C.muted} width={1.5} dash={DASH} />)}
      {fig.circles?.map((c, i) => <Ring key={i} at={p(...c.at)} r={c.r} stroke={tone(c.color)} width={width} dash={c.dash ? DASH : undefined} />)}
      {fig.curves?.map((c, i) => {
        const look = { stroke: tone(c.color), width, dash: c.dash ? DASH : undefined };
        return typeof c.f === 'string' ? <Fn key={i} f={compile(c.f)} from={c.from} to={c.to} {...look} /> : <Poly key={i} pts={trace(c.f, c.from!, c.to!)} {...look} />;
      })}
      {fig.segments?.map((s, i) => {
        const a = p(...s.from), b = p(...s.to), look = { stroke: tone(s.color ?? 2), width, dash: s.dash ? DASH : undefined };
        return <g key={i}>{s.arrow ? <Arrow a={a} b={b} {...look} /> : <Seg a={a} b={b} {...look} />}{s.label && <Label at={p((a.x + b.x) / 2, (a.y + b.y) / 2)} text={s.label} fill={tone(s.color ?? 2)} />}</g>;
      })}
      {fig.curves?.map((c, i) => c.label && c.labelAt && <Label key={i} at={p(...c.labelAt)} text={c.label} dx={0} dy={0} fill={tone(c.color)} />)}
      {fig.points?.map((q, i) => {
        const [dx, dy, anchor] = CORNER[q.pos ?? 'ne'];
        return <g key={i}><Dot at={p(...q.at)} hollow={q.hollow} fill={tone(q.color ?? 2)} r={small ? 3.5 : 4.5} />{q.label && <Label at={p(...q.at)} text={q.label} dx={dx} dy={dy} anchor={anchor} />}</g>;
      })}
    </Plot>
  );
}

const f1 = (n: number) => +n.toFixed(1);

function SolidView({ fig, width }: { fig: SolidFigure; width: number }) {
  const { at, edges, w, h } = project(fig, width);
  const all = Object.values(at), cx = all.reduce((s, q) => s + q[0], 0) / all.length, cy = all.reduce((s, q) => s + q[1], 0) / all.length;
  const unit = (a: string, b: string) => { const [x1, y1] = at[a]!, [x2, y2] = at[b]!, l = Math.hypot(x2 - x1, y2 - y1) || 1; return [(x2 - x1) / l, (y2 - y1) / l] as const; };
  const line = (a: string, b: string) => ({ x1: f1(at[a]![0]), y1: f1(at[a]![1]), x2: f1(at[b]![0]), y2: f1(at[b]![1]) });
  const beside = (a: string, b: string) => {
    const [dx, dy] = unit(a, b), mx = (at[a]![0] + at[b]![0]) / 2, my = (at[a]![1] + at[b]![1]) / 2;
    const side = -dy * (mx - cx) + dx * (my - cy) >= 0 ? 1 : -1;
    return { x: f1(mx - dy * side * 14), y: f1(my + dx * side * 14 + 5) };
  };
  const tip = (a: string, b: string) => {
    const [dx, dy] = unit(a, b), [x, y] = at[b]!;
    return `${f1(x)},${f1(y)} ${f1(x - dx * 11 - dy * 4.5)},${f1(y - dy * 11 + dx * 4.5)} ${f1(x - dx * 11 + dy * 4.5)},${f1(y - dy * 11 - dx * 4.5)}`;
  };
  return (
    <svg className="ex-solid" viewBox={`0 0 ${f1(w)} ${f1(h)}`} width={f1(w)} height={f1(h)}>
      {fig.shade?.map((s, i) => <polygon key={i} points={s.of.map((n) => at[n]!.map(f1).join(',')).join(' ')} fill={tone(s.color)} fillOpacity=".16" />)}
      {edges.map((e) => <line key={e.a + e.b} {...line(e.a, e.b)} className={e.seen ? 'edge' : 'edge hid'} />)}
      {fig.segments?.map((s, i) => <g key={i} style={{ color: tone(s.color ?? 2) }}>
        <line {...line(s.from, s.to)} className={s.dash ? 'seg hid' : 'seg'} />
        {s.arrow && <polygon points={tip(s.from, s.to)} fill="currentColor" />}
        {s.label && <text {...beside(s.from, s.to)} className={s.arrow && s.label.length === 1 ? 'vec' : undefined}>{s.label}</text>}
      </g>)}
      {fig.angles?.map((g, i) => {
        const [ux, uy] = unit(g.at, g.from), [vx, vy] = unit(g.at, g.to), [ox, oy] = at[g.at]!, r = g.right ? 11 : 24, bl = Math.hypot(ux + vx, uy + vy) || 1;
        const start = `M${f1(ox + ux * r)} ${f1(oy + uy * r)}`, end = `${f1(ox + vx * r)} ${f1(oy + vy * r)}`;
        return <g key={i} style={{ color: tone(g.color ?? 4) }}>
          <path className="arc" d={g.right ? `${start} L${f1(ox + (ux + vx) * r)} ${f1(oy + (uy + vy) * r)} L${end}` : `${start} A${r} ${r} 0 0 ${ux * vy - uy * vx > 0 ? 1 : 0} ${end}`} />
          {g.label && <text x={f1(ox + ((ux + vx) / bl) * 38)} y={f1(oy + ((uy + vy) / bl) * 38 + 5)}>{g.label}</text>}
        </g>;
      })}
      {fig.dots?.map((n) => <circle key={n} cx={f1(at[n]![0])} cy={f1(at[n]![1])} r="3.4" fill={tone(2)} />)}
      {Object.entries(at).filter(([n]) => !n.startsWith('_')).map(([n, [x, y]]) => { const l = Math.hypot(x - cx, y - cy) || 1; return <text key={n} className="pt" x={f1(x + ((x - cx) / l) * 15)} y={f1(y + ((y - cy) / l) * 15 + 5)}>{n}</text>; })}
    </svg>
  );
}
