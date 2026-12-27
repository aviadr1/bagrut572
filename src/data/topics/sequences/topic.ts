import type { Topic } from '../types';

const topic: Topic = {
  id: 'sequences',
  title: 'סדרות הנדסיות',
  blurb: 'איבר כללי, סכום סופי, סדרה אינסופית מתכנסת וכללי נסיגה: הבסיס לשאלות המשולבות.',
  ready: true,
  lessons: [
    'sequences/01-basics',
    'sequences/02-finite-sum',
    'sequences/03-infinite-sum',
    'sequences/04-recursion-and-subsequences',
  ],
};
export default topic;
