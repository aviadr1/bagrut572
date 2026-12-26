# Guided lessons ("לנסות יחד")

A guided lesson is the third step of a unit (`#learn`, after the written explanation and the video, before practice). The student has already met the idea, so its opening does not need to teach from nothing, and its ending leads to practice.

One guided lesson per unit. The student does not read an explanation: they build the technique in 6-12 small steps, 5-8 minutes. One idea on screen, the student acts, gets a reaction to exactly what they did, then the next idea. It is separate from the unit text, the exercises and the quiz.

- Content: `src/data/interactive/<unit id>.ts`, for example `src/data/interactive/sequences/01-basics/03-two-terms.ts` for the unit `sequences/01-basics/03-two-terms`. Creating the file is all it takes: the unit page finds it by its path. No registration.
- Types, with comments on every field: `src/data/interactive/types.ts`. **Read it first**, then the complete example above, then copy the example and change it.
- The engine (`src/components/interactive/`, `src/lib/interactive*`) belongs to the interactive engineer. Missing something? Ask, do not edit.

## Format

```ts
import { guided } from '../../types';
const r = String.raw;                       // every string with LaTeX
export default guided({
  goal: 'למצוא סדרה שלמה משני איברים',        // plain text, no formulas
  minutes: 6,
  steps: [ /* 6-12 */ ],
  takeaways: [r`$\frac{a_m}{a_k}=q^{m-k}$`],  // 1-3 lines, shown at the end
});
```

Every step has `kind`, `title` (short), `text` (up to 2-3 sentences) and an optional static `figure`.

| kind | The student | Extra fields |
|---|---|---|
| `predict` | guesses before knowing; no right or wrong | `options: [{ text, say }]`, `reveal`, `revealFigure?` |
| `choice` | picks one answer | `options: [{ text, say, ok?: true }]`, one `ok`. Shuffled unless `keepOrder: true` |
| `input` | types a number or a complex number | `before?` (LaTeX in front of the field), `answer` (as in exercises: `number` / `complex`), `wrong: [{ value, say }]` (`value: [re, im]` for complex), `help.sub` required |
| `blanks` | fills a derivation from tiles, one blank after another | `lines` with `[[1]]`, `[[2]]` inside formulas; `blanks: [{ answer, others: [{ tex, say }] }]` |
| `order` | puts the lines of a solution in order (drag or buttons) | `lines: [{ text, why }]` in the **right** order |
| `find` | finds the wrong line in a solution | `lines: [{ text, say, wrong?: true }]`, one `wrong` |
| `match` | matches formula to description or picture | `pairs: [{ left: text or Figure, right, hint }]`, at least 3, right sides all different |
| `manipulate` | drags or slides until a goal is reached, then presses "בדיקה" | `widget`, `goal: (s) => boolean`, `solution`, `near: [{ when, say }]`, `help.sub` required |
| `explain` | reads; at most two per lesson, very short | `next?` (button text) |
| `recap` | explains in their own words, then compares and ticks | `points` (2-4), `model`. Always the last step |

All graded kinds (`choice, input, blanks, order, find, match, manipulate`) also need:

```ts
help: {
  nudge: 'רמז שמכוון מבט, בלי לתת את התשובה',
  sub: { ask: r`שאלה קטנה יותר`, options: [{ text, say, ok: true }, { text, say }] },   // required for input and manipulate
  explain: r`ההסבר המלא, כולל התשובה`,
},
done: r`אחרי תשובה נכונה: למה זה עבד, או מה כדאי לשים לב אליו`,
```

The player runs the ladder: first wrong try = your specific reaction + `nudge`; second = the smaller question; third = `explain`, the solved state is shown and the student goes on. The student can also climb it with the help button. In `choice`, `find`, `blanks` and `match` a wrong option is only switched off, so the student always gets there. There is no dead end to handle and no score.

### Pictures and widgets

`figure` and `widget` share one frame: `label` (what a blind student must know), `x: [min, max]`, `y?` (without it units are square, centred on 0; use that for the Gauss plane and geometry), `aspect?` (height/width, default 0.7), `axes?`, `grid?`, `xName?`, `yName?`.
`draw` is a list of marks: `dot, seg, arrow, poly, ring, arc, fn, area, bar, text` (see `Mark`). Colours are names (`a`..`e`, `fg`, `muted`), never hex. Labels use `a_1`, `z^2`, `\bar{z}`, `\u{v}`, not `$`. Helpers in `types.ts`: `polar(r, degrees)` and `space(x, y, z)` (a flat drawing of a solid).

A widget adds parameters; `draw`, `read`, `goal` and `near` get the state `s`, for example `{ r: 1, t: 60 }`:

