# Review of the interactive idea pages of course 572

27 December 2026. All 42 pages of `src/content/ideas` without the grade 10 topics, reviewed by someone who did not write them.

## What was checked

- **Text and maths:** every page and every reply text read in full. Numbers recomputed by hand or in a script.
- **Every moment (117 at the time of the review):** driven with `ideas_drive.py` at 390 and 360 px, dark and light. No failure. Every moment was then finished on purpose. In 116 the green reply was reached and looked at in light colours at 360 px. The last one (`MidpointSides` with only $b$) has only a handle to drag. Its drag was tested, its green reply was only read.
- **Touch:** all 44 drawing handles dragged with real touch events in a mobile context. All move, and the page does not scroll meanwhile. A swipe that starts on the drawing scrolls the page: 115 of 117 at once, the other two (`LogSlope`, `SameArea`) when tried again on a fresh page.
- **Sources:** all 98 links requested. See "Not checked" for the ones that block scripts.
- The `.tsx` files were read only where something looked wrong.

## Fixed

Wrong or misleading:

1. `exp-log/03`: $e^{100}$ has 44 digits, not 43. The table now gives exact digit counts.
2. `exp-log/04`: $2\cdot1.609$ was written as $3.219$. Now $\approx3.22$.
3. `exp-log/05`: "$92-34$, about $57$". Now $91.7-34.4$.
4. `sequences/01`: the text said both jumps at 622 are 1.414, the drawing shows 1.414 and 1.415. The text now says so, and where the exact middle is.
5. `space/01`: the question claimed that every diagonal road is less than half as steep.
6. `analytic/02`: the question spoke of thirty folds, the drawing has 21.
7. `vectors/04`: the opening question about the chance that two lines meet was never answered. Now it is.
8. `complex/02`: the reply said "it will get longer" for the option "longer or shorter", and spoke of a side when the question was about an arrow.

Sources:

9. `exp-log/03`: the link leads to Garrett's paper, not to "The Bateman function revisited".
10. `analytic/03`: wrong patent title, and a link that opens a page now.
11. `sequences/01`: dead link to the SFU handbook replaced.
12. `growth`: source added for the mass of a bacterium. `complex/06`: source added for the gap closed in 1920.
13. "Escape velocity" on the analytic opener was added from memory. Opened: it supports the text.

Clarity and consistency:

14. `sequences/04` used "מנה" both for a dose and for a ratio. The dose is now "כמות".
15. The openers of exp-log, sequences, complex-sequences and growth had no self-check, the other four did. Added.
16. The opener of complex-sequences gave distances without the starting distance. `analytic/05`: one awkward reply.

Shared code:

17. `Found`: a formula wider than its cell was cut. The table now switches to columns by content. No table of today's 55 idea pages needs it in its first state. Tested by forcing a formula 54 px too wide into a cell at 360 px: it fits afterwards.
18. `ideas_drive.py` reports cut cells. `ideas_shots.py` takes `--port`.
19. `passed` and `join` existed three times. They now live in `answer.ts`, and the topic helpers export them from there. The three reply builders stay: their field names differ, and merging them means editing about 20 story files for no gain to students.

## The three weakest pages, improved

These gained most from more work. All three were changed after the review. Three moments were added and one was replaced, so the 42 pages now have 120.

1. **`growth` (opener).** It had one moment, then mostly text. The still picture of growth meeting a ceiling is now `ThreeDishes`: three dishes look the same after 3 hours (75, 79, 80 thousand), students guess how far apart they will be after 10, then move time on (912, 2878, 10240).
2. **`complex-sequences/04-exam-strategy`.** The strategy in the title was only told. `SortFacts` replaces `HexagonShadows`: students guess whether each of six exam facts is about size, direction or both, then change only one of the two and see whether the fact breaks. The hexagon drawing is gone, its point is one sentence in the text.
3. **`exp-log/04-integrals`.** "Draw rectangles" had no drawing, and the inner derivative had no moment. In `LayBricks` students place the rectangles over $\frac1x$ and slide the leftovers into one square. In `MatchDerivative` they tune $k$ until the derivative of their guess covers the function. The text was shortened, and a self-check on $\int\frac{x}{x^2+4}dx$ was added.

The new moments got the same checks as the others: every guess tested, 390 and 360 px, dark and light, dragged by touch, finished on purpose and looked at.

## Not checked

- Real phones, Safari and Firefox. Everything ran in Chrome on Windows.
- Sound (`sequences/01`): the buttons were not listened to.
- Screen readers. Only labels in the code.
- Sources that block scripts, not opened: two Springer papers (titles checked elsewhere), the AMS page on Newcomb, Ferguson on Project Euclid, the PDF of Kutschera and Rom. Formulas that MathWorld shows as pictures.
- No student has tried these pages. Whether a weak student follows them is a judgement, not a measurement.
