import type { Color, Drag, Figure, Frame, Mark, Param, State, Widget } from '../../data/interactive/types';
import { dragPoint, dragTo, snapTo } from '../../lib/interactive-logic';
import { Arc, Arrow, C, Dot, Fill, Fn, Handle, Label, Plot, Poly, Ring, Seg, px, usePlot } from '../../lib/plot/Plot';
import { Slider } from '../../lib/plot/ui';
import MathText from '../MathText';

const col = (c: Color | undefined, or: Color = 'a') => C[c ?? or];
const pt = ([x, y]: [number, number]) => ({ x, y });

function Bar({ x, y, from = 0, w = 0.62, color, faint, label }: Extract<Mark, { m: 'bar' }>) {
  const { X, Y, ux } = usePlot();
  const top = px(Y(Math.max(from, y))), low = px(Y(Math.min(from, y)));
  return <>
    <rect x={px(X(x) - (w * ux) / 2)} y={top} width={px(w * ux)} height={Math.max(1, px(low - top))} rx="2" fill={col(color)} opacity={faint ? 0.3 : 0.85} />
    {label && <Label at={{ x, y }} text={label} anchor="middle" dx={0} dy={y < from ? 20 : -8} size={14} />}
  </>;
}
function One({ k }: { k: Mark }) {
  switch (k.m) {
    case 'dot': return <><Dot at={pt(k.at)} r={k.r} hollow={k.hollow} fill={col(k.color)} />{k.label && <Label at={pt(k.at)} text={k.label} fill={col(k.color, 'fg')} />}</>;
    case 'seg': case 'arrow': {
      const T = k.m === 'seg' ? Seg : Arrow;
      return <><T a={pt(k.a)} b={pt(k.b)} stroke={col(k.color, 'fg')} width={k.width} dash={k.dash ? '6 5' : undefined} />
        {k.label && <Label at={{ x: (k.a[0] + k.b[0]) / 2, y: (k.a[1] + k.b[1]) / 2 }} text={k.label} fill={col(k.color, 'fg')} />}</>;
    }
    case 'poly': return <Poly pts={k.pts.map(pt)} close={k.close} stroke={col(k.color)} dash={k.dash ? '6 5' : undefined} fill={k.fill ? col(k.color) : 'none'} fillOpacity={0.16} />;
    case 'ring': return <Ring at={pt(k.at)} r={k.r} stroke={col(k.color, 'muted')} dash={k.dash ? '5 5' : undefined} fill={k.fill ? col(k.color, 'muted') : 'none'} fillOpacity={0.12} />;
    case 'arc': {
      const mid = ((k.from + k.to) / 2) * (Math.PI / 180), r = k.rpx ?? 26;
      return <><Arc at={pt(k.at)} rpx={r} a={k.from} b={k.to} stroke={col(k.color, 'b')} />{k.label && <Label at={pt(k.at)} text={k.label} anchor="middle" dx={(r + 16) * Math.cos(mid)} dy={-(r + 14) * Math.sin(mid) + 5} size={14} fill={col(k.color, 'b')} />}</>;
    }
    case 'fn': return <Fn f={k.f} from={k.from} to={k.to} stroke={col(k.color)} dash={k.dash ? '6 5' : undefined} />;
    case 'area': return <Fill f={k.f} g={k.g} a={k.a} b={k.b} fill={col(k.color)} />;
    case 'bar': return <Bar {...k} />;
    case 'text': return <Label at={pt(k.at)} text={k.text} anchor={k.anchor ?? 'middle'} dx={0} dy={k.dy ?? 0} size={k.size} fill={col(k.color, 'fg')} />;
  }
}
const frame = ({ label, x, y, aspect = 0.7, xName, yName, axes, grid }: Frame) => ({ label, x, y, aspect, xName, yName, axes, grid });
const Marks = ({ list }: { list: Mark[] }) => <>{list.map((k, i) => <One key={i} k={k} />)}</>;

export const Picture = ({ fig }: { fig: Figure }) => <div className="sim gl-pic"><Plot {...frame(fig)}><Marks list={fig.draw} /></Plot></div>;

const num = (v: number) => String(Math.round(v * 1000) / 1000).replace('-', '\u2212');
export function WidgetView({ w, s, set, locked }: { w: Widget; s: State; set: (s: State) => void; locked: boolean }) {
  const move = (next: State) => { if (!locked) set(next); };
  const step = (d: Drag, dx: number, dy: number) => {
    const out = { ...s };
    const add = (key: unknown, k: number) => { const q = w.params.find((v) => v.id === key); if (q && k) out[q.id] = snapTo(q, s[q.id] + k * q.step); };
    if (d.set) Object.keys(d.set(...dragPoint(d, s))).forEach((id) => add(id, dx || dy));
    else if (d.r === undefined) { add(d.x, dx); add(d.y, dy); } else { add(d.deg, dx); add(d.r, dy); }
    move(out);
  };
  const show = (q: Param) => q.show?.(s[q.id], s) ?? num(s[q.id]);
  return (
    <div className="sim gl-pic">
      <Plot {...frame(w)}>
        <Marks list={w.draw(s)} />
        {w.drag?.map((d) => {
          const [x, y] = dragPoint(d, s);
          if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
          return <Handle key={d.name} at={{ x, y }} name={d.name} label={d.label} color={col(d.color, 'b')} onMove={(p) => move(dragTo(d, w.params, s, p.x, p.y))} onArrow={(dx, dy) => step(d, dx, dy)} />;
        })}
      </Plot>
      {w.params.some((q) => q.slider !== false) && <div className="gl-sliders">{w.params.filter((q) => q.slider !== false).map((q) => <Slider key={q.id} label={q.label} value={s[q.id]} min={q.min} max={q.max} step={q.step} show={show(q)} onChange={(v) => move({ ...s, [q.id]: snapTo(q, v) })} />)}</div>}
      {w.read && <div className="gl-read">{w.read(s).map((t, i) => <p key={i}><MathText text={t} /></p>)}</div>}
    </div>
  );
}
