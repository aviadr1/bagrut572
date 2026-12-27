import { Children, createContext, isValidElement, useContext, useEffect, useRef, type ReactNode } from 'react';
import { clamp, type P, p } from './math';
import { useIso, useWidth } from './hooks';
import { settle, settleOnRelease, settlePlot, type LabelIn } from './labels';
import { useEmbed } from './embed';

export const C = {
  a: 'var(--plot-1, var(--accent))', b: 'var(--plot-2, var(--accent-2))', c: 'var(--plot-3, var(--accent-3))',
  d: 'var(--plot-4, var(--accent))', e: 'var(--plot-5, var(--accent-2))',
  axis: 'var(--plot-axis, var(--muted))', grid: 'var(--plot-grid, var(--line))', fg: 'var(--fg)', muted: 'var(--muted)', bg: 'var(--bg)',
};
/** Pixels rounded to 2 decimals so server and client markup agree; clamped so far-away points stay drawable. */
export const px = (n: number): number => (Number.isFinite(n) ? Math.round(clamp(n, -2e4, 2e4) * 100) / 100 : -2e4);

interface Ctx { w: number; h: number; X: (x: number) => number; Y: (y: number) => number; inv: (sx: number, sy: number) => P; ux: number; uy: number; x0: number; x1: number; y0: number; y1: number }
const PlotCtx = createContext<Ctx | null>(null);
export const usePlot = (): Ctx => { const c = useContext(PlotCtx); if (!c) throw new Error('usePlot outside Plot'); return c; };

export function niceStep(span: number, slots: number): number {
  const raw = span / Math.max(1, slots); const e = 10 ** Math.floor(Math.log10(raw)); const m = raw / e;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e;
}
/** On an axis named n (an index) only whole numbers mean something. */
export const xStep = (span: number, w: number, name: string): number => Math.max(niceStep(span, w / 46), name === 'n' ? 1 : 0);
const ticks = (a: number, b: number, s: number) => { const o: number[] = []; for (let i = Math.ceil(a / s); i <= Math.floor(b / s); i++) o.push(i); return o.slice(0, 80); };
const tickText = (i: number, s: number) => { const d = Math.max(0, -Math.floor(Math.log10(s) + 1e-9)); return (i * s).toFixed(d).replace('-', '\u2212'); };

