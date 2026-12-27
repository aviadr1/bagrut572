# Review of the topic g10-roots

27 December 2026. Reviewed by someone who did not write it.

Verdict: ready for students after the fixes below.

## What was checked

- **Exercises:** all 164 (225 parts, 56 quiz questions, 20 of level 4) solved from the question alone, before opening the key. No disagreement with the key. Hints, solutions and wrong options read. Domains, end points and rejected solutions checked in each.
- **Text:** 14 units, 4 lesson openers, 14 guided lessons, 5 idea pages with their replies, the short "why" texts.
- **Drawings:** every drawing of the units at 360 px dark. Every drawing of the exercises, options and solutions at phone width in light, those of lesson 4 also in dark. One unit at 1280 px. Printed summary.
- **Formulas:** compared with the official sheet of 4 units.
- **Sources:** all links of the idea pages opened. They support the text.

## Fixed

1. Guided lesson `02-equations/01`: the reply "you squared each part separately" was tied to 4.5. That mistake gives 7.5.
2. Exercise 4402: the solution spoke of a full dot that the drawing does not have.
3. Exercise 3108 was one step long and marked level 4. It has a second part now, and the verify script covers it.
4. Exercise 2107 is solved at a glance. Level 3, not 4.
5. Guided lesson `03-derivative/01`: asked for "the point on the graph" with the largest slope, while the options are the three marked points.
6. Formulas: the derivative of the root of an expression is on the official sheet and was not marked. The derivative of $\sqrt x$ was marked, and it is there.
7. Printed summary: a sentence that ended in a bare "$\ge0$" is now in words.
8. Axis numbers in drawings of exercises: see `g10-geometry.md`, 14.
9. Lesson 2 repeated one path (square, isolate, square again) in four questions. 2206 is now 2209: for which $k$ does $\sqrt{x+9}+\sqrt x=k$ have a solution, from the graph, and then one case. q2223 is now q2225: a product of two roots.
10. Drawings of 1304 and 3307: no label touches an axis or a number on a phone.
11. New script `scripts/verify/interactive/g10-roots.py`: solves the 64 steps of the 14 guided lessons that have an answer, tries every position of each slider, and checks the written equalities. It found no wrong number.

## The weakest unit

`02-equations/02-two-roots`. The maths is right. Two of its twelve questions (2204, 2205) still follow one path with new numbers, on purpose: it is the main skill of the unit. See 9.

## Not checked

- Videos: only the texts beside them were read.
- Whether each activity responds to touch. Another agent checks that.
