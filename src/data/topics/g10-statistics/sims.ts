import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-statistics/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'DataLine', title: 'נתונים על ציר', topic: 'g10-statistics', tryIt: 'גררו נקודה אחת רחוק מהאחרות, ואז קרבו את כולן לממוצע.', notice: 'הממוצע מגיב לכל תזוזה. החציון תלוי רק באמצע. סטיית התקן קטנה כשהנקודות מתקרבות לממוצע.' },
  { name: 'GroupWidth', title: 'רוחב הקבוצות בהיסטוגרמה', topic: 'g10-statistics', tryIt: 'החליפו את רוחב הקבוצה מ־$30$ ל־$10$ ול־$5$.', notice: 'הנתונים לא משתנים. קבוצות רחבות מסתירות פרטים, וקבוצות צרות מדי מראות רעש.' },
  { name: 'CutAxis', title: 'ציר שלא מתחיל באפס', topic: 'g10-statistics', tryIt: 'הזיזו את תחילת הציר מ־$50$ ל־$0$.', notice: 'המספרים קבועים, אבל יחס הגבהים משתנה. רק ציר שמתחיל ב־$0$ שומר על היחס האמיתי.' },
];
export default sims;
