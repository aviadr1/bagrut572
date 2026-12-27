/** Numbers and replies of the page "לסכם בלי לחבר". */
import { talk } from './talk';

export const TEAMS = 64; export const ROUNDS = 6;
export const left = (round: number): number => TEAMS / 2 ** round;
export type CupGuess = '32' | '63' | '64';
export const cupReply = talk<CupGuess>({
  start: 'בחרו ניחוש, ואז שחקו סיבוב אחר סיבוב.',
  said: { '32': 'ניחשתם $32$ משחקים.', '63': 'ניחשתם $63$ משחקים.', '64': 'ניחשתם $64$ משחקים.' },
  go: 'שחקו עד שתישאר אלופה, ועקבו אחרי המודחות.',
  why: {
    '32': 'זה מספר המשחקים בסיבוב הראשון. אחריו באו עוד $16$, $8$, $4$, $2$ ו־$1$. בסך הכול $63$, משחק אחד לכל מודחת.',
    '63': 'כל משחק מדיח קבוצה אחת, וכל הקבוצות מודחות חוץ מהאלופה. לכן המספר הוא $64-1$, בלי לחבר סיבובים.',
    '64': 'כמעט. בכל משחק מודחת קבוצה אחת, אבל האלופה לא מודחת אף פעם. לכן חסר משחק אחד: $63$.',
  },
});

export const TERMS = [1, 3, 9, 27, 81] as const;
export type RiseGuess = 'two' | 'three' | 'none';
export const riseReply = talk<RiseGuess>({
  start: 'בחרו ניחוש, ואז עלו צעד אחר צעד.',
  said: { two: 'ניחשתם פי $2$.', three: 'ניחשתם פי $3$.', none: 'ניחשתם שאין יחס קבוע.' },
  go: 'עלו עד $81$, והשוו כל תוספת לאיבר שממנו יצאתם.',
  why: {
    two: 'כך יוצא בכל צעד. האיבר החדש הוא שלושה עותקים של הקודם. עותק אחד כבר היה, ולכן נוספו שניים.',
    three: 'פי $3$ הוא האיבר החדש כולו. אבל עותק אחד ממנו כבר היה שם, ולכן התוספת היא רק פי $2$: $q-1$ ולא $q$.',
    none: 'התוספות $2,6,18,54$ באמת שונות. אבל כל אחת היא בדיוק פי $2$ מהאיבר שממנו יצאנו, כי מ־$3$ עותקים אחד כבר היה.',
  },
});

export const LOAN = 1_000_000; export const RATE = 0.004; export const MONTHS = 240;
export const PAY = (LOAN * RATE * (1 + RATE) ** MONTHS) / ((1 + RATE) ** MONTHS - 1);
/** What is still owed after n payments: the grown loan minus the grown payments. */
export const debt = (n: number): number => LOAN * (1 + RATE) ** n - (PAY * ((1 + RATE) ** n - 1)) / RATE;
export const interest = (n: number): number => debt(n - 1) * RATE;
export const PAYMENTS = [1, 120, 240] as const;
export type DebtGuess = 'less' | 'half' | 'more';
export const debtReply = talk<DebtGuess>({
  start: 'בחרו ניחוש, ואז קדמו את הזמן עד חודש $120$.',
  said: { less: 'ניחשתם שיישאר פחות מחצי מיליון.', half: 'ניחשתם שיישאר חצי מיליון.', more: 'ניחשתם שיישאר יותר מחצי מיליון.' },
  go: 'קדמו את הזמן עד חודש $120$, ועקבו אחרי הריבית שבכל תשלום.',
  why: {
    less: 'יצא הפוך: נשארו $618$ אלף. בהתחלה החוב גדול, ולכן רוב התשלום הולך לריבית ורק מעט מקטין את החוב.',
    half: 'כך היה אילו כל תשלום הקטין את החוב באותו סכום. אבל בהתחלה רוב התשלום הוא ריבית, ולכן נשארו $618$ אלף.',
    more: 'נשארו $618$ אלף. בהתחלה החוב גדול, ולכן רוב התשלום הולך לריבית. ככל שהחוב קטן, נשאר יותר להחזר שלו.',
  },
});
