import { type GuideBehaviors } from '../../decode.ts';
import { type Mark } from '../../types';
import { tan } from '../../../topics/g10-trig/draw';
const r = String.raw;
const h = 2.5 * tan(64);

export default {
  draw: {
    draw1: ({ e, f }) => {
          const m: Mark[] = [
            { m: 'poly', pts: [[0, 0], [12, 0], [9.5, h], [2.5, h]], close: true, fill: true, color: 'a' },
            { m: 'seg', a: [2.5, h], b: [e!, 0], color: 'b', width: 3 }, { m: 'seg', a: [9.5, h], b: [f!, 0], color: 'b', width: 3 },
            { m: 'text', at: [6, h + 0.55], text: '7' },
            { m: 'text', at: [e! / 2, -0.8], text: `${e}` }, { m: 'text', at: [(e! + f!) / 2, -0.8], text: `${f! - e!}` }, { m: 'text', at: [(12 + f!) / 2, -0.8], text: `${12 - f!}` },
          ];
          return m;
        },
  },
  read: {
    read1: ({ e, f }) => [r`$${e}+${f! - e!}+${12 - f!}=12$`],
  },
  predicate: {
    predicate1: ({ e, f }) => f! - e! === 7,
  },
} satisfies GuideBehaviors;
