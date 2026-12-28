import { type GuideBehaviors } from '../../decode.ts';
import { asMarks, sheet } from '../../../topics/g10-probability/figs';
const r = String.raw;
const ALL = 'סך הכול';
const dogs = (o: { on?: string[]; off?: string[] } = {}) => sheet(['גורים', 'בוגרים', ALL], [['מחוסנים', '12', '30', '42'], ['לא מחוסנים', '8', '10', '18'], [ALL, '20', '40', '60']], 'כלבים. מחוסנים: 12 גורים, 30 בוגרים, 42. לא מחוסנים: 8 גורים, 10 בוגרים, 18. סכומים 20, 40, 60', o);
const OFF: string[][] = [[], ['0,1', '1,1', '2,1', '0,2', '1,2', '2,2'], ['0,0', '1,0', '2,0', '0,2', '1,2', '2,2'], ['1,0', '1,1', '1,2', '2,0', '2,1', '2,2'], ['0,0', '0,1', '0,2', '2,0', '2,1', '2,2']];
const SIZE = [60, 20, 40, 42, 18], NAME = ['כולם', 'גורים', 'בוגרים', 'מחוסנים', 'לא מחוסנים'];
const KEEP: string[][] = [['2,2'], ['0,0', '1,0'], ['0,1', '1,1'], ['0,0', '0,1'], ['1,0', '1,1']];

export default {
  draw: {
    draw1: ({ g }) => asMarks(dogs({ on: KEEP[g], off: OFF[g] })),
  },
  read: {
    read1: ({ g }) => [r`בקבוצה הזאת $${SIZE[g]}$ כלבים`],
  },
  format: {
    format1: (v) => `\\text{${NAME[v]}}`,
  },
} satisfies GuideBehaviors;
