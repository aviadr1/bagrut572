import type { Topic } from '../types';

const topic: Topic = {
  id: 'exp-log',
  title: 'פונקציות מעריכיות ולוגריתמיות',
  short: 'מעריכי ולוגריתמי',
  blurb: 'נגזרות, חקירה מלאה, אינטגרלים, טרנספורמציות ובעיות קיצון.',
  ready: true,
  lessons: [
    'exp-log/01-exponential',
    'exp-log/02-logarithmic',
    'exp-log/03-investigation',
    'exp-log/04-integrals',
    'exp-log/05-derivative-graphs',
    'exp-log/06-optimization',
  ],
};
export default topic;
