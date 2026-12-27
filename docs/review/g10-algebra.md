# Review of g10-algebra

27 December 2026, by someone who did not write the topic. **Verdict: ready for students.** No wrong answer was found.

## What was checked

- **Read in full:** 26 units, 6 overviews, all exercises with hints and solutions, 26 guided lessons, triage, formulas, summary page, 7 idea pages.
- **Solved blind:** all 320 parts of the 276 exercises, before opening the answers. 0 disagreements.
- **On screen:** every guided lesson played with wrong answers first (390 dark, 1280 light; every fourth unit at 340 with the keyboard only), and all 32 input and drag steps with the right answer. Every exercise with its solution open, and every quiz question, at 360, 390 and 1280. Idea moments at 390 and 360, dark and light. Printed summary: one page.
- **Sources:** every link on the idea pages opened, and it supports the text. The `official` marks were compared with the Ministry's formula sheet: all correct.
- **Videos:** the "why" texts of 47 videos fit their units.

## Fixed

1. Quiz 1212 offered $(x-7)^2$ and $(x-7)(x-7)$, the same answer twice.
2. 3605: the wording of parts 3 and 4 gave away the answer to part 2.
3. Summary and formula list: $(x-m)(x-n)<0\iff m<x<n$ was printed without the condition $m<n$.
4. On a phone, long formulas in solutions were cut at the end, often just before the result. They are now split over lines (see "Shared code").
5. 3402: one clumsy sentence in the solution.

## Remains

- Nothing known that would mislead a student.
- `02-powers-and-roots/04-exact-lengths`: a display formula is 8 px too wide at 360 px. It scrolls, with a cue.

Weakest unit: `04-systems/03-how-many-meetings`. The step from "one meeting point" to $b^2-4ac=0$ with a parameter is the steepest in the topic. It is explained, but a weak student will need the guided lesson as well.

## Shared code, not changed

An inline formula wider than its line gets `.math-wide` and scrolls without any cue, so its end is simply missing. This is true in every topic. In the results of a quiz the student sees no hint at all. A possible fix is one rule, `.katex.math-wide .katex-html { white-space: normal }`: the box is already left to right, so the lines should read in order. Not tried.

## Not checked

- The videos themselves were not watched. Only the reason given for each was read.
- No real phone, no Safari, no screen reader.
