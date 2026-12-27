import { degrees, dist, guided, help, hint, live, n1, no, number, pic, slider, yes, byAngles, mid, type XY } from '../kit.ts';
const r = String.raw, B: XY = [-4, 0], C: XY = [4, 0], M: XY = [0, 0], W = byAngles(68, 68, 5), V = byAngles(70, 40, 7), Q = byAngles(58, 44, 7);

export default guided({
  goal: 'לעבור בין צלעות שוות לזוויות שוות, ולדעת מתי הגובה הוא גם תיכון', minutes: 6,
  steps: [
    { kind: 'manipulate', title: 'שני קווים שמתלכדים', text: r`$AM$ תיכון ו־$AH$ גובה. הזיזו את $A$ עד ששני הקווים הופכים לקו אחד.`,
      widget: live('משולש ABC עם תיכון AM וגובה AH. הקודקוד A זז ימינה ושמאלה', [-5.5, 5.5], [-1, 6.8], [slider('a', r`מיקום $A$`, -3, 3.5, 0.5, 2.5)], ({ a }) => ({ A: [a!, 5.5], B, C, M, H: [a!, 0] }), ({ a }) => ({ poly: ['ABC'], seg: a === 0 ? ['AM2'] : ['AM2', 'AH3-'], right: a === 4 ? [] : ['AHC'], tick: ['BM MC'], mute: a === 0 ? 'H' : '' }),
        { drag: [{ name: 'A', x: 'a', y: 5.5 }], read: ({ a }) => [r`$AB\approx${n1(dist([a!, 5.5], B), 2)},\quad AC\approx${n1(dist([a!, 5.5], C), 2)}$`] }),
      goal: ({ a }) => a === 0, solution: { a: 0 }, near: [{ when: ({ a }) => Math.abs(a!) <= 1, say: 'הקווים כמעט נוגעים. השוו את שני האורכים שמתחת לציור.' }, { when: () => true, say: r`הגובה נוחת רחוק מ־$M$. לאיזה צד צריך להזיז את $A$?` }],
      help: help(r`$H$ צריכה להגיע אל $M$.`, r`כש־$A$ בדיוק מעל $M$, הגובה והתיכון מתלכדים, ואז $AB=AC$.`, r`איפה נמצאת $H$ ביחס ל־$A$?`, yes(r`בדיוק מתחתיה`, r`כן. לכן $A$ צריכה להיות מעל $M$.`), no(r`תמיד באמצע $BC$`, r`באמצע נמצאת $M$. $H$ זזה יחד עם $A$.`)),
      done: r`זה קרה בדיוק כש־$AB=AC$. בכל מיקום אחר התיכון והגובה הם שני קווים שונים.` },
    { kind: 'blanks', title: 'מנסחים את מה שראיתם', text: r`ב־$\triangle ABC$ נתון $AB=AC$, ו־$AM$ תיכון לבסיס $BC$.`,
      lines: [r`$\sphericalangle AMB=[[1]]^\circ$, כי התיכון לבסיס הוא גם גובה`, r`$\sphericalangle BAM=[[2]]$, כי הוא גם חוצה זווית`],
      blanks: [{ answer: '90', others: [{ tex: '60', say: r`שתי הזוויות ליד $M$ שוות, ויחד הן $180^\circ$.` }] }, { answer: r`\sphericalangle CAM`, others: [{ tex: r`\sphericalangle ABM`, say: r`חוצה זווית מחלק את הזווית שממנה הוא יוצא, כאן $\sphericalangle A$.` }, { tex: r`\sphericalangle ACM`, say: r`$\sphericalangle ACM$ היא זווית הבסיס $C$. היא שווה ל־$\sphericalangle B$.` }] }],
      help: hint(r`$\triangle ABM\cong\triangle ACM$ לפי צ.צ.צ. אילו זוויות מתאימות?`, r`מהחפיפה הזוויות ליד $M$ שוות, ולכן כל אחת $90^\circ$. גם שני חלקי $\sphericalangle A$ שווים.`), done: 'קו אחד, שלושה תפקידים: תיכון, גובה וחוצה זווית. זה נכון רק לקו שיוצא מהראש אל הבסיס.' },
    { kind: 'input', title: 'זווית בסיס', text: r`$AB=AC$ וזווית הראש $\sphericalangle A=44^\circ$. חשבו את $\sphericalangle B$.`, figure: pic('משולש שווה שוקיים עם זווית ראש של 44 מעלות', { B: W[0], C: W[1], A: W[2] }, { poly: ['ABC'], tick: ['AB AC'], ang: ['BAC=44°', 'ABC3=?'] }), before: r`\sphericalangle B=`, answer: degrees(68),
      wrong: [{ value: 44, say: r`$\sphericalangle B$ שווה ל־$\sphericalangle C$, לא ל־$\sphericalangle A$.` }, { value: 136, say: r`$136^\circ$ הוא הסכום של שתי זוויות הבסיס יחד.` }, { value: 92, say: r`כך היה יוצא אילו $44^\circ$ הייתה זווית בסיס. כאן היא זווית הראש.` }],
      help: help(r`שתי זוויות הבסיס שוות. כמה נשאר לשתיהן יחד?`, r`$180^\circ-44^\circ=136^\circ$, וחציו $68^\circ$.`, r`מה הסכום $\sphericalangle B+\sphericalangle C$?`, yes(r`$136^\circ$`, 'כן, והוא מתחלק שווה בשווה.'), no(r`$44^\circ$`, r`זו $\sphericalangle A$. השלימו אותה ל־$180^\circ$.`)), done: r`בדיקה: $44+68+68=180$.` },
    { kind: 'choice', title: 'בכיוון ההפוך', text: r`ב־$\triangle ABC$ נתון $\sphericalangle A=70^\circ$ ו־$\sphericalangle B=40^\circ$. אילו צלעות שוות?`, figure: pic('משולש ABC עם זוויות 70 ו־40 מעלות', { A: V[0], B: V[1], C: V[2] }, { poly: ['ABC'], ang: ['BAC=70°', 'ABC3=40°'] }),
      options: [yes(r`$AB=BC$`, r`$\sphericalangle C=70^\circ=\sphericalangle A$. מול $C$ נמצאת $AB$ ומול $A$ נמצאת $BC$.`), no(r`$AC=BC$`, r`הן נפגשות ב־$C$. אילו היו שוות, הזוויות $A$ ו־$B$ היו שוות.`), no(r`$AB=AC$`, r`אז $\sphericalangle B$ ו־$\sphericalangle C$ היו שוות, והן $40^\circ$ ו־$70^\circ$.`)],
      help: hint(r`חשבו את $\sphericalangle C$, ומצאו את הצלעות **שמול** הזוויות השוות.`, r`$\sphericalangle C=70^\circ$. מול $\sphericalangle A$ ו־$\sphericalangle C$ נמצאות $BC$ ו־$AB$.`), done: r`$B$ הוא הראש, והבסיס הוא $AC$. הבסיס לא חייב להיות למטה.` },
    { kind: 'find', title: 'שורה בלי כיסוי', text: r`ב־$\triangle ABC$ נתון ש־$AM$ תיכון ל־$BC$. תלמיד רצה לחשב את $AM$. באיזו שורה אין נימוק?`, figure: pic('משולש ABC ותיכון AM', { B: Q[0], C: Q[1], A: Q[2], M: mid(Q[0], Q[1]) }, { poly: ['ABC'], seg: ['AM'], tick: ['BM MC'] }),
      lines: [{ text: r`$BM=MC$, כי $AM$ תיכון`, say: 'תקין, זו ההגדרה של תיכון.' }, { text: r`$AM\perp BC$, כי תיכון הוא גם גובה`, wrong: true, say: r`זה נכון רק אם $AB=AC$, ואת זה איש לא נתן.` }, { text: r`$AM^2=AB^2-BM^2$, לפי פיתגורס`, say: 'השורה הזאת נובעת מהקודמת. הבעיה התחילה לפניה.' }],
      help: hint('איזו שורה משתמשת בתכונה של משולש שווה שוקיים?', r`לא נתון $AB=AC$, ולכן התיכון לא בהכרח גובה.`), done: r`זה בדיוק מה שראיתם בצעד הראשון: רוב התיכונים אינם גבהים.` },
    { kind: 'input', title: 'גובה לבסיס', text: r`$AB=AC=20$ ו־$BC=24$. חשבו את הגובה מ־$A$.`, before: 'h=', answer: number(16),
      wrong: [{ value: Math.sqrt(976), say: r`חיברתם ריבועים. השוק $20$ היא היתר.` }, { value: 8, say: r`$20-12=8$. מחסרים ריבועים ולא אורכים.` }], help: help('הגובה הוא גם תיכון. מה אורך חצי הבסיס?', r`חצי בסיס $12$, ולכן $h=\sqrt{400-144}=\sqrt{256}=16$.`, r`מה הניצבים במשולש שנוצר?`, yes(r`$h$ ו־$12$`, r`כן, והיתר $20$.`), no(r`$h$ ו־$24$`, r`$24$ הוא הבסיס כולו, והגובה מגיע לאמצע שלו. וניצב לא יכול להיות ארוך מהיתר $20$.`)), done: 'כאן מותר היה להשתמש בחצי הבסיס, כי שוויון השוקיים נתון.' },
    { kind: 'recap', title: 'במילים שלכם', text: 'מה אתם יודעים מיד כשרואים שתי צלעות שוות במשולש?', points: ['הזוויות שמולן שוות', 'הקו מהראש לבסיס הוא תיכון, גובה וחוצה זווית', 'זוויות שוות מחזירות לצלעות שוות'],
      model: 'מול צלעות שוות יש זוויות שוות, וגם להפך. הקו מהראש אל הבסיס הוא גם תיכון, גם גובה וגם חוצה זווית. אם שוויון הצלעות לא נתון, אי אפשר להניח שתיכון הוא גובה.' },
  ],
  takeaways: ['צלעות שוות ⇔ הזוויות שמולן שוות.', 'תיכון, גובה וחוצה זווית מתלכדים רק מהראש אל הבסיס של משולש שווה שוקיים.'],
});
