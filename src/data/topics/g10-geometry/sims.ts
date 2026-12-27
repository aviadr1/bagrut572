import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-geometry/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'TriangleLab', title: 'משולש והקווים המיוחדים שלו', topic: 'g10-geometry', tryIt: 'בחרו קו מיוחד, גררו את הקודקודים וחפשו מה נשאר קבוע.', notice: 'התיכונים נפגשים תמיד בתוך המשולש וביחס $2:1$. מפגש הגבהים ומפגש האנכים האמצעיים יוצאים החוצה כשיש זווית קהה.' },
  { name: 'QuadLab', title: 'מרובע שאפשר לגרור', topic: 'g10-geometry', tryIt: 'גררו קודקוד של מרובע כלשהו, ועקבו אחרי הצורה שיוצרים אמצעי הצלעות.', notice: 'תמיד יוצאת מקבילית: כל צלע שלה היא קטע אמצעים במשולש שהאלכסון יוצר, ולכן היא מקבילה לאלכסון ושווה לחציו.' },
  { name: 'SimilarLab', title: 'מכפילים או מוסיפים', topic: 'g10-geometry', tryIt: 'בנו משולש גדול מתוך קטן: פעם מוסיפים לכל צלע אותו אורך, ופעם כופלים את כולן באותו מספר.', notice: 'רק הכפל שומר על הזוויות. לכן משולשים דומים מתוארים ביחס, ולא בהפרש.' },
];
export default sims;
