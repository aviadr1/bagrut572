# Simulations: props for embedding in units

Use the simulation block in [the editor](cms.md) to select a renderer and a named preset. In a short unit, keep one idea on screen. Set initial values, keep one or two controls and give the student a challenge.

```mdx
import Sim from '~/components/Sim.astro';

<Sim name="GeometricSpiral" version="1" preset="GeometricSpiral/complex-sequences-04-exam-strategy-02-areas" />
```

The versioned record in `src/data/simulations/GeometricSpiral.json` contains the gallery entry and presets. To author a different starting point, add a preset such as this to its `presets` list.

```json
{
  "id": "pentagon",
  "label": "מחזור של חמישה איברים",
  "hide": ["move"],
  "props": {
    "initialQ": { "r": 1, "deg": 72 },
    "initialN": 6,
    "controls": ["n"],
    "lines": [1, 4],
    "ask": "כמה איברים שונים יש בסדרה?",
    "challenge": "הגדילו את $n$. מאיזה איבר הסדרה מתחילה לחזור על עצמה?",
    "answer": "$a_6=a_1$, כי $q^5=1$."
  }
}
```

After publishing the preset, select it by label or use `preset="GeometricSpiral/pentagon"`. The tables describe the renderer inputs after the preset is resolved. Omit a field to keep its default. Use `hide` to preserve an explicitly empty filter on editor saves. A JSON string needs two backslashes for each LaTeX backslash. In the editor use one. The supported inputs for every renderer are defined in `src/lib/plot/simulation-options.ts`.

## Props of every simulation

| Prop | Type | Meaning |
|---|---|---|
| `ask` | string | Replaces the opening question. `$math$` and `**bold**` work. |
| `controls` | string[] | Ids of the controls to keep. `[]` hides all of them. |
| `move` | string[] | Points that can be dragged. The rest are drawn as fixed points. `[]` fixes all of them. The `dial` is a control, not a point. |
| `lines` | number[] | Readout lines to keep, counted from 1 (tables below). `[]` hides the readout. |
| `tasks` | number[] | Built-in challenges to keep, counted from 1. `[]` hides the challenges and the built-in quiz. |
| `challenge` | string | Your own challenge, shown instead of the built-in ones. It is not checked automatically. |
| `answer` | string | Answer to `challenge`, behind a button. |

Polar values are `{ r: 2, deg: 60 }` (whole degrees keep the exact statements such as "real" and "polygon"). Points are `{ x: 1, y: 2 }`.

## Props of each simulation

