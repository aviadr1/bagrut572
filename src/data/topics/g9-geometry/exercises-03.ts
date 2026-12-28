import type { Exercise, Part } from '../../types';

const r = String.raw;
const L = 'g9-geometry/03-quadrilaterals';

const num = (prompt: string, value: number, hints: string[], solution: string[], display = String(value)): Part => ({
  prompt, answer: { kind: 'number', value, tol: 0.01, display }, hints, solution,
});
const deg = (prompt: string, value: number, hints: string[], solution: string[]): Part => ({
  prompt, answer: { kind: 'number', value, tol: 0.01, display: `${value}^\\circ` }, hints, solution,
});
const pick = (prompt: string, options: string[], correct: number, hints: string[], solution: string[]): Part => ({
  prompt, answer: { kind: 'choice', options, correct }, hints, solution,
});
const prove = (prompt: string, display: string, hints: string[], solution: string[]): Part => ({
  prompt, answer: { kind: 'open', display }, hints, solution,
});

const exercises: Exercise[] = [
  /* ===== Unit 7: 01-kite-and-parallelogram (43..49) ===== */
  {
    id: 'g9-geometry-43', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`,
    title: 'זוויות ושטח בדלתון', level: 2,
    parts: [
      deg(r`בדלתון $ABCD$ ($AB = AD$, $CB = CD$) האלכסונים נחתכים ב־$O$. נתון $\sphericalangle BAO = 28^\circ$ ו־$\sphericalangle BCO = 37^\circ$. חשבו את $\sphericalangle ABC$.`, 115,
        [r`בדלתון $AC \perp BD$. מצאו את $\sphericalangle ABO$ ב־$\triangle ABO$ ואת $\sphericalangle CBO$ ב־$\triangle CBO$.`],
        [r`$\sphericalangle ABO = 90^\circ - 28^\circ = 62^\circ$, $\sphericalangle CBO = 90^\circ - 37^\circ = 53^\circ$.`,
         r`לכן $\sphericalangle ABC = 62^\circ + 53^\circ = 115^\circ$.`]),
      num(r`נתון גם כי $AC = 16$ ס״מ ו־$BO = 4.5$ ס״מ. חשבו את שטח הדלתון $ABCD$ (בסמ״ר).`, 72,
        [r`האלכסון הראשי חוצה את המשני ($BD = 2 \cdot BO$), ושטח דלתון הוא $\frac{AC \cdot BD}{2}$.`],
        [r`$BD = 2 \cdot 4.5 = 9$ ס״מ, ולכן $S = \frac{16 \cdot 9}{2} = 72$ סמ״ר.`]),
    ],
  },
  {
    id: 'g9-geometry-44', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`,
    title: 'זוויות וצלעות במקבילית', level: 2,
    parts: [
      deg(r`במקבילית $ABCD$ נתון $\sphericalangle A = 2x + 24^\circ$ ו־$\sphericalangle B = 3x + 6^\circ$. חשבו את $\sphericalangle A$.`, 84,
        [r`סכום שתי זוויות סמוכות במקבילית הוא $180^\circ$.`],
        [r`$(2x + 24) + (3x + 6) = 180 \Rightarrow 5x + 30 = 180 \Rightarrow x = 30$.`,
         r`$\sphericalangle A = 2 \cdot 30^\circ + 24^\circ = 84^\circ$.`]),
      num(r`היקף המקבילית הוא $46$ ס״מ, והצלע $AB$ ארוכה ב־$5$ ס״מ מהצלע $BC$. חשבו את אורך $AB$.`, 14,
        [r`חצי ההיקף הוא $AB + BC = 23$.`],
        [r`נסמן $BC = y$, אז $AB = y + 5$. $y + (y + 5) = 23 \Rightarrow 2y = 18 \Rightarrow y = 9$, ולכן $AB = 14$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-45', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`,
    title: 'הוכחת מקבילית בעזרת אמצעי צלעות', level: 3,
    parts: [
      prove(r`במקבילית $ABCD$, הנקודה $E$ היא אמצע $AB$ והנקודה $F$ היא אמצע $DC$. הוכיחו כי המרובע $AECF$ הוא מקבילית.`,
        r`AE \parallel FC \text{ וגם } AE = FC \Rightarrow AECF \text{ מקבילית}`,
        [r`הראו שהזוג $AE, FC$ הוא גם מקביל וגם שווה.`],
        [r`טענה: $AB \parallel DC$ ו־$AB = DC$. נימוק: צלעות נגדיות במקבילית $ABCD$.`,
         r`טענה: $AE \parallel FC$ ו־$AE = \frac{1}{2}AB = \frac{1}{2}DC = FC$. נימוק: חלקי צלעות מקבילות וחצאים של צלעות שוות.`,
         r`טענה: $AECF$ מקבילית. נימוק: מרובע שבו זוג אחד של צלעות נגדיות שוות ומקבילות הוא מקבילית.`]),
    ],
  },
  {
    id: 'g9-geometry-46', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`,
    title: 'אלכסונים במקבילית', level: 2,
    parts: [
      num(r`במקבילית $ABCD$ האלכסונים נחתכים ב־$O$. נתון $AO = 2x + 3$, $CO = 3x - 4$, ו־$BD = 18$ ס״מ. מצאו את $x$.`, 7,
        ['אלכסוני המקבילית חוצים זה את זה, ולכן $AO = CO$.'],
        [r`$2x + 3 = 3x - 4 \Rightarrow x = 7$.`]),
      num(r`מהו אורך האלכסון $AC$?`, 34,
        [r`חשבו את $AO$ וכפלו ב־$2$.`],
        [r`$AO = 2 \cdot 7 + 3 = 17$, ולכן $AC = 2 \cdot 17 = 34$.`]),
    ],
  },
  {
    id: 'g9-geometry-47', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`, use: 'quiz',
    title: 'תכונה ייחודית לאלכסון הראשי בדלתון', level: 1,
    parts: [
      pick('איזו טענה נכונה **תמיד** בכל דלתון?',
        ['שני האלכסונים חוצים זה את זה', 'האלכסון הראשי מאונך לאלכסון המשני וחוצה אותו', 'האלכסונים שווים זה לזה', 'כל הזוויות שוות'], 1,
        ['חשבו על שני המשולשים שווי השוקיים שמרכיבים את הדלתון.'],
        ['בדלתון האלכסון הראשי מאונך לאלכסון המשני, חוצה אותו וחוצה את שתי זוויות הראש.']),
    ],
  },
  {
    id: 'g9-geometry-48', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`, use: 'quiz',
    title: 'איזה תנאי אינו מוכיח מקבילית', level: 2,
    parts: [
      pick(r`איזה מהנתונים הבאים **אינו** מספיק כדי להוכיח שמרובע $ABCD$ הוא מקבילית?`,
        [r`$AB \parallel DC$ וגם $AB = DC$`, r`האלכסונים חוצים זה את זה`, r`$AB \parallel DC$ וגם $AD = BC$`, r`$\sphericalangle A = \sphericalangle C$ וגם $\sphericalangle B = \sphericalangle D$`], 2,
        ['חשבו איזה מרובע אחר מקיים זוג אחד מקביל וזוג אחר שווה.'],
        [r`טרפז שווה שוקיים מקיים $AB \parallel DC$ ו־$AD = BC$ בלי להיות מקבילית.`]),
    ],
  },
  {
    id: 'g9-geometry-49', topic: 'g9-geometry', lesson: L, unit: `${L}/01-kite-and-parallelogram`, use: 'quiz',
    title: 'זווית סמוכה במקבילית', level: 1,
    parts: [
      deg(r`במקבילית $ABCD$ נתון $\sphericalangle A = 67^\circ$. מה גודלה של $\sphericalangle B$?`, 113,
        [r`סכום זוויות סמוכות במקבילית הוא $180^\circ$.`],
        [r`$\sphericalangle B = 180^\circ - 67^\circ = 113^\circ$.`]),
    ],
  },

  /* ===== Unit 8: 02-rectangle-rhombus-square (50..56) ===== */
  {
    id: 'g9-geometry-50', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`,
    title: 'זוויות בין אלכסוני מלבן', level: 2,
    parts: [
      deg(r`במלבן $ABCD$ האלכסונים נחתכים ב־$O$ ונתון $\sphericalangle AOB = 64^\circ$. חשבו את $\sphericalangle OAB$.`, 58,
        [r`במלבן $AO = BO$, ולכן $\triangle AOB$ שווה שוקיים.`],
        [r`$\sphericalangle OAB = \frac{180^\circ - 64^\circ}{2} = 58^\circ$.`]),
      deg(r`חשבו את $\sphericalangle OAD$.`, 32,
        [r`כל זווית במלבן היא $90^\circ$.`],
        [r`$\sphericalangle OAD = 90^\circ - 58^\circ = 32^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-51', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`,
    title: 'צלע היקף ושטח במעוין', level: 2,
    parts: [
      num(r`במעוין $ABCD$ אורכי האלכסונים הם $AC = 24$ ס״מ ו־$BD = 10$ ס״מ. חשבו את אורך צלע המעוין $AB$.`, 13,
        ['חצאי האלכסונים מאונכים זה לזה ויוצרים משולש ישר זווית.'],
        [r`חצאי האלכסונים הם $12$ ו־$5$ ס״מ. לפי פיתגורס: $AB = \sqrt{12^2 + 5^2} = \sqrt{169} = 13$ ס״מ.`]),
      num(r`חשבו את שטח המעוין (בסמ״ר).`, 120,
        [r`שטח מעוין שווה למחצית מכפלת האלכסונים.`],
        [r`$S = \frac{24 \cdot 10}{2} = 120$ סמ״ר.`]),
    ],
  },
  {
    id: 'g9-geometry-52', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`,
    title: 'זוויות במעוין עם אלכסון חוצה זווית', level: 2,
    parts: [
      deg(r`במעוין $ABCD$, האלכסון $AC$ יוצר עם הצלע $AB$ זווית של $\sphericalangle BAC = 34^\circ$. חשבו את זווית המעוין $\sphericalangle B$.`, 112,
        [r`האלכסון במעוין חוצה את הזווית $\sphericalangle A$, וסכום $\sphericalangle A + \sphericalangle B = 180^\circ$.`],
        [r`$\sphericalangle A = 2 \cdot 34^\circ = 68^\circ$ (אלכסון המעוין חוצה זווית).`,
         r`$\sphericalangle B = 180^\circ - 68^\circ = 112^\circ$ (זוויות סמוכות במעוין).`]),
    ],
  },
  {
    id: 'g9-geometry-53', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`,
    title: 'הוכחת מעוין מתוך מקבילית', level: 3,
    parts: [
      prove(r`במקבילית $ABCD$, האלכסון $BD$ חוצה את $\sphericalangle ABC$. הוכיחו כי $ABCD$ הוא מעוין.`,
        r`\sphericalangle ABD = \sphericalangle ADB \Rightarrow AB = AD \Rightarrow \text{מעוין}`,
        [r`השתמשו במתחלפות כדי להוכיח ש־$\triangle ABD$ שווה שוקיים ($AB = AD$).`],
        [r`טענה: $\sphericalangle ABD = \sphericalangle CBD$. נימוק: נתון ש־$BD$ חוצה את $\sphericalangle ABC$.`,
         r`טענה: $\sphericalangle ADB = \sphericalangle CBD$. נימוק: זוויות מתחלפות בין מקבילים ($AD \parallel BC$).`,
         r`טענה: $\sphericalangle ABD = \sphericalangle ADB$, ולכן $AB = AD$. נימוק: כלל המעבר, ומול זוויות שוות מונחות צלעות שוות.`,
         r`טענה: $ABCD$ מעוין. נימוק: מקבילית ששתי צלעות סמוכות בה שוות היא מעוין.`]),
    ],
  },
  {
    id: 'g9-geometry-54', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`, use: 'quiz',
    title: 'הזווית שיוצר אלכסון הריבוע עם הצלע', level: 1,
    parts: [
      deg(r`בריבוע $ABCD$, מה גודל הזווית $\sphericalangle BAC$ שיוצר האלכסון $AC$ עם הצלע $AB$?`, 45,
        ['בריבוע הזווית היא $90^\\circ$ והאלכסון חוצה אותה.'],
        [r`$\frac{90^\circ}{2} = 45^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-55', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`, use: 'quiz',
    title: 'מקבילית שהופכת למעוין', level: 1,
    parts: [
      pick('נתונה מקבילית שאלכסוניה מאונכים זה לזה. איזה מרובע היא **בהכרח**?',
        ['מלבן', 'מעוין', 'ריבוע', 'טרפז שווה שוקיים'], 1,
        ['אלכסונים מאונכים במקבילית הם תנאי של מעוין; לריבוע חסר תנאי של מלבן.'],
        ['מקבילית שאלכסוניה מאונכים היא מעוין.']),
    ],
  },
  {
    id: 'g9-geometry-56', topic: 'g9-geometry', lesson: L, unit: `${L}/02-rectangle-rhombus-square`, use: 'quiz',
    title: 'אורך אלכסון במלבן', level: 2,
    parts: [
      num(r`במלבן $ABCD$, אורכי הצלעות הם $AB = 8$ ס״מ ו־$BC = 15$ ס״מ. מהו אורך האלכסון $AC$?`, 17,
        ['האלכסון הוא היתר במשולש ישר הזווית $\\triangle ABC$.'],
        [r`$AC = \sqrt{8^2 + 15^2} = \sqrt{64 + 225} = \sqrt{289} = 17$ ס״מ.`]),
    ],
  },

  /* ===== Unit 9: 03-trapezoid (57..63) ===== */
  {
    id: 'g9-geometry-57', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`,
    title: 'גובה ושטח בטרפז שווה שוקיים', level: 3,
    parts: [
      num(r`בטרפז שווה שוקיים $ABCD$ ($AB \parallel DC$, $AD = BC$) נתון $AB = 26$ ס״מ, $DC = 10$ ס״מ, ואורך כל שוק $17$ ס״מ. חשבו את גובה הטרפז.`, 15,
        [r`הורידו שני גבהים מהבסיס הקטן: כל קטע צדדי הוא $\frac{26 - 10}{2} = 8$ ס״מ.`],
        [r`הקטע הצדדי הוא $\frac{26 - 10}{2} = 8$ ס״מ.`,
         r`לפי פיתגורס: $h = \sqrt{17^2 - 8^2} = \sqrt{289 - 64} = \sqrt{225} = 15$ ס״מ.`]),
      num(r`חשבו את שטח הטרפז (בסמ״ר).`, 270,
        [r`$S = \frac{(a + b) \cdot h}{2}$.`],
        [r`$S = \frac{(26 + 10) \cdot 15}{2} = 18 \cdot 15 = 270$ סמ״ר.`]),
    ],
  },
  {
    id: 'g9-geometry-58', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`,
    title: 'זוויות בטרפז כללי ובטרפז שווה שוקיים', level: 2,
    parts: [
      deg(r`בטרפז $ABCD$ ($AB \parallel DC$) נתון $\sphericalangle A = 58^\circ$ ו־$\sphericalangle C = 110^\circ$. חשבו את $\sphericalangle D$.`, 122,
        [r`$\sphericalangle A$ ו־$\sphericalangle D$ נמצאות ליד אותה שוק $AD$.`],
        [r`$\sphericalangle D = 180^\circ - 58^\circ = 122^\circ$ (חד־צדדיות בין מקבילים).`]),
      deg(r`חשבו את $\sphericalangle B$.`, 70,
        [r`$\sphericalangle B$ ו־$\sphericalangle C$ נמצאות ליד אותה שוק $BC$.`],
        [r`$\sphericalangle B = 180^\circ - 110^\circ = 70^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-59', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`,
    title: 'אלכסונים וזוויות בטרפז שווה שוקיים', level: 3,
    parts: [
      deg(r`בטרפז שווה שוקיים $ABCD$ ($AB \parallel DC$, $AD = BC$), האלכסון $AC$ חוצה את $\sphericalangle A$ ומתקיים $DC = BC$. נתון $\sphericalangle CAB = 36^\circ$. חשבו את $\sphericalangle B$.`, 72,
        [r`מצאו את $\sphericalangle A = 2 \cdot 36^\circ$, והשתמשו בשוויון זוויות הבסיס בטרפז שווה שוקיים.`],
        [r`$\sphericalangle A = 2 \cdot 36^\circ = 72^\circ$, ובטרפז שווה שוקיים $\sphericalangle B = \sphericalangle A = 72^\circ$.`]),
      deg(r`חשבו את $\sphericalangle ACB$.`, 72,
        [r`סכום זוויות ב־$\triangle ABC$.`],
        [r`ב־$\triangle ABC$: $\sphericalangle ACB = 180^\circ - 36^\circ - 72^\circ = 72^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-60', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`,
    title: 'הוכחה שטרפז הוא שווה שוקיים', level: 3,
    parts: [
      prove(r`בטרפז $ABCD$ ($AB \parallel DC$) נתון כי סכום שתי הזוויות הנגדיות $\sphericalangle A + \sphericalangle C = 180^\circ$. הוכיחו כי הטרפז הוא שווה שוקיים.`,
        r`\sphericalangle A = 180^\circ - \sphericalangle C = \sphericalangle B \Rightarrow \text{טרפז שווה שוקיים}`,
        [r`הביעו את $\sphericalangle B$ באמצעות $\sphericalangle C$ בעזרת זוויות חד־צדדיות.`],
        [r`טענה: $\sphericalangle B + \sphericalangle C = 180^\circ$. נימוק: זוויות חד־צדדיות בין הבסיסים המקבילים ($AB \parallel DC$).`,
         r`טענה: $\sphericalangle A + \sphericalangle C = 180^\circ$. נימוק: נתון.`,
         r`טענה: $\sphericalangle A = \sphericalangle B$. נימוק: שתי זוויות המשלימות את $\sphericalangle C$ ל־$180^\circ$ — שוות.`,
         r`טענה: הטרפז $ABCD$ הוא שווה שוקיים. נימוק: טרפז שבו זוויות הבסיס שוות הוא טרפז שווה שוקיים.`]),
    ],
  },
  {
    id: 'g9-geometry-61', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`, use: 'quiz',
    title: 'חישוב שטח טרפז מהיר', level: 1,
    parts: [
      num(r`בטרפז אורכי הבסיסים הם $9$ ס״מ ו־$15$ ס״מ, והגובה הוא $6$ ס״מ. מהו שטח הטרפז (בסמ״ר)?`, 72,
        [r`$S = \frac{(9 + 15) \cdot 6}{2}$.`],
        [r`$S = \frac{24 \cdot 6}{2} = 72$ סמ״ר.`]),
    ],
  },
  {
    id: 'g9-geometry-62', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`, use: 'quiz',
    title: 'זווית בסיס עליון בטרפז שווה שוקיים', level: 1,
    parts: [
      deg(r`בטרפז שווה שוקיים $ABCD$ ($AB \parallel DC$) נתון $\sphericalangle A = 74^\circ$. מה גודלה של $\sphericalangle C$?`, 106,
        [r`$\sphericalangle B = \sphericalangle A = 74^\circ$, ו־$\sphericalangle C = 180^\circ - \sphericalangle B$.`],
        [r`$\sphericalangle C = 180^\circ - 74^\circ = 106^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-63', topic: 'g9-geometry', lesson: L, unit: `${L}/03-trapezoid`, use: 'quiz',
    title: 'תנאי להוכחת טרפז שווה שוקיים', level: 2,
    parts: [
      pick('איזה מהנתונים הבאים מוכיח שטרפז הוא **טרפז שווה שוקיים**?',
        ['האלכסונים שווים זה לזה', 'סכום הזוויות ליד שוק אחת הוא $180^\\circ$', 'הבסיס הגדול כפול מהבסיס הקטן', 'יש בו זווית ישרה אחת'], 0,
        ['בדקו מה נכון בכל טרפז ומה מייחד רק טרפז שווה שוקיים.'],
        ['טרפז שאלכסוניו שווים הוא טרפז שווה שוקיים. סכום $180^\\circ$ ליד שוק מתקיים בכל טרפז.']),
    ],
  },

  /* ===== Unit 10: 04-midsegment-and-right (64..70) ===== */
  {
    id: 'g9-geometry-64', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`,
    title: 'קטע אמצעים והיקף משולש האמצעים', level: 2,
    parts: [
      num(r`במשולש $\triangle ABC$ הנקודות $D, E, F$ הן אמצעי הצלעות $AB, BC, AC$ בהתאמה. נתון $AB = 10$ ס״מ, $BC = 14$ ס״מ ו־$AC = 12$ ס״מ. חשבו את היקף המשולש $\triangle DEF$.`, 18,
        ['כל צלע של $\\triangle DEF$ היא קטע אמצעים השווה למחצית הצלע המקבילה לה.'],
        [r`$DF = \frac{14}{2} = 7$, $DE = \frac{12}{2} = 6$, $EF = \frac{10}{2} = 5$.`,
         r`היקף $\triangle DEF$ הוא $7 + 6 + 5 = 18$ ס״מ (בדיוק חצי מהיקף $\triangle ABC$).`]),
    ],
  },
  {
    id: 'g9-geometry-65', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`,
    title: 'קטע אמצעים בטרפז וחלקיו עם האלכסון', level: 3,
    parts: [
      num(r`בטרפז $ABCD$ ($AB \parallel DC$) אורך הבסיס הגדול $AB = 22$ ס״מ והבסיס הקטן $DC = 8$ ס״מ. $MN$ הוא קטע האמצעים של הטרפז, והאלכסון $AC$ חותך אותו בנקודה $K$. חשבו את אורך $MN$.`, 15,
        [r`$MN = \frac{AB + DC}{2}$.`],
        [r`$MN = \frac{22 + 8}{2} = 15$ ס״מ.`]),
      num(r`חשבו את אורך הקטע $KN$ (החלק שבתוך $\triangle ABC$, כאשר $M$ על $AD$ ו־$N$ על $BC$).`, 11,
        [r`$K$ היא אמצע $AC$ (לפי המשפט ההפוך לקטע אמצעים), ולכן $KN$ הוא קטע אמצעים ב־$\triangle ABC$.`],
        [r`ב־$\triangle ADC$, $MK$ יוצא מאמצע $AD$ ומקביל ל־$DC$, ולכן $K$ אמצע $AC$ ו־$MK = \frac{8}{2} = 4$.`,
         r`ב־$\triangle ABC$, $KN$ הוא קטע אמצעים ולכן $KN = \frac{AB}{2} = \frac{22}{2} = 11$ ס״מ (ובדיקה: $4 + 11 = 15$).`]),
    ],
  },
  {
    id: 'g9-geometry-66', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`,
    title: 'תיכון ליתר וזוויות במשולש ישר זווית', level: 3,
    parts: [
      num(r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle C = 90^\circ$) הניצבים הם $AC = 9$ ס״מ ו־$BC = 12$ ס״מ. $CM$ הוא התיכון ליתר $AB$. חשבו את אורך $CM$.`, 7.5,
        ['מצאו את היתר $AB$ בפיתגורס, והתיכון ליתר הוא חצי ממנו.'],
        [r`$AB = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15$ ס״מ.`,
         r`$CM = \frac{15}{2} = 7.5$ ס״מ.`]),
      deg(r`אם במשולש ישר זווית אחר ($\sphericalangle C = 90^\circ$) נתון $\sphericalangle A = 28^\circ$ ו־$CM$ תיכון ליתר, מה גודלה של $\sphericalangle BMC$?`, 56,
        [r`$AM = CM$, ולכן $\triangle AMC$ שווה שוקיים ו־$\sphericalangle BMC$ היא זווית חיצונית לו.`],
        [r`$\sphericalangle ACM = \sphericalangle A = 28^\circ$, ולכן $\sphericalangle BMC = 28^\circ + 28^\circ = 56^\circ$.`]),
    ],
  },
  {
    id: 'g9-geometry-67', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`,
    title: 'משולש שלושים שישים תשעים ופיתגורס', level: 3,
    parts: [
      num(r`במשולש ישר זווית $\triangle ABC$ ($\sphericalangle C = 90^\circ$) נתון $\sphericalangle A = 30^\circ$ ו־$BC = 6$ ס״מ. מצאו את אורך היתר $AB$.`, 12,
        ['הניצב שמול זווית $30^\\circ$ שווה למחצית היתר.'],
        [r`$BC$ נמצא מול $\sphericalangle A = 30^\circ$, ולכן $AB = 2 \cdot BC = 12$ ס״מ.`]),
      num(r`בטרפז ישר זווית $PQRS$ ($PQ \parallel SR$, $\sphericalangle P = 90^\circ$) נתון $SR = 5$ ס״מ, $QR = 10$ ס״מ ו־$\sphericalangle Q = 30^\circ$. מהו גובה הטרפז $PS$?`, 5,
        ['הורידו גובה מ־$R$ לבסיס $PQ$ וקבלו משולש שלושים שישים תשעים שהיתר שלו $QR = 10$.'],
        [r`הגובה מ־$R$ לבסיס $PQ$ נמצא מול $\sphericalangle Q = 30^\circ$, ולכן אורכו $\frac{10}{2} = 5$ ס״מ, וזהו גם $PS$.`]),
    ],
  },
  {
    id: 'g9-geometry-68', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`, use: 'quiz',
    title: 'בסיס חסר מקטע אמצעים בטרפז', level: 2,
    parts: [
      num(r`בטרפז אורך קטע האמצעים הוא $14$ ס״מ ואורך אחד הבסיסים הוא $9$ ס״מ. מהו אורך הבסיס השני?`, 19,
        [r`$\frac{9 + b}{2} = 14$.`],
        [r`$9 + b = 28 \Rightarrow b = 19$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-69', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`, use: 'quiz',
    title: 'ניצב מול שלושים מעלות', level: 1,
    parts: [
      num(r`במשולש ישר זווית אורך היתר הוא $20$ ס״מ ואחת הזוויות החדות היא $30^\circ$. מה אורך הניצב שמול הזווית בת $30^\circ$?`, 10,
        ['הניצב שמול $30^\\circ$ שווה למחצית היתר.'],
        [r`$\frac{20}{2} = 10$ ס״מ.`]),
    ],
  },
  {
    id: 'g9-geometry-70', topic: 'g9-geometry', lesson: L, unit: `${L}/04-midsegment-and-right`, use: 'quiz',
    title: 'המשפט ההפוך לקטע אמצעים במשולש', level: 2,
    parts: [
      pick(r`ב־$\triangle ABC$, הנקודה $M$ היא אמצע $AB$, והנקודה $N$ על $AC$ כך ש־$MN \parallel BC$. מה מותר להסיק מיד?`,
        [r`$N$ היא אמצע $AC$ ו־$MN = \frac{BC}{2}$`, r`$MN = BC$`, r`$\triangle ABC$ שווה שוקיים`, 'חסר נתון על $N$'], 0,
        ['זהו בדיוק המשפט ההפוך לקטע אמצעים במשולש.'],
        [r`ישר היוצא מאמצע צלע ומקביל לצלע שנייה חוצה את השלישית, ולכן $N$ אמצע $AC$ ו־$MN$ קטע אמצעים.`]),
    ],
  },
];

export default exercises;
