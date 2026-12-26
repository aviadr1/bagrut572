import type { ReactNode } from 'react';
import { richText } from '../../lib/plot/Plot';
import './TermRow.css';

type Tone = 1 | 2 | 3 | 4 | 5;
interface Props {
  alt: string;
  cells: string[];                                                            // a_1, 12, … (richText: a_1, q^2)
  arcs?: { from: number; to: number; label: string; color?: Tone }[];         // cell numbers, from 1; drawn above
  groups?: { from: number; to: number; label: string; color?: Tone }[];       // tinted cells with a bracket below
  tones?: (Tone | undefined)[];                                               // tint single cells
  caption?: ReactNode;
}
const CELL = 42, PAD = 6, BOX = 34;

/** Static picture of consecutive terms: steps between them as arcs, parts of the sum as groups. */
export default function TermRow({ alt, cells, arcs = [], groups = [], tones = [], caption }: Props) {
  const mid = (i: number) => PAD + (i - 0.5) * CELL;
  const rise = (a: { from: number; to: number }) => 14 + 9 * Math.abs(a.to - a.from);
  const top = arcs.length ? Math.max(...arcs.map(rise)) + 20 : 6;
  const w = cells.length * CELL + 2 * PAD, h = top + BOX + (groups.length ? 38 : 6);
  const tint = (i: number) => groups.find((g) => i >= g.from && i <= g.to)?.color ?? 1;
  return (
    <figure className="term-row" dir="ltr">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={alt}>
        {arcs.map((a, k) => {
          const x1 = mid(a.from) + 3, x2 = mid(a.to) - 3, up = rise(a), color = `var(--plot-${a.color ?? 2})`;
          return <g key={k}>
            <path d={`M${x1} ${top - 3}Q${(x1 + x2) / 2} ${top - 2 * up + 8} ${x2} ${top - 5}`} fill="none" stroke={color} strokeWidth="2" />
            <polygon points={`${x2 + 1},${top - 1} ${x2 - 7},${top - 7} ${x2 + 2},${top - 10}`} fill={color} />
            <text x={(x1 + x2) / 2} y={top - up - 1} fill={color} className="arc-label">{richText(a.label)}</text>
          </g>;
        })}
        {cells.map((c, i) => {
          const inside = tones[i] !== undefined || groups.some((g) => i + 1 >= g.from && i + 1 <= g.to), color = inside ? `var(--plot-${tones[i] ?? tint(i + 1)})` : 'var(--plot-axis)';
          return <g key={i}>
            <rect x={mid(i + 1) - CELL / 2 + 2} y={top} width={CELL - 4} height={BOX} rx="4" fill={inside ? color : 'none'} fillOpacity=".14" stroke={color} strokeWidth="1.4" />
            <text x={mid(i + 1)} y={top + BOX / 2 + 5}>{richText(c)}</text>
          </g>;
        })}
        {groups.map((g, k) => {
          const x1 = mid(g.from) - CELL / 2 + 4, x2 = mid(g.to) + CELL / 2 - 4, y = top + BOX + 5, color = `var(--plot-${g.color ?? 1})`;
          return <g key={k}><path d={`M${x1} ${y}v6H${x2}v-6`} fill="none" stroke={color} strokeWidth="2" /><text x={(x1 + x2) / 2} y={y + 25} fill={color} className="arc-label">{richText(g.label)}</text></g>;
        })}
      </svg>
      {caption && <figcaption dir="rtl">{caption}</figcaption>}
    </figure>
  );
}
