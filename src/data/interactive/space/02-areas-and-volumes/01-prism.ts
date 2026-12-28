import { type GuideBehaviors, type GuideRecord, widgetSettings } from '../../decode.ts';
import { type Mark, type XY } from '../../types';
import { pick, solidWidget, degrees, type Body } from '../solid';
const FOLDS = [0, 8, 25, 40];
const net: Mark[] = [
  ...[8, 17, 15].map((w, i): Mark => ({ m: 'poly', pts: [[FOLDS[i], 0], [FOLDS[i] + w, 0], [FOLDS[i] + w, 9], [FOLDS[i], 9]] as XY[], close: true, color: 'fg' })),
  ...[8, 17, 15].map((w, i): Mark => ({ m: 'text', at: [FOLDS[i] + w / 2, 10.5], text: String(w) })),
  { m: 'text', at: [-2.2, 4], text: '9' },
];
const TENT: Body = { pts: { A: [0, -5, 0], B: [0, 5, 0], C: [0, 0, 12], "A'": [20, -5, 0], "B'": [20, 5, 0], "C'": [20, 0, 12] }, faces: ['ABC', "A'B'C'", "ABB'A'", "BCC'B'", "CAA'C'"] };
const FACES = ["ABB'A'", "BCC'B'", "A'B'C'"];

export default function behaviors(guide: GuideRecord): GuideBehaviors {
  const widget5 = solidWidget(widgetSettings(guide, 5), TENT,
    ({ k }) => ({ fill: [[FACES[k], 'a']] }),
    { read: ({ k }) => [k === 2 ? 'צורת הפאה: משולש' : 'צורת הפאה: מלבן'] });
  return {
    draw: {
      draw1: ({ l }) => [{ m: 'poly', pts: [[0, 0], [l, 0], [l, 9], [0, 9]], close: true, fill: true, color: 'a' }, ...net, { m: 'arrow', a: [0, -1.8], b: [l, -1.8], color: 'a' }],
      draw2: widget5.draw,
    },
    read: {
      read1: widget5.read!,
    },
    format: {
      format1: pick(FACES),
      format2: degrees,
    },
  };
}
