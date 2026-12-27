import type { FormulaGroup } from '../../formulas';
const r = String.raw;

/** `official`: the rule is in the Ministry's 4-unit formula sheet. Compared with the sheet itself in December 2026: power, product and composite are there, sum and constant multiple are not. */
const formulas: FormulaGroup[] = [{
  id: 'g10-derivative', title: 'נגזרת ופולינומים', topic: 'g10-derivative', items: [
    { title: 'קצב שינוי ממוצע', tex: r`\frac{f(b)-f(a)}{b-a}`, note: r`השיפוע של הישר בין שתי נקודות על הגרף.`, link: 'g10-derivative/01-rate-of-change/01-steady-or-changing', keys: 'מיתר שיפוע' },
    { title: 'הגדרת הנגזרת', tex: r`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h`, note: r`המספר שהשיפועים מתקרבים אליו כשהנקודות מתקרבות.`, link: 'g10-derivative/01-rate-of-change/03-definition', keys: 'גבול' },
    { title: 'נגזרת של חזקה', tex: r`(x^n)'=n\,x^{n-1}`, note: r`$n$ טבעי. נגזרת של מספר היא $0$.`, official: true, link: 'g10-derivative/02-rules/01-power-and-sum', keys: 'פולינום' },
    { title: 'כפל במספר וסכום', tex: r`(c\cdot f)'=c\cdot f'\qquad(f\pm g)'=f'\pm g'`, note: 'גוזרים איבר איבר.', link: 'g10-derivative/02-rules/01-power-and-sum' },
    { title: 'נגזרת של מכפלה', tex: r`(f\cdot g)'=f'\cdot g+f\cdot g'`, note: 'בכל מחובר גוזרים גורם אחד והשני נשאר.', official: true, link: 'g10-derivative/02-rules/02-product' },
    { title: 'נגזרת של פונקציה מורכבת', tex: r`\big[f(u)\big]'=f'(u)\cdot u'`, note: r`למשל $\big((3x+1)^4\big)'=4(3x+1)^3\cdot3$.`, official: true, link: 'g10-derivative/02-rules/03-chain', keys: 'כלל השרשרת פנימית' },
    { title: 'משיק בנקודה', tex: r`y-f(x_1)=f'(x_1)\,(x-x_1)`, note: r`הנקודה מ־$f$, השיפוע מ־$f'$.`, link: 'g10-derivative/03-tangent/01-at-a-point', keys: 'משוואת משיק' },
    { title: 'עלייה וירידה לפי הנגזרת', tex: r`f'\gt0:\ \text{עולה}\qquad f'\lt0:\ \text{יורדת}`, link: 'g10-derivative/04-investigation/01-increase-decrease', keys: 'תחומי עלייה וירידה' },
    { title: 'קיצון של פולינום', tex: r`f'(x)=0\ \text{ושינוי סימן}`, note: r`מ־$+$ ל־$-$: מקסימום. מ־$-$ ל־$+$: מינימום. בלי שינוי: לא קיצון.`, link: 'g10-derivative/04-investigation/02-extrema', keys: 'מקסימום מינימום' },
  ],
}];
export default formulas;
