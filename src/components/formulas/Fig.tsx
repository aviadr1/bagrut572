/** Static figure for a proof, computed at build time: coordinates in, SVG out. No client code. Labels use the small markup of richText (a_1, q^2, \u{v}). */
import { richText } from '../../lib/plot/Plot';
import { renderMath } from '../MathText';
import './fig.css';

export type Pt = [number, number];
type C = 1 | 2 | 3 | 4 | 5;
interface Shift { dx?: number; dy?: number }
interface Props {
  alt: string; caption?: string; x: Pt; y: Pt; width?: number;
  /** set it to stretch the y axis; without it both axes have the same scale */ height?: number;
  axes?: boolean;
  polys?: { pts: Pt[]; color?: C; fill?: number; line?: boolean; dash?: boolean }[];
  curves?: { f: (t: number) => Pt; t: Pt; color?: C; dash?: boolean; fill?: number; thin?: boolean }[];
  segs?: ({ a: Pt; b: Pt; color?: C; dash?: boolean; thin?: boolean; arrow?: boolean; label?: string } & Shift)[];
  /** angles in degrees, counter-clockwise; r in pixels */
  arcs?: ({ at: Pt; from: number; to: number; r?: number; color?: C; label?: string; arrow?: boolean } & Shift)[];
  /** right-angle mark at a corner, along the directions to a and b */ rights?: { at: Pt; a: Pt; b: Pt }[];
  dots?: ({ at: Pt; color?: C; label?: string; open?: boolean } & Shift)[];
  texts?: { at: Pt; text: string; color?: C; size?: number }[];
}
const n1 = (v: number) => Math.round(v * 10) / 10;
const col = (c: C | undefined, d: C) => ({ '--c': `var(--plot-${c ?? d})` }) as React.CSSProperties;
const T = ({ x, y, text, color, size }: { x: number; y: number; text: string; color?: C; size?: number }) => {
  const he = /[א-ת]/.test(text);
  return <text x={n1(x)} y={n1(y)} className={he ? 'he' : undefined} style={{ ...(color ? { fill: `var(--plot-${color})` } : {}), ...(size ? { fontSize: size } : {}) }}>{he ? text : richText(text)}</text>;
};

