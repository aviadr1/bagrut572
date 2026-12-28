import { type GuideBehaviors } from '../../decode.ts';
import { TRAIL, wave } from '../../../topics/g9-graphs/graphs';
const f = wave(TRAIL);

export default {
  curve: {
    curve1: f,
    curve2: f,
  },
} satisfies GuideBehaviors;
