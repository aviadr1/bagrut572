# Guided lessons ("לנסות יחד")

A guided lesson is the third step of a unit (`#learn`, after the written explanation and the video, before practice). The student has already met the idea, so its opening does not need to teach from nothing, and its ending leads to practice.

One guided lesson per unit. The student does not read an explanation: they build the technique in 6-12 small steps, 5-8 minutes. One idea on screen, the student acts, gets a reaction to exactly what they did, then the next idea. It is separate from the unit text, the exercises and the quiz.

## Editing a guide

Open **שיעורים מודרכים** in the CMS. The unit ID identifies the matching lesson page. The structured form edits the JSON in `src/data/guides/<unit id>.json`. A complete example is [sequences/01-basics/03-two-terms](../src/data/guides/sequences/01-basics/03-two-terms.json). Keep the version, unit, step slots and parameter IDs stable. Saved progress uses the step position and the renderer uses the parameter IDs. Adding a new guide or changing the step sequence requires a repository change so the lesson link, saved progress and any new behavior can be checked together.

For a new guide, copy a record to the path matching an existing unit. Set `version` to 1, `unit` to its full ID, `goal` to one plain sentence, `minutes` to 3 through 9, `steps` to 6 through 12 steps, and `takeaways` to 1 through 3 lines. Discovery uses the path. The [schema](../src/data/interactive/schema.ts) defines the file format and generates the CMS form. The [decoder](../src/data/interactive/decode.ts) translates it into [player types](../src/data/interactive/types.ts).

Write Hebrew with `$...$` or `$$...$$` for LaTeX and `**bold**` for emphasis. Type a single backslash in the editor. When editing raw JSON escape backslashes, for example `"$\\frac{a_m}{a_k}=q^{m-k}$"`.

Every step has a stable `slot` starting at 1, `kind`, a short `title`, `text` of up to 2 or 3 sentences, and an optional static `figure`.

| kind | The student | Extra fields |
|---|---|---|
| `predict` | guesses before knowing; no right or wrong | `options: [{ text, say }]`, `reveal`, `revealFigure?` |
| `choice` | picks one answer | `options: [{ text, say, ok?: true }]`, one `ok`. Shuffled unless `keepOrder: true` |
| `input` | types a number or a complex number | `before?` (LaTeX in front of the field), `answer` with `kind` of `number` and a numeric `value`, or `complex` with `re` and `im`, plus `display` and optional `tol`. Each `wrong` has the same kind and numeric fields plus `say`, `help.sub` required |
| `blanks` | fills a derivation from tiles, one blank after another | `lines` with `[[1]]`, `[[2]]` inside formulas; `blanks: [{ answer, others: [{ tex, say }] }]` |
| `order` | puts the lines of a solution in order (drag or buttons) | `lines: [{ text, why }]` in the **right** order |
| `find` | finds the wrong line in a solution | `lines: [{ text, say, wrong?: true }]`, one `wrong` |
| `match` | matches formula to description or picture | `pairs: [{ left: {kind: "text", text} or {kind: "figure", ...figure}, right, hint }]`, at least 3, right sides all different |
| `manipulate` | drags or slides until a goal is reached, then presses "בדיקה" | `widget`, `goal`, a `target` on each parameter, `near: [{ when, say }]`, `help.sub` required |
| `explain` | reads; at most two per lesson, very short | `next?` (button text) |
| `recap` | explains in their own words, then compares and ticks | `points` (2-4), `model`. Always the last step |

All graded kinds (`choice, input, blanks, order, find, match, manipulate`) need a `done` message after a correct answer and a `help` object with a short `nudge` and a full `explain`. For `input` and `manipulate`, also include a smaller question in `help.sub` with `ask` and `options` as in a choice step.

The player runs the ladder: first wrong try = your specific reaction + `nudge`; second = the smaller question; third = `explain`, the solved state is shown and the student goes on. The student can also climb it with the help button. In `choice`, `find`, `blanks` and `match` a wrong option is only switched off, so the student always gets there. There is no dead end to handle and no score.

### Pictures and widgets

`figure` and `widget` share one frame: `label` (what a blind student must know), `x: [min, max]`, `y?` (without it units are square, centred on 0; use that for the Gauss plane and geometry), `aspect?` (height/width, default 0.7), `axes?`, `grid?`, `xName?`, `yName?`.
`draw` is a list of marks: `dot, seg, arrow, poly, ring, arc, fn, area, bar, text` (see `Mark`). Colours are names (`a`..`e`, `fg`, `muted`), never hex. Labels use `a_1`, `z^2`, `\bar{z}`, `\u{v}`, not `$`. Helpers in `types.ts`: `polar(r, degrees)` and `space(x, y, z)` (a flat drawing of a solid).