export default function Fig({ alt, caption, x, y, width = 380, height, axes, polys = [], curves = [], segs = [], arcs = [], rights = [], dots = [], texts = [] }: Props) {
  const kx = width / (x[1] - x[0]), ky = height ? height / (y[1] - y[0]) : kx, H = n1((y[1] - y[0]) * ky);
  const X = (v: number) => n1((v - x[0]) * kx), Y = (v: number) => n1((y[1] - v) * ky);
  const line = (pts: Pt[]) => pts.map((q) => `${X(q[0])},${Y(q[1])}`).join(' ');
  const head = (x1: number, y1: number, x2: number, y2: number) => {
    const d = Math.atan2(y2 - y1, x2 - x1);
    return [[x2, y2], ...[2.72, -2.72].map((s) => [x2 + 11 * Math.cos(d + s), y2 + 11 * Math.sin(d + s)])].map((q) => q.map(n1).join()).join(' ');
  };
  const toward = (o: Pt, b: Pt, r: number): Pt => { const dx = X(b[0]) - X(o[0]), dy = Y(b[1]) - Y(o[1]), l = Math.hypot(dx, dy) || 1; return [(dx / l) * r, (dy / l) * r]; };
  return (
    <figure className="fig-f">
      <svg viewBox={`0 0 ${width} ${H}`} width={width} height={H} role="img" aria-label={alt} direction="ltr">
        {axes && <g className="ax">
          {y[0] <= 0 && y[1] >= 0 && <><line x1="0" x2={width} y1={Y(0)} y2={Y(0)} /><polygon points={head(0, Y(0), width, Y(0))} /></>}
          {x[0] <= 0 && x[1] >= 0 && <><line x1={X(0)} x2={X(0)} y1={H} y2="0" /><polygon points={head(X(0), H, X(0), 0)} /></>}
        </g>}
        {polys.map((s, i) => <polygon key={i} points={line(s.pts)} style={{ ...col(s.color, 1), fillOpacity: s.fill ?? 0.16 }} className={`area${s.line === false ? '' : ' cur thin'}${s.dash ? ' dash' : ''}`} />)}
        {curves.map((c, i) => <polyline key={i} points={line(Array.from({ length: 181 }, (_, k) => c.f(c.t[0] + ((c.t[1] - c.t[0]) * k) / 180)).filter((q) => q.every(Number.isFinite)))}
          style={{ ...col(c.color, 1), fillOpacity: c.fill ?? 0 }} className={`cur area${c.dash ? ' dash' : ''}${c.thin ? ' thin' : ''}`} />)}
        {segs.map((s, i) => { const [x1, y1, x2, y2] = [X(s.a[0]), Y(s.a[1]), X(s.b[0]), Y(s.b[1])], l = Math.hypot(x2 - x1, y2 - y1) || 1, cut = s.arrow ? 8 : 0; return <g key={i} style={col(s.color, 2)}>
          <line x1={x1} y1={y1} x2={n1(x2 - ((x2 - x1) / l) * cut)} y2={n1(y2 - ((y2 - y1) / l) * cut)} className={`cur${s.dash ? ' dash' : ''}${s.thin ? ' thin' : ''}`} />
          {s.arrow && <polygon points={head(x1, y1, x2, y2)} className="solid" />}</g>; })}
        {rights.map((r, i) => { const u = toward(r.at, r.a, 11), v = toward(r.at, r.b, 11), o = [X(r.at[0]), Y(r.at[1])]; return <polyline key={i} className="right" points={[[o[0] + u[0], o[1] + u[1]], [o[0] + u[0] + v[0], o[1] + u[1] + v[1]], [o[0] + v[0], o[1] + v[1]]].map((q) => q.map(n1).join()).join(' ')} />; })}
        {arcs.map((a, i) => {
          const r = a.r ?? 28, at = (d: number, q = r) => [X(a.at[0]) + q * Math.cos((d * Math.PI) / 180), Y(a.at[1]) - q * Math.sin((d * Math.PI) / 180)], m = 36;
          const pts = Array.from({ length: m + 1 }, (_, k) => at(a.from + ((a.to - a.from) * k) / m)), mid = at((a.from + a.to) / 2, r + 15);
          return <g key={i} style={col(a.color, 4)}><polyline className="cur thin" points={pts.map((q) => q.map(n1).join()).join(' ')} />
            {a.arrow && <polygon className="solid" points={head(pts[m - 5][0], pts[m - 5][1], pts[m][0], pts[m][1])} />}
            {a.label && <T x={mid[0] + (a.dx ?? 0)} y={mid[1] + 5 + (a.dy ?? 0)} text={a.label} color={a.color ?? 4} />}</g>;
        })}
        {dots.map((d, i) => <g key={i} style={col(d.color, 4)}><circle cx={X(d.at[0])} cy={Y(d.at[1])} r="4.5" className={d.open ? 'open' : 'solid'} />{d.label && <T x={X(d.at[0]) + (d.dx ?? 0)} y={Y(d.at[1]) + (d.dy ?? -11)} text={d.label} />}</g>)}
        {segs.map((s, i) => s.label && <T key={i} x={(X(s.a[0]) + X(s.b[0])) / 2 + (s.dx ?? 0)} y={(Y(s.a[1]) + Y(s.b[1])) / 2 + (s.dy ?? -8)} text={s.label} color={s.color ?? 2} />)}
        {texts.map((t, i) => <T key={i} x={X(t.at[0])} y={Y(t.at[1]) + 5} text={t.text} color={t.color} size={t.size} />)}
      </svg>
      {caption && <figcaption dir="rtl" dangerouslySetInnerHTML={{ __html: renderMath(caption) }} />}
    </figure>
  );
}