export interface PlotProps {
  x: [number, number]; y?: [number, number];
  /** height / width */ aspect?: number;
  /** An axis named 'n' gets whole ticks only. */ xName?: string; yName?: string; label: string;
  axes?: boolean; grid?: boolean; xTicks?: (v: number) => string; children?: ReactNode; className?: string;
}
/** Without `y`, units are square and the plot is centred vertically on 0. */
export function Plot({ x, y, aspect = 1, xName = 'x', yName = 'y', label, axes = true, grid = true, children, className = '' }: PlotProps) {
  const [ref, w] = useWidth<HTMLDivElement>(350);
  const h = Math.round(w * aspect);
  const ux = w / (x[1] - x[0]);
  const yr: [number, number] = y ?? [-h / ux / 2, h / ux / 2];
  const uy = h / (yr[1] - yr[0]);
  const X = (v: number) => (v - x[0]) * ux; const Y = (v: number) => (yr[1] - v) * uy;
  const ctx: Ctx = { w, h, X, Y, inv: (sx, sy) => p(x[0] + sx / ux, yr[1] - sy / uy), ux, uy, x0: x[0], x1: x[1], y0: yr[0], y1: yr[1] };
  const sx = xStep(x[1] - x[0], w, xName); const sy = y ? niceStep(yr[1] - yr[0], h / 38) : sx;
  const ax = clamp(X(0), 0, w); const ay = clamp(Y(0), 0, h);
  const tx = ticks(x[0], x[1], sx); const ty = ticks(yr[0], yr[1], sy);
  const svg = useRef<SVGSVGElement>(null); const again = () => { if (svg.current) settlePlot(svg.current, w, h); }; const latest = useRef(again); useIso(() => { latest.current = again; again(); }); useEffect(() => settleOnRelease(() => latest.current()), []);
  // Each axis name has a second place, on the other side of its axis.
  const nx = { x: w - 5, y: px(ay > 24 ? ay - 7 : ay + 28), y2: px(ay > 24 ? Math.min(ay + 16, h - 5) : ay + 16) }; const right = ax > w - 40; const ny = { x: px(right ? ax - 8 : ax + 8), x2: px(right ? ax + 8 : ax - 8), anchor: right ? 'end' : 'start', anchor2: right ? 'start' : 'end' } as const;
  // A drawing that never starts a script (figures of exercises) has only this first markup, so what is known already is used here.
  const first = settle({ width: w, height: h, handles: [], ticks: [], labels: labelsIn(children, ctx), names: [{ text: xName, size: 14, spots: [{ x: nx.x, y: nx.y, anchor: 'end' }, { x: nx.x, y: nx.y2, anchor: 'end' }] }, { text: yName, size: 14, spots: [{ x: ny.x, y: 15, anchor: ny.anchor }, { x: ny.x2, y: 15, anchor: ny.anchor2 }] }] }).names;
  const lowLabels = ay > h - 18; const leftLabels = ax < 26;
  return (
    <div ref={ref} className={`sim-plot ${className}`} dir="ltr">
      <svg ref={svg} viewBox={`0 0 ${w} ${h}`} width="100%" role="group" aria-label={label} style={{ aspectRatio: `${w} / ${h}` }}
        // A press beside the points shows once more what can be dragged.
        onClick={(e) => { if (!(e.target as Element).closest('.sim-handle')) showCues(e.currentTarget); }}>
        {grid && <g stroke={C.grid} strokeWidth="1" aria-hidden="true">
          {tx.map((i) => <line key={`x${i}`} x1={px(X(i * sx))} x2={px(X(i * sx))} y1="0" y2={h} />)}
          {ty.map((i) => <line key={`y${i}`} y1={px(Y(i * sy))} y2={px(Y(i * sy))} x1="0" x2={w} />)}
        </g>}
        {axes && <g aria-hidden="true">
          <line x1="0" x2={w} y1={px(ay)} y2={px(ay)} stroke={C.axis} strokeWidth="1.5" />
          <line y1="0" y2={h} x1={px(ax)} x2={px(ax)} stroke={C.axis} strokeWidth="1.5" />
          <g className="sim-tick">
            {tx.map((i) => { const u = px(X(i * sx)); return i === 0 || u < 12 || u > w - 26 ? null : <text key={i} x={u} y={px(lowLabels ? ay - 5 : ay + 14)} textAnchor="middle">{tickText(i, sx)}</text>; })}
            {ty.map((i) => { const v = px(Y(i * sy)); return i === 0 || v < 24 || v > h - 8 ? null : <text key={i} x={px(leftLabels ? ax + 5 : ax - 5)} y={px(v + 4)} textAnchor={leftLabels ? 'start' : 'end'}>{tickText(i, sy)}</text>; })}
          </g>
          <g className="sim-axis-name">
            <text x={nx.x} y={first[0]?.y ?? nx.y} textAnchor="end" data-x={nx.x} data-y={nx.y} data-anchor="end" data-x2={nx.x} data-y2={nx.y2}>{xName}</text>
            <text x={first[1]?.x ?? ny.x} y="15" textAnchor={first[1]?.anchor ?? ny.anchor} data-x={ny.x} data-y="15" data-anchor={ny.anchor} data-x2={ny.x2} data-y2="15" data-anchor2={ny.anchor2}>{yName}</text>
          </g>
        </g>}
        <PlotCtx.Provider value={ctx}>{children}</PlotCtx.Provider>
      </svg>
    </div>
  );
}

