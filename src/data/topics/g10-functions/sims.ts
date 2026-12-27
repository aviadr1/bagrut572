import type { SimInfo } from '../../../lib/plot/registry';

/** Every simulation of the topic: its name, and the texts of the simulations page. The component is drawn in src/components/sims/g10-functions/Sims.astro. */
const sims: SimInfo[] = [
  { name: 'GraphReader', title: 'קוראים גרף', topic: 'g10-functions', tryIt: 'טיילו עם הנקודה לאורך הגרף, ואז החליפו את מה שקוראים: ערך, חיוביות, עלייה או מספר פתרונות.', notice: 'אותו גרף עונה על שאלות שונות. חיוביות ועלייה הן תחומים של $x$, גם כשמסתכלים על גובה.' },
  { name: 'FactGraph', title: 'מציירים גרף לפי תכונות', topic: 'g10-functions', tryIt: 'גררו את חמש הנקודות עד שכל התכונות מתקיימות. אחר כך חפשו גרף שני שמתאים לאותה רשימה.', notice: 'רשימת תכונות קובעת צורה, לא גרף אחד. קודם מסמנים נקודות חובה, ואז בודקים סימן ועלייה ביניהן.' },
  { name: 'LineLab', title: 'ישר לפי שיפוע וגובה התחלתי', topic: 'g10-functions', tryIt: 'העבירו את הישר דרך שתי הנקודות הריקות.', notice: '$b$ הוא גובה על ציר $y$, ו־$m$ הוא מה שקורה לגובה בכל צעד ימינה.' },
  { name: 'ParabolaLab', title: 'פרבולה, קודקוד וציר סימטריה', topic: 'g10-functions', tryIt: 'גררו את $P$ והביטו בנקודה השנייה באותו גובה. אחר כך שנו את $a$, $b$ ו־$c$.', notice: 'ציר הסימטריה תמיד באמצע בין שתי נקודות באותו גובה. $c$ לא משפיע על המקום שלו.' },
  { name: 'GapLab', title: 'הקטע האנכי בין שני גרפים', topic: 'g10-functions', tryIt: 'גררו את הקטע דרך נקודת מפגש, וראו איזה גרף עובר למעלה.', notice: 'אורך הקטע הוא ההפרש בין שני הערכים באותו $x$. הסדר בין הגרפים מתחלף רק במפגש.' },
  { name: 'PowerLab', title: 'חזקות זו מול זו', topic: 'g10-functions', tryIt: 'השוו בין שתי חזקות ב־$x=0.5$ וב־$x=1.5$.', notice: 'בין $0$ ל־$1$ חזקה גבוהה נותנת מספר קטן יותר. מעבר ל־$1$ הסדר מתהפך.' },
  { name: 'MirrorLab', title: 'זוגית, אי־זוגית או לא זו ולא זו', topic: 'g10-functions', tryIt: 'בחרו פונקציה והשוו בין הגובה ב־$x$ לגובה ב־$-x$.', notice: 'כדי לפסול מספיק מקום אחד. כדי לקבוע שהפונקציה זוגית צריך לבדוק $x$ כללי.' },
  { name: 'GraphMover', title: 'מזיזים, משקפים ומותחים גרף', topic: 'g10-functions', tryIt: 'הביאו את הגרף אל הקו המנוקד. נסו להחליט מראש אילו שינויים צריך.', notice: 'מספר מחוץ ל־$f$ משנה גבהים. מספר בתוך הסוגריים מזיז לצדדים, ובכיוון שנראה הפוך.' },
];
export default sims;
