/** Numbers and replies of the page "הד ושקט". No React. */
import { answer, type Said } from '../answer';

export const SPEED = 340;
/** Seconds until the echo: there and back. */
export const delay = (d: number): number => (2 * d) / SPEED;
export const D_ROWS = [17, 34, 85, 170];
/** A clap: 0 until it starts, then a wave that dies out within 0.12 seconds. */
export const clap = (t: number): number => (t < 0 || t > 0.12 ? 0 : Math.sin((2 * Math.PI * t) / 0.04) * (1 - t / 0.12) ** 2 * 3);
export const ECHO = 0.5;
export type EchoGuess = 'half' | 'one' | 'left';
export const ECHO_GUESSES: EchoGuess[] = ['half', 'one', 'left'];
export const echoReply = (g: EchoGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז הרחיקו את הקיר.', go: 'הרחיקו את הקיר עד $170$ מטר.',
  options: {
    half: ['ניחשתם $f(t-0.5)$.', 'חצי שנייה לוקח לקול להגיע לקיר. הוא צריך גם לחזור, ולכן האיחור הוא שנייה שלמה: $f(t-1)$.'],
    one: ['ניחשתם $f(t-1)$.', 'כך יצא: $340$ מטר הלוך וחזור, במהירות $340$ מטר בשנייה. המינוס הוא איחור של שנייה.'],
    left: ['ניחשתם $f(t+1)$.', 'זו הזזה שמאלה: ההד היה נשמע שנייה לפני המחיאה. האיחור הוא שנייה אחת, ולכן $f(t-1)$.'],
  },
});

/** The noise around the head: a slow wave with a faster one on it. */
export const noise = (t: number): number => 1.5 * Math.sin(t) + 0.75 * Math.sin(3 * t + 1); // not odd, so f(-t) is not -f(t)
export const heard = (t: number, a: number, late: number): number => noise(t) + a * noise(t - late);
const top = (f: (t: number) => number) => { let m = 0; for (let t = 0; t < 6.2832; t += 0.01) m = Math.max(m, Math.abs(f(t))); return m; };
/** What is left of the noise, in percent of its height. */
export const left = (a: number, late: number): number => Math.round((100 * top((t) => heard(t, a, late))) / top(noise));
export type QuietGuess = 'weak' | 'flip' | 'mirror';
export const QUIET_GUESSES: QuietGuess[] = ['weak', 'flip', 'mirror'];
export const quietReply = (g: QuietGuess | '', reached: boolean): Said => answer(g, reached, {
  ask: 'בחרו ניחוש, ואז חפשו שקט.', go: 'שנו את $a$ עד שהקו העבה יהיה שטוח לגמרי, בלי איחור.',
  options: {
    weak: ['ניחשתם $0.5f(t)$.', 'כל צליל עם $a$ חיובי מגדיל את הרעש. השקט הגיע ב־$a=-1$, כי $f(t)-f(t)=0$ בכל רגע.'],
    flip: ['ניחשתם $-f(t)$.', 'כך יצא: בכל רגע מוסיפים את הגובה הנגדי, והסכום הוא $0$.'],
    mirror: ['ניחשתם $f(-t)$.', 'זה אותו רעש מהסוף להתחלה. הגבהים שלו לא נגדיים לרעש בכל רגע. השקט הגיע עם $-f(t)$.'],
  },
});
