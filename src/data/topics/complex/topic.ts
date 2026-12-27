import type { Topic } from '../types';

const topic: Topic = {
  id: 'complex',
  title: 'מספרים מרוכבים',
  blurb: 'הצגה אלגברית וקוטבית, מישור גאוס, דה־מואבר, שורשים ומקומות גאומטריים.',
  ready: true,
  lessons: [
    'complex/01-algebraic-form',
    'complex/02-gauss-plane',
    'complex/03-polar-form',
    'complex/04-de-moivre',
    'complex/05-roots',
    'complex/06-equations',
    'complex/07-loci',
  ],
};
export default topic;
