import { type GuideBehaviors } from '../../decode.ts';
import { asMarks, sheet } from '../../../topics/g10-probability/figs';
const r = String.raw;
const ALL = 'סך הכול';
const camp = (a: string[], b: string[], c: string[], alt: string, on: string[] = []) => sheet(['ציור', 'מוזיקה', ALL], [['בנות', ...a], ['בנים', ...b], [ALL, ...c]], alt, { on });

export default {
  draw: {
    draw1: ({ k }) => asMarks(camp([`${k}`, `${22 - k}`, '22'], [`${25 - k}`, `${k - 7}`, '18'], ['25', '15', '40'], '', ['0,0'])),
  },
  read: {
    read1: ({ k }) => [r`בנים בציור: $25-${k}=${25 - k}$`],
  },
} satisfies GuideBehaviors;
