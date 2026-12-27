# Review of g10-probability

27 December 2026, by someone who did not write the topic.

**Verdict:** correct and ready. The one serious problem was in the drawings.

## What was checked

- **Maths:** about 193 questions solved before looking at the answer (100 to 149, 200 to 242, 300 to 339, 400 to 459). No disagreement. 243 to 249 were checked with the solution visible, not blind.
- **Text:** all 20 units, guided lessons and 5 idea pages read in full.
- **Sources:** Linda, Eddy, Kerrich, Gardner, Monty Hall and Galileo: the numbers in the text agree with the sources.
- The figure of exercise 451 (`04-tree/06-combined`): correct.
- **Screens:** every guided lesson played to the end with wrong answers first, at 360 px dark and 390 px light. Every exercise figure, with solutions open and in the quiz, looked at 360 px, again after the axis numbers grew to 11 px. Reading step at 1280 px. Idea pages at 390 px.
- **Print:** the summary page of the topic, light and dark. One A4 page, nothing cut.
- **Formulas:** compared with the Ministry sheet (`4-MATH-Formula_NEW.pdf`, 4 pages), read as pictures.
- **Videos:** title and channel of every video match YouTube, and the "why" texts were read. The videos were not watched.

## Fixed

Drawings:

1. In tables and trees of the guided lessons the bar of $\overline A$ and $\overline B$ cut through the letter and was hard to tell from $A$ and $B$. It now stands above the letter. (`figs.ts`; the `\bar` of the shared plot is made for small letters.)
2. Three sliders had labels lying on a line of the drawing: the strip of 100 people, the two bars of customers, the girls and boys.
3. "לא מחוסנים" touched the border of its table.

Text:

4. `03-conditional/04-combined`: the general product and the product of independent events stood in one wide block. They are now two formulas, and the second is called a special case.
5. `04-tree/01` and `04-tree/03`: formulas that were cut at 360 px.
6. Four guided lessons had sorting steps that were cut on a phone.

The official marks agree with the sheet.

## What remains

- `02-table/03-two-by-three`, quiz question 4: the table scrolls 86 px inside its box at 360 px. In practice 130, 220 and 322 it is 5 to 57 px.
- **For the owner of `src/lib/plot`:** `\bar{}` in `richText` is too low for capital letters.
- **For the owner of the exercise card:** long solution lines scroll inside their own box at 360 px (229 px wide). Nothing is lost, but a student has to notice the scroll.

## The weakest unit

`02-table/03-two-by-three`. The tables are the widest of the topic, and on a small phone the student does not see the whole table at once.

## Not checked

- Real phones, Safari, Firefox and screen readers. Everything ran in Chrome on Windows.
- The videos themselves.
