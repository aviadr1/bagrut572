import type { TopicId } from '../../data/curriculum';
import { defaults } from '../../data/topics/collect';
/** Text of the gallery page: what each simulation asks you to try, and what to notice. Math in $...$. */
export interface SimInfo { name: string; title: string; topic: TopicId; tryIt: string; notice: string }
const OWN: SimInfo[] = [
  { name: 'GeometricBars', title: 'סדרה הנדסית כעמודות', topic: 'sequences', tryIt: 'גררו את הראש של $a_2$ מעל $a_1$, מתחתיו ומתחת לציר.', notice: 'שני איברים קובעים הכול. הסימן של $q$ קובע אם הסימנים מתחלפים, והגודל $|q|$ קובע אם האיברים דועכים.' },
  { name: 'InfiniteSquares', title: 'סכום אינסופי כשטח', topic: 'sequences', tryIt: 'הוסיפו צעדים עד שלא רואים יותר שטח לא צבוע, ואז עברו לשורת הריבועים.', notice: 'השארית היא $q^n$, והיא שואפת ל־$0$. סכום השטחים וסכום הצלעות הם שתי סדרות שונות, עם מנות $q^2$ ו־$q$.' },
  { name: 'GaussPlane', title: 'מישור גאוס', topic: 'complex', tryIt: 'גררו את $z$ בין הרביעים והשוו בין הזווית שבציור לזו של המחשבון.', notice: 'הצמוד הוא שיקוף בציר הממשי, וההופכי נמצא על אותה קרן כמו הצמוד.' },
  { name: 'ComplexMultiply', title: 'כפל כסיבוב ומתיחה', topic: 'complex', tryIt: 'בחרו $w$ והפעילו את הכפל על כל הרשת.', notice: 'הזוויות מתחברות והמודולים מוכפלים. הרשת נשארת ריבועית: רק מסתובבת וגדלה.' },
  { name: 'DeMoivre', title: 'משפט דה־מואבר', topic: 'complex', tryIt: 'בנו את $z^n$ צעד צעד, והגדילו את $n$ עד שהזווית עוברת סיבוב שלם.', notice: 'רק שארית הזווית אחרי חלוקה ב־$360^\\circ$ קובעת את הכיוון.' },
  { name: 'RootsOfUnity', title: 'שורשים מסדר $n$', topic: 'complex', tryIt: 'מצאו את השורשים בגרירה, ואז עברו למבט "סדרה הנדסית".', notice: 'השורשים הם קודקודי מצולע משוכלל, סדרה הנדסית עם $q=\\text{cis}\\frac{360^\\circ}{n}$, וסכומם $0$.' },
  { name: 'LociExplorer', title: 'מקומות גאומטריים במישור גאוס', topic: 'complex', tryIt: 'סמנו נקודות שמקיימות את התנאי, נחשו את הצורה ורק אז גלו אותה.', notice: '$|z-a|$ הוא מרחק. ברגע שקוראים את התנאי כמשפט על מרחקים, הצורה ברורה גם בלי אלגברה.' },
  { name: 'GeometricSpiral', title: 'איברי הסדרה כספירלה', topic: 'complex-sequences', tryIt: 'גררו את $q$ דרך מעגל היחידה, מבפנים החוצה.', notice: 'על המעגל עצמו, כשהזווית מחלקת סיבובים שלמים, הספירלה נסגרת למצולע משוכלל.' },
  { name: 'ComplexSumPath', title: 'מסלול הסכומים', topic: 'complex-sequences', tryIt: 'הוסיפו איברים זה אחר זה עבור $|q|<1$, ואחר כך עבור $|q|=1$.', notice: 'המסלול מתכנס אל $\\frac{a_1}{1-q}$ או סובב סביב אותה נקודה. מצולע סגור פירושו סכום $0$.' },
  { name: 'DotProduct', title: 'מכפלה סקלרית כהיטל', topic: 'vectors', tryIt: 'גררו את $\\underline v$ לאורך הקו המקווקו.', notice: 'רק החלק של $\\underline v$ שבכיוון $\\underline u$ משפיע על המכפלה. כשההיטל נעלם, הווקטורים מאונכים.' },
  { name: 'VectorAdd3D', title: 'צירוף של $\\underline u,\\underline v,\\underline w$', topic: 'vectors', tryIt: 'הגיעו לנקודת היעד בשלושה צעדים, ואז החליפו מתיבה למקבילון.', notice: 'המקדמים נקבעים רק מהיחסים על הקטעים. כל מסלול מ־$A$ אל $M$ נותן אותו צירוף.' },
  { name: 'PlaneLine3D', title: 'ישר ומישור', topic: 'vectors', tryIt: 'שנו את כיוון הישר עד ש־$\\underline n\\cdot\\underline u=0$, ואז הזיזו את $A$.', notice: 'כיוון המאונך לנורמל פירושו ישר מקביל למישור או מוכל בו. ההצבה של נקודה אחת מכריעה.' },
  { name: 'SolidAngles', title: 'זוויות בגופים', topic: 'space', tryIt: 'סובבו את הפירמידה והשוו בין זווית המקצוע לזווית הפאה.', notice: 'בכל המקרים מורידים אנך ומוצאים משולש ישר זווית אחד. המשך הדרך הוא טריגונומטריה במישור.' },
  { name: 'ConicExplorer', title: 'חתכי חרוט לפי מרחקים', topic: 'analytic', tryIt: 'גררו את $M$ וצפו בשני הפסים שמתחת לציור.', notice: 'באליפסה סכום אורכי הפסים קבוע, בהיפרבולה ההפרש קבוע, ובפרבולה הם שווים.' },
  { name: 'LocusBuilder', title: 'בונים מקום גאומטרי', topic: 'analytic', tryIt: 'הריצו את $M$, נחשו את העקומה, ורק אז פתחו את המשוואה.', notice: 'השיטה קבועה: מסמנים $P(x,y)$, מבטאים את $M$ בעזרת $P$ ומציבים במשוואה של $M$.' },
  { name: 'ExpLogGraph', title: 'מעריכית, לוגריתם והולדת $e$', topic: 'exp-log', tryIt: 'שנו את הבסיס $b$ וחפשו שיפוע $1$ בנקודה $(0,1)$.', notice: 'השיפוע ב־$0$ הוא $\\ln b$. הבסיס היחיד שנותן $1$ הוא $e$, ולכן $(e^x)\'=e^x$.' },
  { name: 'DerivativeLink', title: 'הקשר בין $f$, $f\'$ ו־$f\'\'$', topic: 'exp-log', tryIt: 'גררו את $x$ והשוו בין שלושת הגרפים. אחר כך עברו לזיהוי.', notice: 'קיצון של $f$ הוא חיתוך של $f\'$ עם הציר, ופיתול של $f$ הוא קיצון של $f\'$.' },
  { name: 'AreaIntegral', title: 'שטח ואינטגרל', topic: 'exp-log', tryIt: 'הגדילו את מספר המלבנים, ואז גררו את הגבולות.', notice: 'האינטגרל סופר שטח מתחת לציר כשלילי. לשטח גאומטרי מפצלים בנקודות החיתוך.' },
  { name: 'TransformLab', title: 'מעבדת טרנספורמציות', topic: 'exp-log', tryIt: 'התאימו את הגרף לגרף המטרה.', notice: 'שינוי בתוך הסוגריים פועל על $x$ ובכיוון ההפוך; שינוי מחוץ לפונקציה פועל על $y$.' },
  { name: 'GrowthDecay', title: 'גדילה ודעיכה', topic: 'growth', tryIt: 'גררו את $t$ ובדקו כמה זמן עובר בין הכפלה להכפלה.', notice: 'זמן ההכפלה (או מחצית החיים) לא תלוי בכמות ההתחלתית ולא ברגע שבו מתחילים.' },
];
/** Together with topics/<id>/sims.ts of every later topic. */
export const SIMS: SimInfo[] = [...OWN, ...defaults(import.meta.glob<{ default: SimInfo[] }>('../../data/topics/*/sims.ts', { eager: true })).flat()];
