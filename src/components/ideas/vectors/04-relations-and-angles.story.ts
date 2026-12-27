/** Numbers and replies of the page "במרחב, להתפספס זה הכלל". */
import type { Said } from '../Story';
import { near, p, rad, v3, type P, type V3 } from '../../../lib/plot/math';
import { answer } from './moment';

/** l1: t(1,1,1) and l2: (3,0,1) + s(-1,2,0). They are skew. */
export const L1 = { a: [0, 0, 0] as V3, u: [1, 1, 1] as V3 }; export const L2 = { a: [3, 0, 1] as V3, u: [-1, 2, 0] as V3 };
export const bead = (l: { a: V3; u: V3 }, t: number): V3 => v3.add(l.a, v3.mul(l.u, t));
export const equal = (t: number, s: number): boolean[] => { const a = bead(L1, t); const b = bead(L2, s); return a.map((x, i) => near(x, b[i]!)); };
export type BeadGuess = 'one' | 'two' | 'three';
export const beadReply = (g: BeadGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הזיזו את שני החרוזים.', todo: 'הזיזו את החרוזים עד ששתי שורות בטבלה מסומנות יחד. אפשר להתחיל ב־$t=2$.',
  said: { one: 'ניחשתם אחד.', two: 'ניחשתם שניים.', three: 'ניחשתם את שלושתם.' },
  end: { one: 'הצלחתם להשוות שניים. יש שני מחוונים, ולכן אפשר לקיים שתי דרישות. לשלישית לא נשאר מה להזיז.', two: 'שני מחוונים מקיימים שתי דרישות, והשלישית לא מתקיימת. נסו זוג אחר של שיעורים, וגם שם השלישי ייכשל.', three: 'שניים הצלחתם להשוות, אבל השלישי נשאר שונה, וכל תיקון שלו מקלקל את האחרים. כדי שגם הוא יתאים צריך ישרים מיוחדים.' },
});

/** Angle of a pole with the floor when the angle between its arrow and the normal is `deg` (0..180). */
export const withFloor = (deg: number): number => Math.abs(90 - deg);
export const LEANS = [0, 30, 60, 90] as const;
export type PoleGuess = 'd30' | 'd60' | 'd150';
export const poleReply = (g: PoleGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז הטו את המוט עד $30^\\circ$ מהנורמל.', todo: 'הביאו את הזווית עם הנורמל ל־$30^\\circ$.',
  said: { d30: 'ניחשתם $30^\\circ$.', d60: 'ניחשתם $60^\\circ$.', d150: 'ניחשתם $150^\\circ$.' },
  end: { d30: 'זו הזווית עם הנורמל, והנורמל זקוף. הרצפה נמצאת ב־$90^\\circ$ ממנו, ולכן עד אליה נשארו $60^\\circ$.', d60: 'הנורמל מאונך לרצפה, ולכן שתי הזוויות משלימות ל־$90^\\circ$.', d150: '$150^\\circ$ היא הזווית עם הנורמל כשהופכים את החץ. עם הרצפה מודדים תמיד זווית חדה, וכאן היא $60^\\circ$.' },
});

/** A ray comes from angle `deg` to the point (H,0) on the floor mirror, then hits the wall mirror. */
export const H = 1.4;
export const path = (deg: number): { from: P; floor: P; wall: P; out: P; dirs: P[] } => {
  const c = Math.cos(rad(deg)); const s = Math.sin(rad(deg)); const wall = p(0, H * Math.tan(rad(deg)));
  return { from: p(H + 3.4 * c, 3.4 * s), floor: p(H, 0), wall, out: p(2.4 * c, wall.y + 2.4 * s), dirs: [p(-c, -s), p(-c, s), p(c, s)] };
};
export type MirrorGuess = 'back' | 'perp' | 'depends';
export const mirrorReply = (g: MirrorGuess | '', done: boolean): Said => answer(g, done, {
  ask: 'בחרו ניחוש, ואז גררו את הפנס.', todo: 'גררו את הפנס לזוויות שונות, עד הקצוות, ועקבו אחרי הקרן היוצאת.',
  said: { back: 'ניחשתם שהיא תחזור לכיוון שממנו באה.', perp: 'ניחשתם שהיא תצא במאונך לקרן הנכנסת.', depends: 'ניחשתם שזה תלוי בזווית.' },
  end: { back: 'כך היה בכל זווית. המראות הפכו את שני הרכיבים של הכיוון, ולכן יצא הכיוון ההפוך.', perp: 'שתי המראות מאונכות זו לזו, אבל שתי הקרניים מקבילות בכל זווית. הקרן היוצאת חוזרת לצד שממנו באה.', depends: 'במראה אחת זה תלוי. שתי מראות מאונכות מחזירות את הקרן במקביל לדרך שבה באה, בכל זווית.' },
});
