import { guided } from '../../types';
import { asin, pic, sin, to } from '../../../topics/g10-trig/draw';
const r = String.raw;
const tri = pic({ alt: 'משולש ABC עם הגובה BH. CA שווה 9, CB שווה 6, זווית C 35 מעלות', pts: { C: [0, 0], A: [9, 0], B: to([0, 0], 6, 35), H: [to([0, 0], 6, 35)[0], 0] }, of: ['CAB'], dash: ['BH'], right: ['BHA'], at: { H: [14, -13] }, s: { CA: '9', CB: '6' }, a: { ACB: '35°' } });

export default guided({
  goal: 'לחשב שטח משולש משתי צלעות והזווית שביניהן, ולמצוא זווית או צלע מתוך שטח',
  minutes: 7,
  steps: [
    {
      kind: 'blanks', title: 'הגובה חסר',
      text: r`$CA=9$, $CB=6$, $\sphericalangle C=35^\circ$. הגובה לא נתון. השלימו.`, figure: tri,
      lines: [r`ב־$\triangle CHB$: $BH=[[1]]$`, r`$S=\frac{CA\cdot BH}2=[[2]]$`, r`$S\approx[[3]]$`],
      blanks: [
        { answer: r`6\sin35^\circ`, others: [{ tex: r`9\sin35^\circ`, say: r`$9$ הוא הבסיס. היתר של $\triangle CHB$ הוא $CB=6$.` }, { tex: r`6\cos35^\circ`, say: r`זה $CH$, הקטע שליד הזווית. הגובה מולה.` }] },
        { answer: r`\frac{9\cdot6\sin35^\circ}2`, others: [{ tex: r`9\cdot6\sin35^\circ`, say: 'זה שטח של מקבילית. המשולש הוא חצי ממנה.' }, { tex: r`\frac{9\cdot6}2`, say: r`כאילו $CB$ הוא הגובה. זה היה נכון רק אם $\sphericalangle C=90^\circ$.` }] },
        { answer: '15.49', others: [{ tex: '27', say: r`זה השטח שהיה מתקבל בזווית ישרה. הסינוס של $35^\circ$ קטן מ־$1$.` }, { tex: '30.97', say: 'שכחתם לחלק בשתיים.' }] },
      ],
      help: { nudge: r`$BH$ מול $35^\circ$, ו־$CB$ הוא היתר.`, explain: r`$BH=6\sin35^\circ$, ולכן $S=\frac{9\cdot6\sin35^\circ}2\approx15.49$.` },
      done: r`לא היינו צריכים לחשב את הגובה בנפרד. הוא נכנס לנוסחה בתור $6\sin35^\circ$.`,
    },
    {
      kind: 'choice', title: 'הנוסחה הכללית',
      text: r`מחליפים את $9$ ב־$a$, את $6$ ב־$b$ ואת $35^\circ$ ב־$\gamma$. מה מתקבל?`,
      options: [
        { text: r`$S=\frac12ab\sin\gamma$`, ok: true, say: r`$b\sin\gamma$ הוא הגובה לצלע $a$.` },
        { text: r`$S=\frac12ab$`, say: r`נכון רק אם $\sin\gamma=1$, כלומר בזווית ישרה.` },
        { text: r`$S=\frac12(a+b)\sin\gamma$`, say: 'שטח הוא מכפלה של שני אורכים. כאן חיברתם אותם.' },
      ],
      help: { nudge: r`כתבו את $\frac{9\cdot6\sin35^\circ}2$ עם האותיות.`, explain: r`$\frac{a\cdot b\sin\gamma}2=\frac12ab\sin\gamma$.` },
      done: r`אפשר היה להוריד גובה גם מ־$A$ לצלע $CB$. אז הגובה הוא $a\sin\gamma$, והבסיס $b$. אותה נוסחה.`,
    },
    {
      kind: 'match', title: 'איזו זווית',
      text: r`בכל שורה ידועות שתי צלעות של $\triangle ABC$. התאימו את הזווית שנכנסת לנוסחה.`,
      pairs: [
        { left: r`$AB$ ו־$AC$`, right: r`$\sphericalangle A$`, hint: 'איזו אות משותפת לשני השמות?' },
        { left: r`$BA$ ו־$BC$`, right: r`$\sphericalangle B$`, hint: 'שתי הצלעות יוצאות מאותו קודקוד. מיהו?' },
        { left: r`$AC$ ו־$CB$`, right: r`$\sphericalangle C$`, hint: 'חפשו את הקודקוד המשותף.' },
      ],
      help: { nudge: 'הזווית נמצאת בקודקוד שבו שתי הצלעות נפגשות.', explain: r`האות המשותפת לשתי הצלעות היא הקודקוד: $AB$ ו־$AC$ נפגשות ב־$A$.` },
      done: 'האות שחוזרת בשני השמות היא הקודקוד של הזווית.',
    },
    {
      kind: 'input', title: 'נתונות זוויות אחרות',
      text: r`במשולש $ABC$: $AB=5$, $AC=8$, $\sphericalangle B=100^\circ$, $\sphericalangle C\approx38^\circ$. חשבו את השטח, שתי ספרות אחרי הנקודה. השתמשו בזוויות כפי שהן כתובות.`,
      before: 'S=', answer: { kind: 'number', value: 20 * sin(42), display: (20 * sin(42)).toFixed(2), tol: 0.05 },
      wrong: [
        { value: 20 * sin(38), say: r`הצבתם את $\sphericalangle C$. $AB$ לא נוגעת ב־$C$.` },
        { value: 20 * sin(100), say: r`הצבתם את $\sphericalangle B$. $AC$ לא נוגעת ב־$B$.` },
        { value: 40 * sin(42), say: 'הזווית נכונה. שכחתם את החצי.' },
      ],
      help: {
        nudge: r`$AB$ ו־$AC$ נפגשות ב־$A$. הזווית הזאת לא נתונה, אבל אפשר למצוא אותה.`,
        sub: { ask: r`מהי $\sphericalangle A$?`, options: [{ text: r`$42^\circ$`, ok: true, say: r`$180^\circ-100^\circ-38^\circ$.` }, { text: r`$138^\circ$`, say: 'זה סכום שתי הזוויות הנתונות. צריך להשלים אותו.' }] },
        explain: r`$\sphericalangle A=42^\circ$, ולכן $S=\frac12\cdot5\cdot8\cdot\sin42^\circ\approx13.38$.`,
      },
      done: 'לפעמים צריך צעד אחד לפני הנוסחה: סכום הזוויות.',
    },
    {
      kind: 'input', title: 'מהשטח אל הזווית',
      text: r`שתי צלעות של משולש חד זוויות הן $7$ ו־$10$, והשטח $28$. מהי הזווית ביניהן, במעלות?`,
      before: r`\gamma=`, answer: { kind: 'number', value: asin(0.8), display: `${asin(0.8).toFixed(2)}^\\circ`, tol: 0.1 },
      wrong: [
        { value: asin(0.4), say: r`ב־$\frac{28}{70}$ חסר החצי שבנוסחה. חצי מ־$70$ הוא $35$, ולכן מחלקים ב־$35$.` },
        { value: 0.8, say: r`זה הסינוס של הזווית. עכשיו צריך $\sin^{-1}$.` },
      ],
      help: {
        nudge: r`הציבו: $28=\frac12\cdot7\cdot10\cdot\sin\gamma$.`,
        sub: { ask: r`מהו $\sin\gamma$?`, options: [{ text: r`$\frac{28}{35}=0.8$`, ok: true, say: 'חילקנו בחצי המכפלה.' }, { text: r`$\frac{35}{28}=1.25$`, say: 'סינוס לא יכול להיות גדול מ־1.' }] },
        explain: r`$\sin\gamma=0.8$, ולכן $\gamma\approx53.13^\circ$.`,
      },
      done: r`כתבנו ״חד זוויות״ בכוונה. ביחידה הבאה תראו איזו זווית נוספת מתאימה.`,
    },
    {
      kind: 'recap', title: 'עכשיו אתם מסבירים',
      text: r`מאיפה בא הסינוס בנוסחה $S=\frac12ab\sin\gamma$, ואיזו זווית מציבים?`,
      points: [r`$b\sin\gamma$ הוא הגובה לצלע $a$`, 'הזווית היא זו שבה שתי הצלעות נפגשות', 'אם נתונה זווית אחרת, משלימים קודם ל־180 מעלות'],
      model: r`שטח הוא חצי בסיס כפול גובה. אם הבסיס הוא $a$, הגובה נמצא במשולש ישר זווית שהיתר שלו $b$, מול $\gamma$, ולכן הוא $b\sin\gamma$. $\gamma$ היא הזווית שבין שתי הצלעות. אם נתונה זווית אחרת, מוצאים אותה קודם מסכום הזוויות.`,
    },
  ],
  takeaways: [r`$S=\frac12ab\sin\gamma$, כש־$\gamma$ **בין** $a$ ל־$b$.`, 'הקודקוד המשותף לשתי הצלעות אומר איזו זווית להציב.'],
});
