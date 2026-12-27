import { C, Seg } from '../../../lib/plot/Plot';
import { p } from '../../../lib/plot/math';
/** A line on every whole number. The grid of Plot skips numbers on a phone, and here students count squares. */
export const Cells = ({ x, y }: { x: [number, number]; y: [number, number] }) => {
  const whole = ([a, b]: [number, number]) => Array.from({ length: Math.floor(b) - Math.ceil(a) + 1 }, (_, i) => Math.ceil(a) + i);
  return <g aria-hidden="true">{whole(x).map((v) => <Seg key={`x${v}`} a={p(v, y[0])} b={p(v, y[1])} stroke={C.grid} width={1} />)}{whole(y).map((v) => <Seg key={`y${v}`} a={p(x[0], v)} b={p(x[1], v)} stroke={C.grid} width={1} />)}</g>;
};