/* ---------- marks (all in plot units) ---------- */
type Style = { stroke?: string; width?: number; dash?: string; opacity?: number; fill?: string };
export function Seg({ a, b, stroke = C.fg, width = 2, dash, opacity }: { a: P; b: P } & Style) {
  const { X, Y } = usePlot();
  return <line x1={px(X(a.x))} y1={px(Y(a.y))} x2={px(X(b.x))} y2={px(Y(b.y))} stroke={stroke} strokeWidth={width} strokeDasharray={dash} opacity={opacity} strokeLinecap="round" />;
}
export function Arrow({ a, b, stroke = C.fg, width = 2.5, dash, opacity, head = 9 }: { a: P; b: P; head?: number } & Style) {
  const { X, Y } = usePlot();
  const x1 = X(a.x); const y1 = Y(a.y); const x2 = X(b.x); const y2 = Y(b.y);
  const L = Math.hypot(x2 - x1, y2 - y1); if (!(L > 0.5)) return null;
  const hd = Math.min(head, L * 0.6); const ex = (x2 - x1) / L; const ey = (y2 - y1) / L; const bx = x2 - ex * hd; const by = y2 - ey * hd; const s = hd * 0.45;
  return <g opacity={opacity}><line x1={px(x1)} y1={px(y1)} x2={px(bx)} y2={px(by)} stroke={stroke} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
    <polygon points={`${px(x2)},${px(y2)} ${px(bx - ey * s)},${px(by + ex * s)} ${px(bx + ey * s)},${px(by - ex * s)}`} fill={stroke} /></g>;
}
export function Dot({ at, r = 4.5, fill = C.a, stroke = C.bg, opacity, hollow }: { at: P; r?: number; hollow?: boolean } & Style) {
  const { X, Y } = usePlot();
  return <circle cx={px(X(at.x))} cy={px(Y(at.y))} r={r} fill={hollow ? C.bg : fill} stroke={hollow ? fill : stroke} strokeWidth={hollow ? 2 : 1.5} opacity={opacity} />;
}
export function Poly({ pts, stroke = C.a, width = 2, dash, fill = 'none', fillOpacity, opacity, close }: { pts: P[]; close?: boolean; fillOpacity?: number } & Style) {
  const { X, Y } = usePlot(); const d = pts.map((q) => `${px(X(q.x))},${px(Y(q.y))}`).join(' ');
  const props = { points: d, stroke, strokeWidth: width, strokeDasharray: dash, fill, fillOpacity, opacity, strokeLinejoin: 'round' as const };
  return close ? <polygon {...props} /> : <polyline {...props} />;
}
export function Ring({ at, r, stroke = C.muted, width = 1.5, dash, fill = 'none', fillOpacity, opacity }: { at: P; r: number; fillOpacity?: number } & Style) {
  const { X, Y, ux, uy } = usePlot(); if (!(r > 0) || !Number.isFinite(r) || r * ux > 1e5) return null;
  return <ellipse cx={px(X(at.x))} cy={px(Y(at.y))} rx={Math.round(r * ux * 100) / 100} ry={Math.round(r * uy * 100) / 100} stroke={stroke} strokeWidth={width} strokeDasharray={dash} fill={fill} fillOpacity={fillOpacity} opacity={opacity} />;
}
/** Arc of radius `rpx` pixels from angle a to angle b (degrees, counter-clockwise when b > a). */
export function Arc({ at, rpx, a, b, stroke = C.b, width = 2, fill = 'none', fillOpacity, opacity }: { at: P; rpx: number; a: number; b: number; fillOpacity?: number } & Style) {
  const { X, Y } = usePlot(); const cx = X(at.x); const cy = Y(at.y); const n = Math.max(2, Math.ceil(Math.abs(b - a) / 4));
  const pts = Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return `${px(cx + rpx * Math.cos(t))},${px(cy - rpx * Math.sin(t))}`; });
  return <g opacity={opacity}>{fill !== 'none' && <polygon points={`${px(cx)},${px(cy)} ${pts.join(' ')}`} fill={fill} fillOpacity={fillOpacity ?? 0.18} />}<polyline points={pts.join(' ')} fill="none" stroke={stroke} strokeWidth={width} /></g>;
}
export function Contour({ segs, stroke = C.a, width = 3, dash, opacity }: { segs: [P, P][] } & Style) {
  const { X, Y } = usePlot();
  return <path d={segs.map(([a, b]) => `M${px(X(a.x))} ${px(Y(a.y))}L${px(X(b.x))} ${px(Y(b.y))}`).join('')} stroke={stroke} strokeWidth={width} strokeDasharray={dash} opacity={opacity} fill="none" strokeLinecap="round" />;
}
/** Path data for y = f(x), broken at gaps, poles and points outside the domain. */
export function fnPath(f: (x: number) => number, c: Pick<Ctx, 'X' | 'Y' | 'h' | 'ux'>, a: number, b: number): string {
  let d = ''; let pen = false; let last = 0; const n = Math.min(900, Math.max(2, Math.ceil(((b - a) * c.ux) / 2)));
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n; const y = f(x);
    if (!Number.isFinite(y)) { pen = false; continue; }
    const v = clamp(c.Y(y), -c.h, 2 * c.h);
    if (pen && Math.abs(v - last) > c.h * 1.8) pen = false;
    d += `${pen ? 'L' : 'M'}${px(c.X(x))} ${px(v)}`; pen = true; last = v;
  }
  return d;
}
export function Fn({ f, from, to, stroke = C.a, width = 2.75, dash, opacity }: { f: (x: number) => number; from?: number; to?: number } & Style) {
  const c = usePlot(); const a = Math.max(from ?? c.x0, c.x0); const b = Math.min(to ?? c.x1, c.x1); if (!(b > a)) return null;
  return <path d={fnPath(f, c, a, b)} stroke={stroke} strokeWidth={width} strokeDasharray={dash} opacity={opacity} fill="none" strokeLinejoin="round" strokeLinecap="round" />;
}
/** Region between f and g on [a,b]. */
export function Fill({ f, g = () => 0, a, b, fill = C.a, opacity = 0.22 }: { f: (x: number) => number; g?: (x: number) => number; a: number; b: number } & Style) {
  const c = usePlot(); const n = 160; const pt = (h: (x: number) => number, i: number) => { const x = a + ((b - a) * i) / n; return `${px(c.X(x))},${px(clamp(c.Y(h(x)), -c.h, 2 * c.h))}`; };
  if (!(b > a)) return null;
  const pts: string[] = []; for (let i = 0; i <= n; i++) pts.push(pt(f, i)); for (let i = n; i >= 0; i--) pts.push(pt(g, i));
  return <polygon points={pts.join(' ')} fill={fill} opacity={opacity} />;
}

