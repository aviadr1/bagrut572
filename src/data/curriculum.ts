/** Single source of truth for topics and lessons. Lesson id === path of the mdx file under src/content/lessons. */
export type TopicId = 'sequences' | 'complex' | 'complex-sequences' | 'vectors' | 'space' | 'analytic' | 'exp-log' | 'growth';
export interface Topic {
  id: TopicId; title: string; blurb: string;
  /** exam chapter in 572; null = background from 571 needed for 572 */
  chapter: 'א' | 'ב' | null;
  lessons: string[];
}
/** In the order of the exam: chapter א, chapter ב, then the background topic. Every list on the site follows it. */
export const TOPICS: Topic[] = [
  { id: 'analytic', title: 'הנדסה אנליטית', chapter: 'א',
    blurb: 'ישר, מעגל, פרבולה, אליפסה, היפרבולה ומקומות גאומטריים.',
    lessons: ['analytic/01-line-and-circle', 'analytic/02-parabola', 'analytic/03-ellipse', 'analytic/04-hyperbola', 'analytic/05-loci'] },
  { id: 'vectors', title: 'וקטורים', chapter: 'א',
    blurb: 'וקטורים גאומטריים ואלגבריים, ישרים ומישורים, זוויות ומרחקים.',
    lessons: ['vectors/01-geometric-vectors', 'vectors/02-dot-product', 'vectors/03-lines-and-planes', 'vectors/04-relations-and-angles', 'vectors/05-distances'] },
  { id: 'space', title: 'הנדסת המרחב', chapter: 'א',
    blurb: 'תיבה, מנסרה ופירמידה: זוויות, שטחים ונפחים.',
    lessons: ['space/01-angles-in-solids', 'space/02-areas-and-volumes'] },
  { id: 'complex', title: 'מספרים מרוכבים', chapter: 'א',
    blurb: 'הצגה אלגברית וקוטבית, מישור גאוס, דה־מואבר, שורשים ומקומות גאומטריים.',
    lessons: ['complex/01-algebraic-form', 'complex/02-gauss-plane', 'complex/03-polar-form', 'complex/04-de-moivre', 'complex/05-roots', 'complex/06-equations', 'complex/07-loci'] },
  { id: 'complex-sequences', title: 'מרוכבים בסדרה הנדסית', chapter: 'א',
    blurb: 'כשהמנה מרוכבת: ספירלות, מצולעים, סכומים ושורשי יחידה. השילוב שנשאר במיקוד 2027.',
    lessons: ['complex-sequences/01-spirals', 'complex-sequences/02-sums', 'complex-sequences/03-roots-as-sequence', 'complex-sequences/04-exam-strategy'] },
  { id: 'exp-log', title: 'פונקציות מעריכיות ולוגריתמיות', chapter: 'ב',
    blurb: 'נגזרות, חקירה מלאה, אינטגרלים, טרנספורמציות ובעיות קיצון.',
    lessons: ['exp-log/01-exponential', 'exp-log/02-logarithmic', 'exp-log/03-investigation', 'exp-log/04-integrals', 'exp-log/05-derivative-graphs', 'exp-log/06-optimization'] },
  { id: 'growth', title: 'גדילה ודעיכה', chapter: 'ב',
    blurb: 'מודל מעריכי, זמן מחצית חיים ושאלות מילוליות.',
    lessons: ['growth/01-models'] },
  { id: 'sequences', title: 'סדרות הנדסיות', chapter: null,
    blurb: 'איבר כללי, סכום סופי, סדרה אינסופית מתכנסת וכללי נסיגה: הבסיס לשאלות המשולבות.',
    lessons: ['sequences/01-basics', 'sequences/02-finite-sum', 'sequences/03-infinite-sum', 'sequences/04-recursion-and-subsequences'] },
];
export const topicOf = (id: string) => TOPICS.find((t) => t.id === id);
export const ALL_LESSONS = TOPICS.flatMap((t) => t.lessons);
