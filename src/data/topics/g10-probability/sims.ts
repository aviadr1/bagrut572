import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-probability/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'RollLab', title: 'מעבדת הטלות', topic: 'g10-probability', tryIt: 'הטילו $10$ פעמים, ואחר כך $1000$. השוו בין העמודות לקו המקווקו.', notice: 'בהתחלה העמודות קופצות. אחרי הרבה הטלות השכיחות היחסית מתייצבת קרוב להסתברות.' },
  { name: 'GroupLens', title: 'מסתכלים רק על קבוצה', topic: 'g10-probability', tryIt: 'בחרו קבוצה אחת בטבלה ובדקו במה מחלקים עכשיו.', notice: 'המידע ״ידוע ש...״ מקטין את המכנה לסכום של שורה או עמודה. החלפת התפקידים משנה את המכנה, ולכן גם את התוצאה.' },
  { name: 'BoxDraw', title: 'מה נשאר בקופסה', topic: 'g10-probability', tryIt: 'הוציאו כדור עם החזרה ובלי החזרה, והשוו את הקופסה לפני הכדור השני.', notice: 'בלי החזרה משתנים גם המונה וגם המכנה.' },
  { name: 'TreeFlow', title: 'אלף יורדים בעץ', topic: 'g10-probability', tryIt: 'שנו את החלק של כל מקור, ובדקו מאיפה מגיעים אלה שמסומנים בצבע.', notice: 'התוצאה הכוללת נמצאת תמיד בין שני האחוזים, קרוב יותר למקור הגדול.' },
];
export default sims;
