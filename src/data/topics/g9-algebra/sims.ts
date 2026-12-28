import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g9-algebra/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'SquareAreaLab', title: 'שטח של כפל מקוצר', topic: 'g9-algebra', tryIt: 'שנו את $a$ ו־$b$ ועקבו אחרי ארבעת החלקים של $(a+b)^2$, ואז עברו ל־$a^2-b^2$ וראו איך הריבוע החתוך מסתדר מחדש למלבן.', notice: 'ב־$(a+b)^2$ תמיד נוספים שני פסים של $ab$ ולא רק ריבוע הפינה $b^2$. ב־$a^2-b^2$ הפס שנגזר מתחבר הצידה למלבן שצלעותיו $a+b$ ו־$a-b$.' },
];
export default sims;
