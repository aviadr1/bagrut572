/** Numbers and replies of the page "לקרוא את מד המהירות". */
import { answer, type Said } from '../answer';

/** A basket that cost 100, after 10% and then r%. */
export const basket = (r: number): number => 110 * (1 + r / 100);
export const RATES = [10, 5, 0, -5] as const;
export type BasketGuess = 'down' | 'half' | 'up';
export const basketReply = (g: BasketGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הורידו את האינפלציה של השנה השנייה ל $5\\%$.', go: 'הורידו את האינפלציה של השנה השנייה ל $5\\%$ ובדקו.',
  options: {
    down: ['ניחשתם שהסל הוזל.', 'משהו באמת ירד, אבל זה הקצב. ב $5\\%$ הסל עלה מ $110$ ל $115.5$. כדי שיוזל, האינפלציה צריכה לרדת מתחת לאפס.'],
    half: ['ניחשתם שהסל נשאר במחיר שלו.', 'זה קורה רק באינפלציה $0$. ב $5\\%$ הוא ממשיך להתייקר, מ $110$ ל $115.5$, רק לאט יותר.'],
    up: ['ניחשתם שהסל המשיך להתייקר.', 'הוא עלה מ $110$ ל $115.5$. בשנה הראשונה נוספו $10$ שקלים, ובשנייה רק $5.5$. הקצב ירד, והמחיר עלה.'],
  },
});

/** Speed of the trip in metres per second: forward until 6 s, then back. */
export const speed = (t: number): number => (t <= 6 ? 24 : 12) * Math.sin((Math.PI * t) / 6);
/** Distance from home: the signed area under the speed. */
export const away = (t: number): number => (t <= 6 ? (144 / Math.PI) * (1 - Math.cos((Math.PI * t) / 6)) : 288 / Math.PI + (72 / Math.PI) * (-1 - Math.cos((Math.PI * t) / 6)));
export const STOPS = [0, 3, 6, 10] as const;
export type TripGuess = 't3' | 't6' | 't10';
export const tripReply = (g: TripGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז קדמו את הזמן עד הסוף.', go: 'קדמו את הזמן עד $t=10$, ועקבו אחרי המכונית.',
  options: {
    t3: ['ניחשתם $t=3$.', 'שם נסעתם הכי מהר, אבל המשכתם להתרחק. ב $t=3$ הייתם במרחק $46$ מטר, וב $t=6$ כבר $92$. רק אז המהירות התהפכה.'],
    t6: ['ניחשתם $t=6$.', 'עד אז המהירות חיובית ומתרחקים, ואחריו היא שלילית וחוזרים. המרחק הגדול ביותר, $92$ מטר, הוא ברגע שבו היא עוברת דרך אפס.'],
    t10: ['ניחשתם $t=10$.', 'זה הרגע האחרון, אבל מ $t=6$ המהירות שלילית ואתם חוזרים. ב $t=10$ נשארו $57$ מטר מהבית, לעומת $92$ ב $t=6$.'],
  },
});
