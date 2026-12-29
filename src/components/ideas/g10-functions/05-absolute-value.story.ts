/** Numbers and replies of the page "איפה נפגשים". No React. */
import { answer, type Said } from '../answer';

/** Three friends on one street. The first two stay, the third one can move further away. */
export const FIRST = 1, SECOND = 2;
export const walk = (x: number, far: number): number => Math.abs(x - FIRST) + Math.abs(x - SECOND) + Math.abs(x - far);
export const mean = (far: number): number => (FIRST + SECOND + far) / 3;
export const SPOTS = [1, 2, 4, 5];
export type MeetGuess = 'mean' | 'middle' | 'half';
export const MEET_GUESSES: MeetGuess[] = ['mean', 'middle', 'half'];
export const meetReply = (g: MeetGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הזיזו את מקום המפגש.', go: 'נסו את בית $2$ וגם את בית $4$, כשהחבר השלישי בבית $9$.',
  options: {
    mean: ['ניחשתם את הממוצע, בית $4$.', 'שם הולכים ביחד $3+2+5=10$. בבית $2$ הולכים רק $1+0+7=8$. מי שגר רחוק מושך את הממוצע, אבל הוא רק אדם אחד.'],
    middle: ['ניחשתם את הבית של האמצעי, בית $2$.', 'כך יצא: $1+0+7=8$. בכל צעד ימינה אחד מתקרב ושניים מתרחקים, ולכן לא כדאי לזוז.'],
    half: ['ניחשתם את אמצע הרחוב, בית $5$.', 'שם הולכים ביחד $4+3+4=11$. זה הוגן לשני הקצוות, אבל בבית $2$ הסכום הוא רק $8$.'],
  },
});

/** The ball starts at (0,3), hits the cushion y=0 at x=a, and should reach (8,1). */
export const START = 3, GOAL: [number, number] = [8, 1];
export const straight = (a: number) => (x: number): number => START - (START * x) / a;
export const path = (a: number) => (x: number): number => Math.abs(straight(a)(x));
export type AimGuess = 'four' | 'six' | 'seven';
export const AIM_GUESSES: AimGuess[] = ['four', 'six', 'seven'];
export const aimReply = (g: AimGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז גררו את נקודת הפגיעה.', go: 'הזיזו עד שהכדור יעבור במטרה.',
  options: {
    four: ['ניחשתם $x=4$, באמצע.', 'האמצע מתאים רק כששתי הנקודות באותו מרחק מהדופן. כאן הכדור רחוק פי $3$, ולכן הפגיעה ב $6$: פי $3$ יותר דרך לפניה.'],
    six: ['ניחשתם $x=6$.', 'כך יצא. הישר מ $(0,3)$ אל $(8,-1)$ חותך את הדופן בדיוק ב $6$.'],
    seven: ['ניחשתם $x=7$.', 'קצת רחוק מדי. הישר מ $(0,3)$ אל תמונת המטרה $(8,-1)$ יורד $4$ ב $8$ צעדים, ולכן מגיע ל $0$ אחרי $6$.'],
  },
});