/** Small maths markup for SVG labels: z_1, z_{n+1}, q^2, \bar{z}, and \u{v} for an underlined vector. Hebrew text is allowed on its own. */
export function richText(s: string): ReactNode[] {
  const out: ReactNode[] = []; const re = /\\bar\{([^}]*)\}|([_^])(?:\{([^}]*)\}|(.))|\\u\{([^}]*)\}|([^_^\\]+)/g; let m: RegExpExecArray | null; let shift = 0; let i = 0;
  while ((m = re.exec(s))) {
    if (m[1] !== undefined) out.push(<tspan key={i++} dy={-shift}>{m[1]}</tspan>, <tspan key={i++} dx="-0.47em">{'\u02c9'}</tspan>);
    else if (m[2]) { const dy = m[2] === '_' ? 4 : -6; out.push(<tspan key={i++} dy={dy - shift} fontSize="0.8em">{m[3] ?? m[4]}</tspan>); shift = dy; continue; }
    else if (m[5] !== undefined) out.push(<tspan key={i++} dy={-shift} textDecoration="underline">{m[5]}</tspan>);
    else out.push(<tspan key={i++} dy={-shift}>{m[6]}</tspan>);
    shift = 0;
  }
  return out;
}
interface LabelProps { at: P; text: string; dx?: number; dy?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; size?: number }
/** Where the author's dx, dy and anchor put a label; null when its point is outside. */
function homeOf({ at, text, dx = 9, dy = -9, anchor = 'start' }: LabelProps, { X, Y, w, h }: Pick<Ctx, 'X' | 'Y' | 'w' | 'h'>) {
  const x = X(at.x); const y = Y(at.y); if (!(x > -30 && x < w + 30 && y > -30 && y < h + 30)) return null;
  let lx = x + dx; let an = anchor;
  if (an === 'start' && lx > w - 10 - text.length * 5) { lx = Math.min(x - Math.abs(dx), w - 4); an = 'end'; }
  else if (an === 'end' && lx < 10 + text.length * 5) { lx = Math.max(x + Math.abs(dx), 4); an = 'start'; }
  return { x: px(lx), y: px(clamp(y + dy, 14, h - 6)), anchor: an, at: [px(x), px(y)] as [number, number] };
}
const sizeOf = (size = 16) => Math.max(15, size);
/** Labels written directly among the children of a Plot. */
function labelsIn(children: ReactNode, c: Ctx): LabelIn[] {
  return Children.toArray(children).flatMap((k): LabelIn[] => {
    if (!isValidElement<{ children?: ReactNode }>(k)) return [];
    if (k.type !== Label) return labelsIn(k.props.children, c);
    const q = k.props as LabelProps; const o = homeOf(q, c); return o ? [{ text: q.text.replace(/[_^{}]/g, ''), size: sizeOf(q.size), sub: q.text.includes('_'), home: o, at: o.at }] : [];
  });
}
export function Label(props: LabelProps) {
  const { text, fill = C.fg, size } = props; const o = homeOf(props, usePlot()); if (!o) return null;
  const he = /[\u0590-\u05FF]/.test(text);
  return <text className={he ? 'sim-label sim-label-he' : 'sim-label'} x={o.x} y={o.y} data-x={o.x} data-y={o.y} data-anchor={o.anchor} data-px={o.at[0]} data-py={o.at[1]} style={{ fill }} textAnchor={o.anchor} fontSize={sizeOf(size)} direction="ltr">{he ? text : richText(text)}</text>;
}

