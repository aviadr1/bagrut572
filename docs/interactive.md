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
`draw` is a list of marks: `dot, seg, arrow, poly, ring, arc, curve, fn, area, bar, text` (see `Mark`). Colours are names (`a`..`e`, `fg`, `muted`), never hex. Labels use `a_1`, `z^2`, `\bar{z}`, `\u{v}`, not `$`. Helpers in `types.ts`: `polar(r, degrees)` and `space(x, y, z)` (a flat drawing of a solid).

In a static figure, each mark uses the discriminator `m`. A polygon stores its points as objects with `x` and `y`. Use `"show"` or `"hide"` for axes, grid and sliders. Omit them for the player default. To hide the vertical axis title, set `hideYName` to true.

### Drawing from data

Use `widget.marks` for static annotations. Add a `widget.preset` for live behavior. The player paints the marks first and puts handles on top. For a custom drawing, use `widget.draw` alone.

For example, this widget lets the student slide or drag a point along a cubic. The graph, tangent, readout and feedback all use the same formula.

```json
{
  "label": "גרף של פונקציה ממעלה שלישית ומשיק בנקודה הנעה לאורך הגרף",
  "x": [-3, 3], "y": [-8, 8],
  "params": [
    { "id": "x", "label": "$x$", "min": -2.5, "max": 2.5, "step": 0.25, "init": 0.5, "target": 2 }
  ],
  "preset": {
    "kind": "functionGraph", "expression": "x^3 - 3*x",
    "probe": "x", "handle": "P", "tangent": true,
    "lines": ["$f([[x]])=[[value]]$", "$f'([[x]])=[[slope]]$"]
  }
}
```

- Set the step's `goal` to `{"kind":"probe","tests":[{"quantity":"slope","op":"eq","value":9,"tol":1e-9}]}`. The same rule works in `near[].when`. Use `value` for height. Comparisons use unrounded numbers. Each test must pass. Optional `tol` uses strict absolute error below the tolerance for `eq`, or its complement for `ne`.
- Turn on `derivative` for a dashed graph of the first derivative, or `projection` to drop a vertical line to the axis. Omit `handle` for a plain dot. Keep the slider available to move past holes. Omit `probe` entirely for a plain graph with adjustable coefficients. Use `[[formula]]` inside math delimiters to display the expression.
- The independent variable defaults to `x`. For `a*q^t`, set `variable` to `t` and define sliders `a` and `q`. The optional probe is a slider ID. If it matches the independent variable, the slider moves the point along that axis. For fixed curves, add a mark such as `{"m":"curve","expression":"2^x","from":0,"to":4,"color":"b"}`. Static marks have no sliders.
- Enter a real expression up to 256 characters with parentheses, `+ - * / ^`, `pi`, `e`, `sqrt`, `abs`, `ln`, `log` (base 10), `log_2`, `exp`, `sin`, `cos` or `tan`. Use explicit multiplication between names. Angles default to degrees. Set `angles` to `radians` for radian arguments. Use case-sensitive parameter names starting with a letter, followed by letters, digits or underscores. Avoid reserved constants and function names.
- The real evaluator carries a first derivative through each operation. Undefined samples break the curve. A missing slope suppresses the tangent. Check boundaries and singularities yourself. For example, split curves at known poles and check corners before using slope as a goal. Sampling and floating-point arithmetic cannot certify continuity or differentiability.
- Compare a formula of slider values directly with `{"kind":"formula","expression":"a*q^4","op":"eq","value":101.25,"tol":5}`. A Cartesian drag coordinate can also follow a formula such as `{"kind":"formula","expression":"2*t+2"}`. The other coordinate should control a parameter, or provide a custom inverse drag callback.
- Set a slider's `format` to `degrees` or `degreesRounded` (two decimal places). Use a unit-specific `show` callback for other custom formats.

### Free exploration before starting the guide

Each `manipulate` step automatically offers an ungraded copy of its widget in the opening card. The student can reset it, switch activities or copy a direct link. For example, `#learn-4` opens the midpoint activity in the [Gauss plane lesson](../src/data/guides/complex/02-gauss-plane/01-points-and-vectors.json). The number is the stable step slot. Do not renumber steps to change the opening activity.

Optional fields on the step control the preview.

- Set `preview` to `featured` on one step to open it first at `#learn`. With `auto` or no selection, an editable graph comes first if available, otherwise the first eligible widget opens.
- Set `preview` to `guidedOnly` if the diagram would give away an earlier prediction. It stays in the guided sequence and cannot be opened from a preview link. If all previews are hidden, only the regular start or resume card appears.
- Use `previewText` for a self-contained Hebrew invitation when the step text assumes earlier work. The original question stays in the guide.

For an editable function, set `intro` on a `functionGraph` preset with a `probe`. Its invitation replaces the step text unless `previewText` is set. See the [tangent lesson](../src/data/guides/g10-derivative/03-tangent/02-given-slope.json). This editor uses the preset's axes, sliders and live lines. Lesson-specific background marks and callbacks stay in the guided step. Starting the guide discards temporary edits and uses the original formula and saved position.

### Checking and independent challenges

Free exploration recognizes a correct state as you move. The בדיקה button uses the same condition as the guided step, with the first matching targeted response or its hint. A changed graph formula suspends the original check until restored. None of these checks writes progress.

Use the optional guide-level `lab` for a visual challenge that needs no numbered step. Its link is `#learn-lab`. The [two-condition sequence](../src/data/guides/sequences/01-basics/04-system.json) uses two sliders and three bars. The [intersection](../src/data/guides/g10-algebra/04-systems/02-line-and-curve.json) uses two curves and a draggable point.

- Give each control a unique name, range, step, initial value and one known target. The targets are for verification only.
- Write layers in drawing order. Curve formulas use `x` and the slider names. Dots, polygon vertices, bar heights and readings use slider names. Angles are in degrees. A dot with a handle needs a slider ID as its horizontal coordinate.
- Write a `residual` formula whose absolute value falls below `1e-8` at every valid solution. For two equalities, add the absolute differences to prevent cancellation. Use the full values for checking even when readings are rounded.
- Give a hint that suggests a next move and a success explanation that applies to all solutions. Run `node scripts/verify/guide-labs.mjs` to check the slider ranges.

### Other presets

| Preset | Inputs | Example |
|---|---|---|
| `exponentialFit` | Sliders `a`, `q` with positive `q`, measurement pairs, time limit, point order, equation or sample readout | [Growth model](../src/data/guides/growth/01-models/01-model.json) |
| `complexPoint` | Sliders `a`, `b` and a symbol. Supply `difference.w` and `difference.z` for the vector between two points, or provide static marks | [Gauss plane](../src/data/guides/complex/02-gauss-plane/01-points-and-vectors.json) |
| `geometricBars` | First term 1, ratio `(param - subtract) / divideBy`, count and display clipping. The readout stays lesson-specific | [Convergence](../src/data/guides/sequences/03-infinite-sum/01-convergence.json) |

Changing a measurement or ratio can invalidate a numerical hint, readout, solution or target. Check each related field and test the edited activity. Preserve the original parameter IDs and step order.

### Goals and live math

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

A computed condition such as a distance with tolerance can use `{"kind":"predicate","key":"onCircle"}` with a matching `predicate.onCircle` in that unit. A custom `fn` mark refers to a `curve` callback by ID. Live readouts use `read` and should avoid giving away the answer. The loader resolves each ID within its behavior type and unit. It never evaluates text from the CMS as code.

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
