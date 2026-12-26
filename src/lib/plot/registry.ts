import type { TopicId } from '../../data/curriculum';
/** Text of the gallery page: what each simulation asks you to try, and what to notice. Math in $...$. */
export interface SimInfo { name: string; title: string; topic: TopicId; tryIt: string; notice: string }
export const SIMS: SimInfo[] = [
  { name: 'GeometricBars', title: 'סדרה הנדסית כעמודות', topic: 'sequences', tryIt: 'גררו את הראש של $a_2$ מעל $a_1$, מתחתיו ומתחת לציר.', notice: 'שני איברים קובעים הכול. הסימן של $q$ קובע אם הסימנים מתחלפים, והגודל $|q|$ קובע אם האיברים דועכים.' },
  { name: 'InfiniteSquares', title: 'סכום אינסופי כשטח', topic: 'sequences', tryIt: 'הוסיפו צעדים עד שלא רואים יותר לבן, ואז עברו לשורת הריבועים.', notice: 'השארית היא $q^n$, והיא שואפת ל־$0$. סכום השטחים וסכום הצלעות הם שתי סדרות שונות, עם מנות $q^2$ ו־$q$.' },
  { name: 'GaussPlane', title: 'מישור גאוס', topic: 'complex', tryIt: 'גררו את $z$ בין הרביעים והשוו בין הזווית שבציור לזו של המחשבון.', notice: 'הצמוד הוא שיקוף בציר הממשי, וההופכי נמצא על אותה קרן כמו הצמוד.' },
  { name: 'ComplexMultiply', title: 'כפל כסיבוב ומתיחה', topic: 'complex', tryIt: 'בחרו $w$ והפעילו את הכפל על כל הרשת.', notice: 'הזוויות מתחברות והמודולים מוכפלים. הרשת נשארת ריבועית: רק מסתובבת וגדלה.' },
  { name: 'DeMoivre', title: 'משפט דה־מואבר', topic: 'complex', tryIt: 'בנו את $z^n$ צעד צעד, והגדילו את $n$ עד שהזווית עוברת סיבוב שלם.', notice: 'רק שארית הזווית אחרי חלוקה ב־$360^\\circ$ קובעת את הכיוון.' },
  { name: 'RootsOfUnity', title: 'שורשים מסדר $n$', topic: 'complex', tryIt: 'מצאו את השורשים בגרירה, ואז עברו למבט "סדרה הנדסית".', notice: 'השורשים הם קודקודי מצולע משוכלל, סדרה הנדסית עם $q=\\text{cis}\\frac{360^\\circ}{n}$, וסכומם $0$.' },
  { name: 'LociExplorer', title: 'מקומות גאומטריים במישור גאוס', topic: 'complex', tryIt: 'סמנו נקודות שמקיימות את התנאי, נחשו את הצורה ורק אז גלו אותה.', notice: '$|z-a|$ הוא מרחק. ברגע שקוראים את התנאי כמשפט על מרחקים, הצורה ברורה גם בלי אלגברה.' },
  { name: 'GeometricSpiral', title: 'איברי הסדרה כספירלה', topic: 'complex-sequences', tryIt: 'גררו את $q$ דרך מעגל היחידה, מבפנים החוצה.', notice: 'על המעגל עצמו, כשהזווית מחלקת סיבובים שלמים, הספירלה נסגרת למצולע משוכלל.' },
  { name: 'ComplexSumPath', title: 'מסלול הסכומים', topic: 'complex-sequences', tryIt: 'הוסיפו איברים זה אחר זה עבור $|q|<1$, ואחר כך עבור $|q|=1$.', notice: 'המסלול מתכנס אל $\\frac{a_1}{1-q}$ או סובב סביב אותה נקודה. מצולע סגור פירושו סכום $0$.' },
];