| Simulation | Own props (default) | `controls` | `move` | `lines` |
|---|---|---|---|---|
| GeometricSpiral | `initialZ1` {r:2,deg:30}, `initialQ` {r:0.85,deg:30}, `initialN` 14, `showTriangles` true, `showAxisMarks` true | dial, r, arg, n, presets, triangles, axes | z1 | 1 values, 2 formula, 3 modulus and argument with numbers, 4 kind of sequence, 5 similar triangles, 6 congruent triangles, 7 real / imaginary terms, 8 one step (`spiral`) |
| ComplexSumPath | `initialA` {x:1.5,y:0}, `initialQ` {r:0.8,deg:50}, `initialN` 5, `showCentre` true | play, n, dial, r, arg, presets, centre | a1 | 1 values, 2 S_n, 3 convergence, 4 closed path |
| ComplexMultiply | `initialZ` {x:2,y:1}, `initialW` {x:1,y:1}, `showGrid` true | play, progress, grid | z, w | 1 values, 2 modulus, 3 argument, 4 similar triangles |
| DeMoivre | `initialZ` {r:1.1,deg:40}, `initialN` 3 | play, n, r, arg, presets | z | 1 z, 2 z^n polar, 3 full turns, 4 z^n algebraic |
| RootsOfUnity | `initialW` {r:1,deg:90}, `initialN` 3, `initialView` 'search' / 'seq' / 'sum' | view, n, arg, presets | w, z | 1 values, 2 z^n, 3 found, 4 formula, 5 sequence, 6 sum, 7 radius |
| GaussPlane | `initialZ` {x:3,y:2}, `showConj` true, `showNeg` false, `showInv` false | conj, neg, inv, fine | z | 1 Re and Im, 2 modulus, 3 polar form, 4 calculator warning, 5 conjugate, 6 negative, 7 inverse |
| LociExplorer | `initial` (ids below), `initialA`, `initialB` points, `initialK`, `showShape` false | locus, k, show | a, b, z | 1 z, 2 left side, 3 right side, 4 verdict, 5 shape, 6 equation |
| GeometricBars | `initialA` 4, `initialQ` 0.75, `initialN` 8, `showSums` false, `showOdd` false | q, n, sums, odd, presets | a1, a2 | 1 formula, 2 a_n and S_n, 3 behaviour, 4 sign, 5 odd places. With `show` ratio: 1 a_1 and a_2, 2 q, 3 sign, 4 size. With sum: 1 values, 2 S_n, 3 hint |
| InfiniteSquares | `initialMode` 'cut' / 'row', `initialQ` 0.5, `initialN` 3 | mode, n, q, play, line | q | 1 setup, 2 partial sum (row: S), 3 limit (row: areas), 4 limit in words (`limit`) |
| DotProduct | `initialU` {x:4,y:2}, `initialV` {x:1,y:3}, `showLevel` true | level | u, v | 1 vectors, 2 product, 3 projection, 4 angle, 5 meaning, 6 lengths and angle, 7 definition (`angle`) |
| VectorAdd3D | `initialGoal` 'M' / 'K' / 'P' / 'MN' (with `add`: 'AC' / 'DB' / "AC'"), `initialCoef` [0.5,0.25,0], `initialShape` 'box' / 'skew' | goal, u, v, w, shape, view | u, v, w | 1 basis, 2 definition, 3 your path, 4 verdict |
| PlaneLine3D | `initialPlane` 'a' (2x+y+2z-4=0) / 'b' (x+z-2=0) / 'c' (z-1=0), `initialU` [1,2,-3], `initialHeight` 2, `showNormal` true, `showAngle` true | plane, u1, u2, u3, A, normal, angle, view | (rotate only) | 1 plane, 2 line, 3 n·u, 4 intersection, 5 angle, 6 parallel, 7 contained |
| SolidAngles | `initial` 'pyramid' / 'box' / 'prism', `initialAngle` (below), `initialA` 6, `initialB` 8, `initialH` 7, `showTriangle` true | solid, angle, a, b, h, triangle | (rotate only) | 1 base of the prism, 2 where the angle is, 3 calculation |
| ConicExplorer | `initial` 'circle' / 'parabola' / 'ellipse' / 'hyperbola', `initialA`, `initialB`, `initialP` 2, `initialR` 4, `initialCentre` {x:1,y:-1}, `showTangent` true | kind, r, p, a, b, tangent | M, O (circle centre) | 1 equation, then the rest in order |
| LocusBuilder | `initial` 'mid' / 'direct' / 'fold' / 'press', `initialA` {x:5,y:1}, `initialK` (c, p or ratio), `showSolution` false | kind, play, c, p, ratio | M, A, F2 | 1 definition, 2-4 distances, 5+ derivation |
| ExpLogGraph | `initialB` 2 (2.7 is read as e), `initialX` 1.5, `showLog` false, `showTangent` true | b, tangent, log, presets | b, P | 1 function, 2 slope at 0, 3 derivative at P, 4 mirror point, 5 base 1 |
| DerivativeLink | `initial` 'xe' / 'gauss' / 'lnx' / 'x2e' / 'xln', `initialMode` 'read' / 'quiz', `initialX` 0.4 | mode, f | x | 1 formulas, 2 values, 3 f' and f, 4 f'' and f |
| AreaIntegral | `initial` 'inv' / 'exp' / 'exp2' / 'odd', `initialA`, `initialB`, `initialN` 6, `showRects` true | f, n, rects | a, b | 1 integral, 2 rectangles, 3 area |
| GrowthDecay | `initialM` 80, `initialRate` -20 (percent per unit), `initialT` 1 | rate, M0, t, presets | M0, t | 1 rate, 2 formula, 3 M(t), 4 T, 5 meaning |
| TransformLab | `initial` 'exp' / 'ln' / 'xe', `initialT` e.g. {h:2, k:-1, a:1, flip:false, abs:'none'/'out'/'in'}, `initialGoal` 1, `showGoal` true | f, h, k, a, flip, abs, goal, goalOn | graph | 1 formula, 2 operations, 3 horizontal asymptote, 4 domain |