export interface HandleProps {
  at: P; onMove: (q: P) => void; name: string; valueText?: string; color?: string; step?: number; r?: number;
  /** Custom arrow-key behaviour, e.g. rotate/stretch for polar handles. */
  onArrow?: (dx: number, dy: number) => void; onStart?: () => void; onEnd?: () => void; label?: string; ldx?: number; ldy?: number; square?: boolean;
  /** Id for the `move` prop when it differs from `name`. */ k?: string;
}
/** The rings around the points stop once the student has moved one of them. The attribute is not React's, so a render does not bring them back. */
const used = (el: SVGGElement | null) => el?.ownerSVGElement?.setAttribute('data-used', '');
const showCues = (svg: SVGSVGElement) => { svg.removeAttribute('data-used'); svg.querySelectorAll('.sim-cue').forEach((c) => c.getAnimations().forEach((a) => { a.cancel(); a.play(); })); };
/** Two points can be closer to each other than a finger is wide, and then the upper one hides the lower. The point nearest to the press takes it. */
function nearest(g: SVGGElement, x: number, y: number): SVGGElement {
  const far = (el: SVGGElement) => { const b = el.firstElementChild!.getBoundingClientRect(); return Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y); };
  let best = g, d = Infinity;
  // Within half a pixel they are in the same place, and the upper one, later in the page, is taken.
  g.ownerSVGElement!.querySelectorAll<SVGGElement>('.sim-handle').forEach((el) => { const v = far(el); if (v <= d + 0.5) { best = el; d = Math.min(d, v); } });
  return best;
}
/** When a line appears under the picture the browser scrolls a little to keep the text in place, and the point would slip from under the finger. Not during a drag. */
const holdPage = (on: boolean) => { document.documentElement.style.overflowAnchor = on ? 'none' : ''; };
/** Draggable point: mouse, touch (without trapping page scroll elsewhere) and arrow keys. */
export function Handle({ at, onMove, name, valueText, color = C.a, step = 0.5, r = 8, onArrow, onStart, onEnd, label, ldx = 13, ldy = -12, square, k: kid }: HandleProps) {
  const { move } = useEmbed(); const locked = !!move && !move.includes(kid ?? name);
  const c = usePlot(); const g = useRef<SVGGElement>(null); const off = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => { const el = g.current; if (!el) return; const stop = (e: TouchEvent) => e.preventDefault(); el.addEventListener('touchstart', stop, { passive: false }); return () => el.removeEventListener('touchstart', stop); }, [locked]);
  // A handle that would leave the picture is parked on its edge so it can always be grabbed.
  const X = clamp(c.X(at.x), 6, c.w - 6); const Y = clamp(c.Y(at.y), 6, c.h - 6);
  if (locked) return <g>{square ? <rect x={px(c.X(at.x) - 5)} y={px(c.Y(at.y) - 5)} width="10" height="10" rx="2" fill={color} /> : <circle cx={px(c.X(at.x))} cy={px(c.Y(at.y))} r="5.5" fill={color} stroke={C.bg} strokeWidth="1.5" />}{label && <Label at={at} text={label} dx={ldx} dy={ldy} fill={color} size={18} />}</g>;
  const loc = (e: React.PointerEvent) => { const b = g.current!.ownerSVGElement!.getBoundingClientRect(); const k = c.w / b.width; return { x: (e.clientX - b.left) * k, y: (e.clientY - b.top) * k }; };
  const end = () => { if (off.current) { off.current = null; holdPage(false); onEnd?.(); } };
  return (
    <g ref={g} className="sim-handle" tabIndex={0} role="slider" aria-label={name} aria-valuenow={Math.round(at.x * 100) / 100} aria-valuetext={valueText ?? `${Math.round(at.x * 100) / 100}, ${Math.round(at.y * 100) / 100}`} data-handle={name}
      onPointerDown={(e) => { if (e.button) return;
        const near = nearest(g.current!, e.clientX, e.clientY); if (near !== g.current) { near.dispatchEvent(new PointerEvent('pointerdown', e.nativeEvent)); return; }
        const q = loc(e); off.current = { x: X - q.x, y: Y - q.y }; g.current!.setPointerCapture(e.pointerId); g.current!.focus({ preventScroll: true }); holdPage(true); onStart?.(); }}
      onPointerMove={(e) => { if (!off.current) return; used(g.current); const q = loc(e); onMove(c.inv(clamp(q.x + off.current.x, 0, c.w), clamp(q.y + off.current.y, 0, c.h))); }}
      onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onKeyDown={(e) => {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); used(g.current); const k = e.shiftKey ? 5 : 1;
        if (onArrow) onArrow(d[0] * k, d[1] * k); else onMove(p(at.x + d[0] * k * step, at.y + d[1] * k * step));
      }}>
      <circle cx={px(X)} cy={px(Y)} r="22" fill="transparent" />
      <circle className="sim-cue" cx={px(X)} cy={px(Y)} r={r + 6} stroke={color} aria-hidden="true" />
      <circle className="sim-halo" cx={px(X)} cy={px(Y)} r={r + 6} fill={color} />
      {square ? <rect x={px(X - r)} y={px(Y - r)} width={2 * r} height={2 * r} rx="3" fill={color} stroke={C.bg} strokeWidth="2.5" /> : <circle cx={px(X)} cy={px(Y)} r={r} fill={color} stroke={C.bg} strokeWidth="2.5" />}
      {label && <Label at={c.inv(X, Y)} text={label} dx={ldx} dy={ldy} fill={color} size={18} />}
    </g>
  );
}
