import { guided, polar } from '../../types';
const r = String.raw;

export default guided({
  goal: 'לבחור לבד את הכלי: צמוד, השוואת חלקים, חילוק או שורש, ולהוכיח שמספר ממשי',
  minutes: 8,
  steps: [
    {
      kind: 'manipulate', title: 'מתי ההופכי הוא הצמוד?', text: r`על המסך: $z$, הצמוד $\overline z$ וההופכי $\dfrac1z$. מצאו מקום שבו $\dfrac1z$ ו־$\overline z$ הם **אותה נקודה**.`,
      widget: {
        label: 'מישור גאוס עם z שאפשר לגרור, הצמוד שלו וההופכי שלו', x: [-2.7, 2.7], aspect: 0.9, xName: 'Re', yName: 'Im',
        params: [{ id: 'r', label: '$|z|$', min: 0.5, max: 2.5, step: 0.25, init: 2 }, { id: 't', label: 'הזווית של $z$', min: 15, max: 165, step: 15, init: 45, show: (v) => `${v}^\\circ` }],
        drag: [{ name: 'z', label: 'z', r: 'r', deg: 't' }],
        draw: ({ r: m, t }) => [
          { m: 'seg', a: [0, 0], b: polar(2.6, -t), color: 'muted', dash: true }, { m: 'arrow', a: [0, 0], b: polar(m, t), color: 'b' },
          { m: 'dot', at: polar(m, -t), color: 'a', label: m === 1 ? undefined : '\\bar{z}' }, { m: 'dot', at: polar(1 / m, -t), color: 'c', r: 4, label: m === 1 ? undefined : '1/z' },
        ],
        read: ({ r: m }) => [r`מרחק הצמוד מהראשית: $${m}$, $\quad$ מרחק ההופכי: $${Math.round(100 / m) / 100}$`],
      },
      goal: ({ r: m }) => m === 1, solution: { r: 1, t: 45 },
      near: [
        { when: ({ r: m }) => m === 0.75 || m === 1.25, say: r`קרוב. הן כמעט נפגשות, המשיכו עוד קצת.` },
        { when: ({ r: m }) => m > 1, say: r`שתי הנקודות תמיד על אותה קרן, אז הסיבוב לא יעזור. שנו את המרחק של $z$.` },
        { when: ({ r: m }) => m < 1, say: r`עכשיו ההופכי רחוק מהצמוד לכיוון השני. עברתם את המקום.` },
      ],
      help: {
        nudge: r`סיבוב מזיז את שתי הנקודות יחד. רק המרחק מהראשית מפריד ביניהן.`,
        sub: { ask: r`איזה מספר חיובי שווה להופכי שלו?`, options: [{ text: '$1$', ok: true, say: r`לכן צריך $|z|=1$.` }, { text: r`$\frac12$`, say: r`ההופכי של $\frac12$ הוא $2$.` }] },
        explain: r`$|z|=1$, בכל זווית. אז $z\overline z=1$, ולכן $\overline z=\dfrac1z$.`,
      },
      done: r`$z\overline z=|z|^2$. כש־$|z|=1$ המכפלה היא $1$, ולכן $\overline z=\dfrac1z$. זה הכלי המרכזי בהוכחות.`,
    },
    {
      kind: 'blanks', title: 'z לפי תכונות', text: r`נתון $z\overline z=34$, $\ z+\overline z=-6$, והחלק המדומה של $z$ חיובי. מצאו את $z=a+bi$ בלי לפתוח סוגריים.`,
      lines: [r`$z+\overline z=[[1]]$, ולכן $a=[[2]]$`, r`$b^2=34-a^2=[[3]]$`, r`$b=[[4]]$`],
      blanks: [
        { answer: '2a', others: [{ tex: '2bi', say: r`זה ההפרש $z-\overline z$. בסכום $bi$ ו־$-bi$ מתבטלים.` }, { tex: 'a', say: r`החלק הממשי מופיע גם ב־$z$ וגם ב־$\overline z$.` }] },
        { answer: '-3', others: [{ tex: '-6', say: r`$-6$ הוא $2a$.` }, { tex: '3', say: r`$2a=-6$, אז $a$ שלילי.` }] },
        { answer: '25', others: [{ tex: '43', say: r`$(-3)^2=9$ חיובי, ומחסרים אותו מ־$34$.` }, { tex: '31', say: r`חיסרתם $3$. צריך לחסר $a^2$.` }] },
        { answer: '5', others: [{ tex: r`\pm5`, say: r`הנתון על החלק המדומה כבר בוחר סימן אחד.` }, { tex: '-5', say: r`נתון שהחלק המדומה חיובי.` }] },
      ],
      help: { nudge: r`$z+\overline z=2a$ ו־$z\overline z=a^2+b^2$.`, explain: r`$2a=-6$, $a=-3$, $\ b^2=34-9=25$, ו־$b=5$. $\ z=-3+5i$.` },
      done: r`$z=-3+5i$. הסכום עם הצמוד נותן את הממשי, והמכפלה נותנת את המרחק.`,
    },
    {
      kind: 'match', title: 'ארבעה ביטויים דומים', text: r`$z=1-2i$. התאימו לכל ביטוי את הערך שלו.`,
      pairs: [
        { left: r`$|z|^2$`, right: '$5$', hint: r`מרחק בריבוע: $1^2+2^2$.` },
        { left: r`$z^2$`, right: r`$-3-4i$`, hint: r`פתחו $(1-2i)(1-2i)$, כולל האיבר האמצעי.` },
        { left: r`$z+\overline z$`, right: '$2$', hint: r`החלקים המדומים מתבטלים, ונשאר פעמיים הממשי.` },
        { left: r`$z-\overline z$`, right: '$-4i$', hint: r`החלקים הממשיים מתבטלים: $-2i-2i$.` },
      ],
      help: { nudge: r`חשבו קודם את מי שחייב להיות ממשי.`, explain: r`$|z|^2=1+4=5$, $\ z^2=1-4i-4=-3-4i$, $\ z+\overline z=2$, $\ z-\overline z=-4i$.` },
      done: r`$|z|^2$ ו־$z^2$ הם מספרים שונים. הראשון הוא $z\cdot\overline z$, ותמיד ממשי.`,
    },
    {
      kind: 'choice', title: 'מה הצמוד מגלה?', text: r`חישבתם את הצמוד של ביטוי $w$, וקיבלתם $\overline w=-w$. מה אפשר להסיק?`,
      figure: { label: 'נקודה w, הצמוד שלה כשיקוף בציר הממשי, והנגדי שלה בצד השני של הראשית', x: [-3, 3], aspect: 0.75, xName: 'Re', yName: 'Im', draw: [{ m: 'dot', at: [1.6, 1.3], color: 'b', label: 'w' }, { m: 'dot', at: [1.6, -1.3], color: 'a', label: '\\bar{w}' }, { m: 'dot', at: [-1.6, -1.3], color: 'c' }, { m: 'text', at: [-2.1, -1.5], text: '−w', color: 'c' }, { m: 'seg', a: [1.6, 1.3], b: [1.6, -1.3], dash: true, color: 'muted' }, { m: 'seg', a: [1.6, 1.3], b: [-1.6, -1.3], dash: true, color: 'muted' }] },
      options: [
        { text: r`$w$ מדומה טהור או אפס`, ok: true, say: r`$a-bi=-a-bi$ מחייב $a=0$.` },
        { text: r`$w$ ממשי`, say: r`זה נכון כש־$\overline w=w$, כלומר כשהשיקוף לא מזיז אותו.` },
        { text: r`$w$ חייב להיות אפס`, say: r`נסו $w=2i$: הצמוד הוא $-2i$, וזה בדיוק $-w$.` },
        { text: r`$|w|=1$`, say: r`נסו $w=2i$: התנאי מתקיים והמודול הוא $2$.` },
      ],
      help: { nudge: r`בציור $\overline w$ ו־$-w$ רחוקים. לאן צריך להזיז את $w$ כדי שייפגשו?`, explain: r`$a-bi=-a-bi$, ולכן $2a=0$. $w$ נמצא על הציר המדומה.` },
      done: r`שני מבחנים: $\overline w=w$ פירושו ממשי, ו־$\overline w=-w$ פירושו מדומה טהור או אפס.`,
    },
    {
      kind: 'order', title: 'בונים הוכחה', text: r`נתון $|z|=1$ ו־$z^2\neq-1$. הוכיחו ש־$w=\dfrac{z}{1+z^2}$ ממשי.`,
      lines: [
        { text: r`$\overline w=\dfrac{\overline z}{1+\overline z^{\,2}}$`, why: r`מתחילים מהצמוד של $w$. הוא עובר דרך כל פעולה.` },
        { text: r`$|z|=1$, לכן $\overline w=\dfrac{\frac1z}{1+\frac1{z^2}}$`, why: r`אחרי שיש $\overline z$ בביטוי, אפשר להציב במקומו $\frac1z$.` },
        { text: r`כופלים מונה ומכנה ב־$z^2$: $\ \overline w=\dfrac{z}{z^2+1}$`, why: r`השברים הפנימיים נוצרו בהצבה, ולכן מנקים אותם אחריה.` },
        { text: r`$\overline w=w$, ולכן $w$ ממשי`, why: r`את המסקנה כותבים אחרי שחזרנו לביטוי המקורי.` },
      ],
      help: { nudge: r`איפה משתמשים בנתון $|z|=1$? מה צריך להיות כתוב לפני כן?`, explain: r`צמוד, הצבת $\overline z=\frac1z$, פישוט השבר, והשוואה ל־$w$.` },
      done: r`לא הצבנו $a+bi$ אפילו פעם אחת. דוגמה: עבור $z=1$ מתקבל $w=\dfrac12$.`,
    },
    {
      kind: 'find', title: 'שני ריבועים שהתבלבלו', text: r`$z=3+i$. תלמידה חישבה את $\dfrac{\overline z}{z}$:`,
      lines: [
        { text: r`$\dfrac{\overline z}{z}=\dfrac{\overline z\cdot\overline z}{z\cdot\overline z}$`, say: r`כפל מונה ומכנה בצמוד של המכנה. תקין.` },
        { text: r`$z\cdot\overline z=|z|^2=10$`, say: r`$9+1=10$. תקין.` },
        { text: r`$\overline z\cdot\overline z=|z|^2=10$`, wrong: true, say: r`$\overline z\cdot\overline z$ הוא $\overline z^{\,2}$, ריבוע רגיל. $|z|^2$ דורש את $z$ כפול הצמוד שלו.` },
        { text: r`$\dfrac{\overline z}{z}=\dfrac{10}{10}=1$`, say: r`החילוק נכון לפי שתי השורות שלפניו. אחת מהן לא נכונה.` },
      ],
      help: { nudge: r`אם התוצאה הייתה $1$, היה יוצא ש־$\overline z=z$. האם $3+i$ ממשי?`, explain: r`$\overline z^{\,2}=(3-i)^2=8-6i$, ולכן המנה היא $\dfrac{8-6i}{10}=\dfrac45-\dfrac35i$.` },
      done: r`התוצאה הנכונה היא $\dfrac45-\dfrac35i$. המודול שלה $1$, כי $z$ ו־$\overline z$ באותו מרחק מהראשית.`,
    },
    {
      kind: 'match', title: 'איזה כלי?', text: r`לפני שמחשבים, מחליטים. איך תתחילו כל שאלה?`,
      pairs: [
        { left: r`$(2-i)z=3+i$`, right: r`מבודדים ומחלקים בעזרת הצמוד`, hint: r`יש רק $z$, בחזקה ראשונה. אפשר לבודד.` },
        { left: r`$z+3\,\overline z=8-2i$`, right: r`מציבים $a+bi$ ומשווים חלקים`, hint: r`$z$ ו־$\overline z$ יחד. אי אפשר לבודד.` },
        { left: r`$z^2=9+40i$`, right: r`שלוש משוואות עם המודול`, hint: r`מחפשים שורש ריבועי של מספר נתון.` },
        { left: r`$|z|=1$, הוכיחו שביטוי ב־$z$ ממשי`, right: r`מחשבים את הצמוד של הביטוי`, hint: r`אין כאן מה לפתור. איזה מבחן מזהה מספר ממשי?` },
      ],
      help: { nudge: r`חפשו סימן אחד בכל שאלה: $\overline z$, $z^2$, או המילה ״הוכיחו״.`, explain: r`$z$ לבד: חילוק. $\overline z$: השוואת חלקים. $z^2$: שלוש משוואות. הוכחה: צמוד.` },
      done: r`ההחלטה הזו לוקחת כמה שניות וחוסכת חצי עמוד של אלגברה.`,
    },
    {
      kind: 'input', title: 'שני כלים בשאלה אחת', text: r`$\dfrac{z^2}{i}=-24-7i$, והחלק הממשי של $z$ חיובי. מצאו את $z$.`,
      before: 'z=', answer: { kind: 'complex', re: 4, im: -3, display: '4-3i' },
      wrong: [
        { value: [3, 4], say: r`הריבוע של זה הוא $-7+24i$. נראה שחילקתם ב־$i$ במקום לכפול בו.` },
        { value: [4, 3], say: r`הגדלים נכונים. בדקו את הסימן של $2ab$ ב־$z^2$.` },
        { value: [-4, 3], say: r`זה הפתרון השני של $z^2$. החלק הממשי שלו שלילי.` },
        { value: [7, -24], say: r`זה $z^2$. נשאר למצוא שורש ריבועי שלו.` },
      ],
      help: {
        nudge: r`קודם בודדו את $z^2$, ורק אז חפשו שורש.`,
        sub: { ask: r`למה שווה $i(-24-7i)$?`, options: [{ text: '$7-24i$', ok: true, say: r`$-7i^2=7$. עכשיו שלוש משוואות.` }, { text: '$-7-24i$', say: r`$-7i\cdot i=-7i^2$, וזה חיובי.` }] },
        explain: r`$z^2=7-24i$, המודול $25$. $\ a^2=16$, $b^2=9$, ו־$2ab<0$. לכן $z=\pm(4-3i)$, והמבוקש $4-3i$.`,
      },
      done: r`בדיקה:$$\begin{aligned}(4-3i)^2&=16-24i-9\\&=7-24i\end{aligned}$$ וחילוק ב־$i$ נותן $-24-7i$.`,
    },
    {
      kind: 'recap', title: 'במילים שלכם', text: r`איך תחליטו באיזה כלי להתחיל, ואיך מוכיחים שמספר ממשי בלי להציב $a+bi$?`,
      points: [r`מחפשים סימן: רק $z$, או $\overline z$, או $z^2$`, r`$\overline w=w$ פירושו ש־$w$ ממשי`, r`כש־$|z|=1$ מציבים $\overline z=\frac1z$`],
      model: r`אם מופיע רק $z$ מבודדים ומחלקים. אם מופיע גם $\overline z$ משווים חלקים, ואם יש $z^2$ מוצאים שורש. בהוכחה מחשבים את הצמוד של הביטוי: אם הוא חזר לעצמו, המספר ממשי. אם $|z|=1$ מחליפים את $\overline z$ ב־$\frac1z$.`,
    },
  ],
  takeaways: [r`$z\,\overline z=|z|^2$, וזה לא $z^2$.`, r`$\overline w=w$: ממשי. $\ \overline w=-w$: מדומה טהור או אפס.`, r`$|z|=1$: $\ \overline z=\dfrac1z$.`],
});
