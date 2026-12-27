import { guided, type Mark } from '../../types';
const r = String.raw;
const f = (x: number) => x * x - 4 * x + 3, g = (x: number) => x - 1;
const base: Mark[] = [{ m: 'fn', f, color: 'a' }, { m: 'fn', f: g, color: 'b' }, { m: 'text', at: [0.15, 4.4], text: 'f', color: 'a' }, { m: 'text', at: [5.3, 3.6], text: 'g', color: 'b' }];
const frame = { label: 'הפרבולה f והישר g נחתכים ב-(1,0) וב-(4,3)', x: [-1, 6] as [number, number], y: [-2.5, 6] as [number, number], aspect: 0.8 };
export default guided({
  goal: 'לומר באילו x גרף אחד נמצא מעל אחר, מהציור ובחישוב',
  minutes: 6,
  steps: [
    {
      kind: 'choice', title: 'איזה חלק לצבוע?', text: r`הפרבולה היא $f$ והישר הוא $g$. איזה חלק של ציר $x$ עונה על ״מתי $f(x)\gt g(x)$״?`, figure: { ...frame, draw: base },
      options: [
        { text: r`משמאל ל־$1$ ומימין ל־$4$`, ok: true, say: r`שם הפרבולה גבוהה יותר.` },
        { text: r`בין $1$ ל־$4$`, say: r`שם הפרבולה יורדת מתחת לישר.` },
        { text: r`מעל $3$`, say: r`$3$ הוא גובה של נקודת מפגש. שאלו על ערכי $x$.` },
      ],
      help: { nudge: r`העמידו עיפרון אנכי והזיזו אותו מימין לשמאל. מי למעלה?`, explain: r`נקודות המפגש ב־$x=1$ וב־$x=4$. בחוץ $f$ למעלה, בפנים $g$.` },
      done: r`$x\lt1$ או $x\gt4$. התשובה נמצאת על ציר $x$.`,
    },
    {
      kind: 'manipulate', title: 'ההפרש בין הגבהים', text: r`הקו האנכי מראה את ההפרש $f(x)-g(x)$. הזיזו את $x$ אל מקום שבו ההפרש **הכי שלילי**.`,
      widget: {
        ...frame, params: [{ id: 'x', label: 'x', min: 0, max: 5, step: 0.5, init: 0.5 }],
        draw: s => [...base, { m: 'seg', a: [s.x, f(s.x)], b: [s.x, g(s.x)], color: f(s.x) > g(s.x) ? 'c' : 'e', width: 4 }],
        read: s => [r`$f(x)-g(x)=${f(s.x) - g(s.x)}$`],
      },
      goal: s => s.x === 2.5, solution: { x: 2.5 },
      near: [{ when: s => f(s.x) > g(s.x), say: r`כאן ההפרש חיובי: $f$ למעלה.` }, { when: s => f(s.x) === g(s.x), say: r`כאן הגרפים נפגשים, וההפרש אפס.` }, { when: () => true, say: r`שלילי, אבל אפשר עוד יותר. לאן הקו מתארך?` }],
      help: { nudge: r`חפשו את הקו הארוך ביותר בין שתי נקודות המפגש.`, sub: { ask: r`מהו $f(x)-g(x)$?`, options: [{ text: r`$x^2-5x+4$`, ok: true, say: r`פרבולה בפני עצמה, עם שורשים $1$ ו־$4$.` }, { text: r`$x^2-3x+2$`, say: r`מחסרים את כל $x-1$: $-4x-x$ ו־$3+1$.` }] }, explain: r`ההפרש הוא $x^2-5x+4$, והוא הכי נמוך באמצע בין השורשים, ב־$x=2.5$.` },
      done: r`ההפרש הוא פרבולה עם שורשים בנקודות המפגש. לכן ״$f$ מעל $g$״ הוא אי־שוויון ריבועי רגיל.`,
    },
    {
      kind: 'blanks', title: 'אותה שאלה בחישוב', text: r`$f(x)=x^2+1$, $\;g(x)=2x+4$. מתי $f(x)\lt g(x)$?`,
      lines: [r`$x^2[[1]]\lt0$`, r`השורשים: $[[2]]$`, r`$[[3]]$`],
      blanks: [
        { answer: '-2x-3', others: [{ tex: '-2x+5', say: r`$1-4=-3$.` }, { tex: '+2x-3', say: r`מחסרים $2x$ משני האגפים.` }] },
        { answer: r`-1,\ 3`, others: [{ tex: r`1,\ -3`, say: r`$(x+1)(x-3)$. מה מאפס כל גורם?` }, { tex: r`2,\ 3`, say: r`סכום $2$ ומכפלה $-3$.` }] },
        { answer: r`-1\lt x\lt3`, others: [{ tex: r`x\lt3`, say: r`בדקו $x=-2$: $5\lt0$ לא נכון.` }, { tex: r`x\gt3`, say: r`$\lt0$ הוא מתחת לציר, בין השורשים.` }] },
      ],
      help: { nudge: r`העבירו את $g$ לאגף של $f$.`, explain: r`$x^2-2x-3\lt0$, השורשים $-1$ ו־$3$, ומתחת לציר ביניהם.` },
      done: r`בדיקה עם $x=0$: $1\lt4$.`,
    },
    {
      kind: 'match', title: 'משפט ותנאי', text: r`תרגמו מילים לסימנים.`,
      pairs: [
        { left: r`$f$ מעל $g$`, right: r`$f(x)\gt g(x)$`, hint: r`משווים את שני הגבהים.` },
        { left: r`$f$ מעל ציר $x$`, right: r`$f(x)\gt0$`, hint: r`הגובה של ציר $x$ הוא $0$.` },
        { left: r`הגרפים נפגשים`, right: r`$f(x)=g(x)$`, hint: r`אותו גובה.` },
        { left: r`$f$ פוגש את ציר $x$`, right: r`$f(x)=0$`, hint: r`גובה אפס.` },
      ],
      help: { nudge: r`״מעל״ הוא $\gt$, ״נפגש״ הוא $=$.`, explain: r`מול $g$ משווים ל־$g(x)$, ומול הציר משווים ל־$0$.` },
      done: r`ציר $x$ הוא בעצמו גרף, של $y=0$.`,
    },
    {
      kind: 'input', title: 'לבד', text: r`$f(x)=5x-6$ ו־$g(x)=x^2$. כמה מספרים שלמים מקיימים $f(x)\ge g(x)$?`, answer: { kind: 'number', value: 2, display: '2' },
      wrong: [{ value: 0, say: r`בין $2$ ל־$3$ אין שלמים, אבל $\ge$ כולל גם את הקצוות.` }, { value: 1, say: r`בדקו את שני הקצוות.` }, { value: 4, say: r`השורשים של $x^2-5x+6$ הם $2$ ו־$3$.` }],
      help: { nudge: r`$x^2-5x+6\le0$.`, sub: { ask: r`האם $x=2$ מקיים $5x-6\ge x^2$?`, options: [{ text: 'כן', ok: true, say: r`$4\ge4$. שוויון מותר.` }, { text: 'לא', say: r`$10-6=4$ ו־$2^2=4$. שוויון מותר ב־$\ge$.` }] }, explain: r`$2\le x\le3$. השלמים: $2$ ו־$3$.` },
      done: r`הקצוות שייכים כשיש שוויון בשאלה.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`מישהו ענה על ״מתי $f(x)\gt g(x)$״ כך: ״בנקודה $(4,3)$״. מה תסבירו לו?`,
      points: ['התשובה היא ערכי x, קטע שלם', 'בנקודת מפגש הגרפים שווים', r`הנקודה היא הגבול של הקטע`],
      model: r`בנקודה $(4,3)$ הגרפים באותו גובה, ולכן שם $f$ לא גדולה מ־$g$. הנקודה היא הגבול. השאלה היא באילו $x$ הגרף של $f$ למעלה, והתשובה היא קטעים על ציר $x$, למשל $x\lt1$ או $x\gt4$.`,
    },
  ],
  takeaways: [r`$f(x)\gt g(x)$: ערכי $x$ שבהם הגרף של $f$ למעלה.`, r`בחישוב: $f(x)-g(x)\gt0$.`],
});
