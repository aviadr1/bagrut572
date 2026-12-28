import { type GuideBehaviors } from '../../decode.ts';
import { cells, dot, poly, seg } from '../kit';
export default {
  draw: {
    draw1: ({ h }) => [...cells([-4.6, 4.6], [-4.4, 4.4]), poly([[-2, 0], [0, h], [2, 0], [0, -h]]), seg([-2, 0], [2, 0], 'd', true), seg([0, h], [0, -h], 'e', true), dot('A', [-2, 0], 'a'), dot('C', [2, 0], 'a'), dot('D', [0, -h])],
  },
  read: {
    read1: ({ h }) => [`$AB^2=${4 + h * h}$, וכל שאר הצלעות כמוה`, `$AC=4$, $\\;BD=${2 * h}$`],
  },
} satisfies GuideBehaviors;
