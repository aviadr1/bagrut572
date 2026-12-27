/** Numbers and replies of the topic opener "מספר אחד שיודע להתנדנד". */
import { cis, rad } from '../../../lib/plot/math';
import { talk } from '../sequences/talk';

export const SHRINK = 0.95; export const ANGLES = [0, 30, 90, 180] as const;
/** What is seen from the side: the real part of 10·q^n. */
export const swing = (deg: number, n: number): number => 10 * SHRINK ** n * Math.cos(rad(deg * n));
/** Steps until the direction is the first one again; null when it never leaves. */
export const back = (deg: number): number | null => (deg ? 360 / deg : null);
export const ratioTex = (deg: number): string => (deg === 0 ? String(SHRINK) : deg === 180 ? `-${SHRINK}` : cis({ r: SHRINK, deg }));
export type SwingGuess = 'plus' | 'minus' | 'none';
export const swingReply = talk<SwingGuess>({
  start: 'בחרו ניחוש, ואז נסו את ארבע הזוויות.',
  said: { plus: 'ניחשתם $0.95$.', minus: 'ניחשתם $-0.95$.', none: 'ניחשתם שאף מנה ממשית לא מתאימה.' },
  go: 'השוו את הזוויות $0^\\circ$, $180^\\circ$ ו־$30^\\circ$.',
  why: {
    plus: 'היא דועכת לאט כמו שצריך, אבל נשארת תמיד באותו צד. כדי לעבור לצד השני בהדרגה צריך לסובב קצת בכל צעד, למשל ב־$30^\\circ$.',
    minus: 'היא באמת מחליפה צד, אבל קופצת לשם בכל צעד, בלי לעבור באמצע. כשמסובבים רק ב־$30^\\circ$ בכל צעד, המעבר הדרגתי.',
    none: 'חיובית לא עוברת צד, ושלילית קופצת מצד לצד בכל צעד. סיבוב קטן יותר, כמו $30^\\circ$, נותן מעבר הדרגתי. לשם כך צריך מנה מרוכבת.',
  },
});

export type KnobGuess = 'angle' | 'size' | 'both';
export const knobReply = talk<KnobGuess>({
  start: 'בחרו ניחוש, ואז שנו קודם את הזווית ואחר כך את המודול.',
  said: { angle: 'ניחשתם שצריך לשנות את הזווית.', size: 'ניחשתם שצריך לשנות את המודול.', both: 'ניחשתם שצריך לשנות את שניהם.' },
  go: 'שנו את הזווית, ואחר כך הגדילו את המודול מעל $1$. עקבו אחרי המרחק.',
  why: {
    angle: 'הזווית באמת משנה מאוד את הצורה, אבל המרחקים מהראשית לא זזו. רק כשהמודול עבר את $1$ הספירלה נפתחה.',
    size: 'רק המודול קובע אם מתרחקים או מתקרבים. שינוי הזווית הזיז את הנקודות סביב הראשית, והמרחקים נשארו.',
    both: 'מספיק המודול. כששיניתם רק את הזווית, המרחקים מהראשית לא זזו. כשהמודול עבר את $1$, הספירלה נפתחה בכל זווית.',
  },
});