In a static figure, each mark uses the discriminator `m`. A polygon stores its points as objects with `x` and `y`. Use `"show"` or `"hide"` for axes, grid and sliders. Omit them for the player default. To hide the vertical axis title, set `hideYName` to true.

### Goals and live math

For a widget with a fixed background and movable handles, put its marks in `widget.marks`. If moving a control changes the actual drawing, supply a registered `widget.draw` ID instead. Use exactly one of those fields.

In `widget.params`, give each parameter an `id`, `label`, `min`, `max`, `step`, `init`, and `target`. All the initial values together must miss the goal. All the targets together must solve it. A drag coordinate can use a fixed value, a named parameter, or a computed position. For instance, `{"kind":"param","param":"q"}` moves the ratio slider.

The following goal requires both comparisons to hold.

```json
{
  "kind": "all",
  "tests": [
    { "param": "r", "op": "eq", "value": 2 },
    { "param": "t", "op": "eq", "value": 120 }
  ]
}
```

Allowed operators are `eq`, `ne`, `lt`, `lte`, `gt`, and `gte`. Put the most specific feedback first in `near`. Each item has `say` and a `when` with the same shape as the goal. Leave `when` out of the last item to make it the fallback. The first matching item wins. Keep a slider visible unless a draggable handle controls the parameter.

Executable math belongs in `src/data/interactive/<unit id>.ts` only when a renderer, coordinate transform or computation needs it. For example the [two terms adapter](../src/data/interactive/sequences/01-basics/03-two-terms.ts) computes bar heights and live formulas from the current ratio. A data-only guide needs no adapter. A guide that needs code can export a `GuideBehaviors` object or a function of its validated record that produces one. For example, this adapter draws the point, and the record selects it with `"draw": "point"` in its widget.

```ts
import type { GuideBehaviors } from '../../decode';
import { polar } from '../../types';

export default {
  draw: { point: ({ r, t }) => [{ m: 'dot', at: polar(r, t), color: 'b' }] },
} satisfies GuideBehaviors;
```

A computed condition such as a distance with tolerance can use `{"kind":"predicate","key":"onCircle"}` with a matching `predicate.onCircle` in that unit. Function graphs refer to a `curve` by ID. Live readouts use `read` and should avoid giving away the answer. The loader resolves each ID within its behavior type and unit. It never evaluates text from the CMS as code.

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

For a migration, run `node scripts/verify/interactive/snapshot.mjs` with the same script before and after the change. Compare the output by unit. It hashes displayed values and samples math, drawings, readouts, feedback and dragging at multiple states. A matching sample does not prove two functions equivalent at every input.

1. `bunx vitest run tests/interactive.test.ts tests/guide-cms.test.ts` checks: the unit exists, every formula parses, every option has a reaction, exactly one right answer, `answer.display` is accepted by the parser, each `wrong` value gets its own reaction, the goal is not reached at the start and is reached by `solution`, every picture draws finite numbers, lengths. It does **not** check that the mathematics is right.
2. Numbers: recompute **every** number of the lesson, including the claims in reactions ("$162$ is $18\cdot9$"), in `scripts/verify/interactive/<topic>.py` with sympy or numpy, from the givens and not by copying the answers. See `sequences.py` there. Run: `uv run --with sympy --with numpy python scripts/verify/interactive/<topic>.py`.
3. Play it: `bun run build`, `bunx astro preview --port <yours>`, then
   `uv run --with playwright python scripts/verify/interactive/play.py http://localhost:<port> shots <unit id> [<unit id> ...]`, and again with `--width 1280 --dark` and with `--width 340 --keyboard`. It answers wrongly on purpose, climbs the help, reloads in the middle and checks focus and overflow. Look at the pictures in `shots/` (ignored by git). Then play the right path yourself once. Stop your server.
4. `bun run check`, `bun run test`, `bun run build`, `git pull --rebase origin main`, push.

## Engine

- `<GuidedLesson unit={id} next={{ href, label }} />` (`src/components/interactive/GuidedLesson.astro`) renders a small card, or nothing when the unit has no guided lesson. The player, KaTeX and the content of that one unit load when the student presses the button. `hasGuided(id)` from `src/lib/interactive.ts` tells if there is one.
- Place and completion: `bagrut572:guided:v1` in localStorage, through `src/lib/interactive-progress.ts` (`getGuided`, `isGuidedDone`, `saveGuided`). Every change fires the event of `progress.ts`, so `onProgressChange` hears it.
- Going back shows a finished step fresh, with "ממשיכים" already available.
