/** The pendulum of the topic opener: a full swing takes about 2√L seconds, with L in metres. */
import { answer, type Said } from '../answer';

export const swing = (length: number): number => 2 * Math.sqrt(length);
export const LENGTHS = [0.25, 1, 2.25, 4] as const;
export type SwingGuess = 'two' | 'three' | 'four';
export const swingReply = (g: SwingGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז האריכו את החוט.', go: 'האריכו את החוט עד שהנדנוד יימשך $4$ שניות.',
  options: {
    two: ['ניחשתם $2$ מטר.', 'כשהאורך הוכפל, הזמן גדל רק ל $2.83$ שניות. כדי להכפיל את הזמן צריך אורך פי ארבעה: $4$ מטר.'],
    three: ['ניחשתם $3$ מטר.', 'צדקתם שכפול באורך לא מספיק. גם $3$ מטר נותנים רק $3.46$ שניות. צריך $4$ מטר.'],
    four: ['ניחשתם $4$ מטר.', 'פי ארבעה באורך, ורק פי שניים בזמן. כדי למצוא את הזמן מוציאים שורש מהאורך: $2\\sqrt4=4$.'],
  },
});
