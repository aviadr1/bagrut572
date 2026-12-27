/** Numbers and replies of the page "השעון שבתוך המשוואה". */
import { add, dist, mod, p, toP, type P } from '../../../lib/plot/math';
import { talk } from './talk';

export const THIRDS = [0, 120, 240] as const;
export type CountGuess = 'one' | 'three' | 'many';
export const countReply = (g: CountGuess | '', n: number) => talk(g, n === 3, {
  start: 'בחרו ניחוש, ואז חפשו זוויות מתאימות.',
  said: { one: 'ניחשתם זווית אחת.', three: 'ניחשתם שלוש זוויות.', many: 'ניחשתם אינסוף.' }, go: n ? `מצאתם $${n}$ מתוך מה שיש. המשיכו לחפש עד $360^\\circ$.` : 'שנו את הזווית עד שהמחוג חוזר בדיוק להתחלה אחרי שלוש פעמים.',
  end: {
    one: 'את $120^\\circ$ רואים מיד, כי ביחד יוצא סיבוב שלם. אבל גם שני סיבובים שלמים, $240^\\circ$ בכל פעם, נגמרים באותו מקום. וגם $0^\\circ$.',
    three: 'אלה $0^\\circ$, $120^\\circ$ ו־$240^\\circ$. ביחד הן אפס, אחד או שני סיבובים שלמים, והמחוג לא מגלה כמה מהם היו.',
    many: 'מספר הסיבובים השלמים באמת לא מוגבל. אבל שלושה סיבובים הם $360^\\circ$ בכל פעם, וזה שוב $0^\\circ$. לכן יש רק שלוש זוויות שונות.',
  },
});

export const root = (n: number, k: number): P => toP({ r: 1, deg: (360 * k) / n });
/** Arrows 1..n of the n-th roots, without root number `skip` (or -1): start points when laid head to tail. */
export function chain(n: number, without = -1): { v: P; from: P; k: number }[] { let at = p(0, 0); return Array.from({ length: n }, (_, k) => k).filter((k) => k !== without).map((k) => { const v = root(n, k); const from = at; at = add(at, v); return { v, from, k }; }); }
export const total = (n: number, without = -1): P => chain(n, without).reduce((s, c) => add(s, c.v), p(0, 0));
export type SumGuess = 'zero' | 'n' | 'parity';
export const sumReply = (g: SumGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז חברו את החצים ראש לזנב.',
  said: { zero: 'ניחשתם $0$.', n: 'ניחשתם $5$.', parity: 'ניחשתם שזה תלוי בזוגיות.' }, go: 'הזיזו את החצים עד הסוף, גם עם מספר אי־זוגי וגם עם מספר זוגי.',
  end: {
    zero: 'השרשרת נסגרת בכל פעם. כל חץ פונה באותה זווית ביחס לקודם, ואחרי $n$ פניות חוזרים לנקודת ההתחלה.',
    n: '$5$ היה יוצא אילו כולם היו באותו כיוון. כאן הם מתפזרים לכל הכיוונים באופן שווה, השרשרת נסגרת, והסכום הוא $0$.',
    parity: 'במספר זוגי כל חץ מתבטל עם זה שמולו, וזה הסבר יפה. באי־זוגי אין זוגות כאלה, ובכל זאת השרשרת נסגרת והסכום הוא $0$.',
  },
});

export const SIZES = [4, 8, 16] as const;
/** Distance between neighbours on the unit circle. */
export const apart = (n: number): number => dist(root(n, 0), root(n, 1));
export const SENT = 160;
/** The same 160 received points every time: k sent, moved by noise of at most `noise`. */
export function received(n: number, noise: number): { at: P; wrong: boolean }[] {
  return Array.from({ length: SENT }, (_, j) => {
    const k = j % n; const dir = 360 * mod(Math.sin(j * 12.9898 + 78.233) * 43758.5453, 1); const at = add(root(n, k), toP({ r: noise * Math.sqrt(mod(Math.sin(j * 39.346 + 11.135) * 24634.6345, 1)), deg: dir }));
    let best = 0; for (let i = 1; i < n; i++) if (dist(at, root(n, i)) < dist(at, root(n, best))) best = i;
    return { at, wrong: best !== k };
  });
}
export type NoiseGuess = 'same' | 'half' | 'quarter';
export const noiseReply = (g: NoiseGuess | '', reached: boolean) => talk(g, reached, {
  start: 'בחרו ניחוש, ואז עברו ל־$16$ נקודות.',
  said: { same: 'ניחשתם שהמרחק לא ישתנה.', half: 'ניחשתם בערך חצי.', quarter: 'ניחשתם בערך רבע.' }, go: 'עברו ל־$16$ נקודות ובדקו את המרחק ואת הטעויות.',
  end: {
    same: 'המעגל באמת לא השתנה, אבל עליו מצטופפות פי שתיים נקודות. המרחק ירד מ־$0.77$ ל־$0.39$, ואותו רעש כבר גורם לטעויות.',
    half: 'הוא ירד מ־$0.77$ ל־$0.39$. אותו היקף מתחלק לפי שתיים קשתות, ולכן אותו רעש שלא הזיק קודם גורם עכשיו לטעויות.',
    quarter: 'הוא ירד פחות מזה, מ־$0.77$ ל־$0.39$. מספר הנקודות גדל פי $2$, ולכן כל קשת התקצרה לחצי. גם זה מספיק לטעויות.',
  },
});