```ts
{
  kind: 'manipulate', title: 'מסובבים', text: r`גררו את $z$ למקום של $2\,\text{cis}\,120^\circ$.`,
  widget: {
    label: 'מישור גאוס עם נקודה z שאפשר לגרור', x: [-3, 3], aspect: 1, xName: 'Re', yName: 'Im',
    params: [
      { id: 'r', label: '$|z|$', min: 0, max: 3, step: 0.5, init: 1 },
      { id: 't', label: r`$\arg z$`, min: 0, max: 355, step: 5, init: 0, show: (v) => `${v}^\\circ` },
    ],
    drag: [{ name: 'z', label: 'z', r: 'r', deg: 't' }],        // or { x: 'a', y: 'b' }; a number or (s) => number is fixed
    draw: ({ r, t }) => [{ m: 'ring', at: [0, 0], r: 2, dash: true }, { m: 'arrow', a: [0, 0], b: polar(r, t), color: 'b' }],
    read: ({ r, t }) => [`$z=${r}\\,\\text{cis}\\,${t}^\\circ$`],
  },
  goal: ({ r, t }) => r === 2 && t === 120, solution: { r: 2, t: 120 },
  near: [
    { when: ({ t }) => t === 120, say: 'הכיוון מדויק. עכשיו בדקו את המרחק מהראשית.' },
    { when: ({ r }) => r === 2, say: 'המרחק נכון. עכשיו סובבו.' },
  ],
  help: { /* nudge, sub, explain */ }, done: '...',
}
```

Values always sit on the step grid, so `===` is safe for steps like 0.5, 0.1 or 5. For computed values compare with a tolerance. Every parameter gets a slider (keyboard access); `slider: false` hides it when a handle covers it. First matching `near` wins: put specific cases first. `read` must not say whether the goal was reached.

## How to write a good one

1. **Start from the mistake.** List the 3-4 mistakes students make in this unit (the unit's Mistake block, the hints of its exercises). Every one of them should appear as an option, a wrong value or a wrong line with its own reaction.
2. **Act before explaining.** Open with a `predict` or a `manipulate`, not with a definition. The rule should be the student's conclusion; name it in `done`.
3. **One new idea per step.** A usual path: predict > see or move it > say it as a formula (`blanks`) > use it (`input`) > the trap (`choice` / `manipulate`) > whole solution (`order`) > catch a mistake (`find`) > `recap`. Use at least 4 kinds. Do not repeat a kind twice in a row.
4. **Reactions answer the thought, not the result.** Say what the student probably did and where to look: "ספרתם את האיברים. אנחנו סופרים את המעברים ביניהם." Never only "לא נכון", never "טעות", "חבל", "קל". The player already writes "נכון."
5. **`nudge` points, `sub` shrinks, `explain` tells.** The smaller question should be solvable by anyone and lead straight back to the step.
6. **In `find`**, a line that follows correctly from an earlier wrong line is fine; say so in its `say`. Only the first wrong line has `wrong: true`.
7. **Own numbers.** Do not reuse the numbers of the unit text, its exercises or its quiz.
8. **Style.** Second person plural, short sentences, no emoji, no marketing, no exclamation marks. Hebrew stays outside `$...$` (or in `\text{}`). Name the objects: "$a_1$", not "הוא". For quotes in Hebrew use ״ ״.
9. **Length.** `text` at most 420 characters, reactions at most 320, `title` 70 (formulas count as 4). On a 340 px phone the picture, the question and the button should fit on about one screen.

## Checking

1. `bunx vitest run tests/interactive.test.ts` checks: the unit exists, every formula parses, every option has a reaction, exactly one right answer, `answer.display` is accepted by the parser, each `wrong` value gets its own reaction, the goal is not reached at the start and is reached by `solution`, every picture draws finite numbers, lengths. It does **not** check that the mathematics is right.
2. Numbers: recompute **every** number of the lesson, including the claims in reactions ("$162$ is $18\cdot9$"), in `scripts/verify/interactive/<topic>.py` with sympy or numpy, from the givens and not by copying the answers. See `sequences.py` there. Run: `uv run --with sympy --with numpy python scripts/verify/interactive/<topic>.py`.
3. Play it: `bun run build`, `bunx astro preview --port <yours>`, then
   `uv run --with playwright python scripts/verify/interactive/play.py http://localhost:<port> shots <unit id> [<unit id> ...]`, and again with `--width 1280 --dark` and with `--width 340 --keyboard`. It answers wrongly on purpose, climbs the help, reloads in the middle and checks focus and overflow. Look at the pictures in `shots/` (ignored by git). Then play the right path yourself once. Stop your server.
4. `bun run check`, `bun run test`, `bun run build`, `git pull --rebase origin main`, push.

## Engine

- `<GuidedLesson unit={id} next={{ href, label }} />` (`src/components/interactive/GuidedLesson.astro`) renders a small card, or nothing when the unit has no guided lesson. The player, KaTeX and the content of that one unit load when the student presses the button. `hasGuided(id)` from `src/lib/interactive.ts` tells if there is one.
- Place and completion: `bagrut572:guided:v1` in localStorage, through `src/lib/interactive-progress.ts` (`getGuided`, `isGuidedDone`, `saveGuided`). Every change fires the event of `progress.ts`, so `onProgressChange` hears it.
- Going back shows a finished step fresh, with "ממשיכים" already available.
