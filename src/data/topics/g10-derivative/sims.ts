import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-derivative/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'SecantTangent', title: 'ממיתר למשיק', topic: 'g10-derivative', tryIt: 'קרבו את $B$ אל $A$ מימין, ואחר כך משמאל.', notice: 'השיפוע בין שתי הנקודות מתקרב למספר אחד משני הצדדים. המספר הזה הוא שיפוע המשיק.' },
  { name: 'PolyDerivative', title: 'פולינום והנגזרת שלו', topic: 'g10-derivative', tryIt: "גררו את הנקודה על $f$ ועקבו אחרי הגובה בגרף של $f'$.", notice: "השיפוע למעלה הוא הגובה למטה. קיצון של $f$ נמצא במקום שבו $f'$ חוצה את הציר, ולא במקום שבו היא רק נוגעת בו." },
  { name: 'LevelLine', title: 'כמה פתרונות יש למשוואה', topic: 'g10-derivative', tryIt: 'הרימו את הישר $y=k$ לאט, וספרו נקודות חיתוך.', notice: 'מספר הפתרונות משתנה רק בגבהים של נקודות הקיצון.' },
];
export default sims;
