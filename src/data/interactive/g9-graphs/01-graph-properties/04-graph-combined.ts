import { type GuideBehaviors } from '../../decode.ts';
import { VALLEY, wave } from '../../../topics/g9-graphs/graphs';
const f = wave(VALLEY);

export default {
  curve: {
    curve1: f,
  },
} satisfies GuideBehaviors;
