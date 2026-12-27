/** Numbers and replies of the opener of the topic: a spaceship that is a list of points. */
import { p, type P } from '../../../lib/plot/math';
import { answer, type Said } from '../answer';

/** Nose, right wing, tail, left wing. */
export const SHIP: P[] = [p(2, 5), p(3, 1), p(2, 2), p(1, 1)];
export type Rule = 'move' | 'flip' | 'turn';
export const RULES: Record<Rule, { tex: string; does: string; of: (a: P) => P }> = {
  move: { tex: '(x+4,\\ y)', does: 'מזיז ימינה', of: (a) => p(a.x + 4, a.y) },
  flip: { tex: '(x,\\ -y)', does: 'הופך כמו במראה', of: (a) => p(a.x, 0 - a.y) },
  turn: { tex: '(-y,\\ x)', does: 'מסובב רבע סיבוב', of: (a) => p(0 - a.y, a.x) },
};
export const ORDER = ['move', 'flip', 'turn'] as const;
export type ShipGuess = 'move' | 'mirror' | 'turn';
export const shipReply = (g: ShipGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הפעילו כלל.', go: 'הפעילו את שלושת הכללים.',
  options: {
    move: ['ניחשתם שהחללית תזוז בלי להסתובב.', 'להזזה מוסיפים את אותו מספר לכל נקודה. כאן השיעורים מתחלפים, ולכן מה שהיה ״למעלה״ נעשה ״שמאלה״: רבע סיבוב סביב הראשית.'],
    mirror: ['ניחשתם היפוך כמו במראה.', 'מראה מקבלים כשרק סימן אחד מתהפך, בלי להחליף מקומות. ההחלפה יחד עם המינוס נותנת רבע סיבוב.'],
    turn: ['ניחשתם סיבוב.', 'כך יוצא, רבע סיבוב סביב הראשית. כדי לסובב נקודה, המחשב מחליף בין שני המספרים שלה ומוסיף מינוס לראשון.'],
  },
});