LociExplorer ids: `circle`, `bisector`, `apollonius`, `ellipse`, `hyperbola`, `parabola`, `re`, `im`, `zzbar`, `resq`, `imagratio`, `ray`. The built-in quiz of LociExplorer, LocusBuilder and DerivativeLink (mode `quiz`) opens the answer when it is solved.

SolidAngles angles: pyramid `edge`, `face`; box `diag`, `plane`, `side`; prism `diag`, `plane`, `side`.

## `show`: versions for early units

A student must not meet symbols the course has not taught yet. These simulations take `show`; without it they show everything. `show` picks the text, challenges and controls. The generic props still override it.

| Simulation | `show` | What the student sees | For |
|---|---|---|---|
| GeometricBars | `ratio` | a_1, a_2, q, sign and size of q. No a_n, S_n or infinite sum | sequences/01-basics/01-find-ratio |
| GeometricBars | `sum` | adds S_n. No infinite sum, no odd places | sequences/02-finite-sum |
| InfiniteSquares | `limit` | the uncoloured remainder shrinks to 0. No a_1/(1-q) | sequences/03-infinite-sum/01-convergence |
| GaussPlane | `algebraic` | a, b, conjugate, negative, inverse. No modulus, argument or cis | complex/01-algebraic-form |
| GeometricSpiral | `spiral` | rotation and stretch only. No polygons, real terms or similar triangles | complex-sequences/01-spirals/01 |
| VectorAdd3D | `add` | goals AC, DB, AC' with whole coefficients. No ratios on edges | vectors/01-geometric-vectors/01 |
| DotProduct | `angle` | lengths, angle and sign. No coordinates, no projection | vectors/02-dot-product/01 |
| ExpLogGraph | `exp` | exponential only, no logarithm graph | exp-log/01-exponential |
| GrowthDecay | `model` | M_0, q, M(t). No half-life, no ln | growth/01-models/01-model |
| GrowthDecay | `halflife` | adds T. No e^{kt} | growth/01-models/04-half-life |

Others, with the generic props:
- SolidAngles, line and base: `controls={['solid','a','b','h','triangle']} tasks={[1]}`; angle between planes: `initialAngle="face" controls={['a','b','h','triangle']} tasks={[2]}`.
- LocusBuilder in the parabola lesson: `initial="direct" controls={['play','p']}`.
- ComplexMultiply before the polar form: `lines={[1,4]} tasks={[]}` with your own `challenge`.

## Changing a simulation

Shared code is in `src/lib/plot`: `math.ts` and `functions.ts` (pure, tested), `Plot.tsx` (axes, marks, draggable `Handle`), `Scene.tsx` (rotatable 3D), `ui.tsx` (frame, sliders, challenges). The registry loads gallery text from `src/data/simulations/`. Edit the task prompts, explanations and labels under `src/data/sim-copy/`. Preserve numbered placeholders such as `[[1]]` for computed values. To check in a real browser: build, serve on port 4602, then `uv run --with playwright python scripts/verify/sims.py --shots`.

## Text inside a plot
`src/lib/plot/labels.ts` keeps labels apart after every change: labels of handles first, then other labels, names of axes, axis numbers. What has no free place is left out until it has one. `dx`, `dy` and `anchor` of a `Label` are the preferred place, not a fixed one.
Check after a build: `uv run --with playwright python scripts/verify/sim_fit.py` (cut formulas, overlapping text, labels that jump while a point is dragged).
