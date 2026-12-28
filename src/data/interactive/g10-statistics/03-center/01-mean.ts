import { type GuideBehaviors } from '../../decode.ts';
import { barMarks } from '../../../topics/g10-statistics/marks';
const r = String.raw;
const NAMES = ['רון', 'מאיה', 'גיל'];

export default {
  draw: {
    draw1: ({ m, g }) => barMarks([9 - m! - g!, 2 + m!, 4 + g!], NAMES),
  },
  read: {
    read1: ({ m, g }) => [r`סך הכול: $${9 - m! - g!}+${2 + m!}+${4 + g!}=15$`],
  },
  predicate: {
    predicate1: ({ m, g }) => 9 - m! - g! < 5,
    predicate2: ({ m, g }) => 9 - m! - g! > 5,
    predicate3: ({ m, g }) => 9 - m! - g! === 5,
  },
} satisfies GuideBehaviors;
