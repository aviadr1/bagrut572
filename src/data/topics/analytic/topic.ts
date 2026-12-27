import type { Topic } from '../types';

const topic: Topic = {
  id: 'analytic',
  title: 'הנדסה אנליטית',
  blurb: 'ישר, מעגל, פרבולה, אליפסה, היפרבולה ומקומות גאומטריים.',
  ready: true,
  lessons: [
    'analytic/01-line-and-circle',
    'analytic/02-parabola',
    'analytic/03-ellipse',
    'analytic/04-hyperbola',
    'analytic/05-loci',
  ],
};
export default topic;
