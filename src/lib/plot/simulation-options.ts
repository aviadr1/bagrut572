import { z } from 'zod';

const number = z.number(), positive = number.positive(), flag = z.boolean();
const count = (max: number, min = 1) => z.int().min(min).max(max);
const point = z.strictObject({ x: number, y: number });
const polar = z.strictObject({ r: number.nonnegative(), deg: number });
const pair = z.tuple([number, number]);
const vector = z.tuple([number, number, number]);
const transform = z.strictObject({ a: number, h: number, k: number, flip: flag, abs: z.enum(['none', 'out', 'in']) }).partial();
const polynomial = z.enum(['cubic', 'parabola', 'step', 'quartic']);
const scenes = z.enum(['numbers', 'ropes', 'price', 'trip', 'fence', 'wall', 'pens', 'square', 'inRectangle', 'corner', 'right', 'base', 'rhombus', 'gap', 'cubicGap', 'arch', 'triangle', 'below', 'root', 'rootDown', 'nearest', 'nearestSquare', 'rootGap']);
const members = (ids: string | string[]) => z.array(z.enum(Array.isArray(ids) ? ids : ids ? ids.split(' ') : []));
const indices = z.array(z.int().positive());

/** Every renderer accepts the same embed options in addition to its own settings.
 * The two lists are the control and handle IDs used by the React component. */
function sim<S extends z.ZodRawShape>(controls: string, move: string | string[], own: S) {
  return z.strictObject({
    ...own, ask: z.string(), controls: members(controls), move: members(move),
    lines: indices, tasks: indices, challenge: z.string(), answer: z.string(),
  }).partial();
}

/** Key order is the published gallery order. Add a static client:visible tag in Sim.astro for each new key. */
export const SIM_OPTIONS = {
  GeometricBars: sim('q n sums odd presets', 'a1 a2', {
    show: z.enum(['ratio', 'sum', 'all']), initialA: number, initialQ: number, initialN: count(16, 3), showSums: flag, showOdd: flag,
  }),
  InfiniteSquares: sim('mode n q play line', 'q', {
    show: z.enum(['limit', 'all']), initialMode: z.enum(['cut', 'row']), initialQ: number.gt(0).lt(1), initialN: count(30),
  }),
  GaussPlane: sim('conj neg inv fine', 'z', {
    show: z.enum(['algebraic', 'all']), initialZ: point, showConj: flag, showNeg: flag, showInv: flag,
  }),
  ComplexMultiply: sim('play progress grid', 'z w', { initialZ: point, initialW: point, showGrid: flag }),
  DeMoivre: sim('play n r arg presets', 'z', {
    initialZ: polar.extend({ tex: z.string().optional(), rTex: z.string().optional() }), initialN: count(12),
  }),
  RootsOfUnity: sim('view n arg presets', 'w z', { initialW: polar, initialN: count(12, 2), initialView: z.enum(['search', 'seq', 'sum']) }),
  LociExplorer: sim('locus k show', 'a b z', {
    initial: z.enum(['circle', 'bisector', 'apollonius', 'ellipse', 'hyperbola', 'parabola', 're', 'im', 'zzbar', 'resq', 'imagratio', 'ray']),
    initialA: point, initialB: point, initialK: number, showShape: flag,
  }),
  GeometricSpiral: sim('dial r arg n presets triangles axes', 'z1', {
    show: z.enum(['spiral', 'all']), initialZ1: polar, initialQ: polar, initialN: count(36, 3), showTriangles: flag, showAxisMarks: flag,
  }),
  ComplexSumPath: sim('play n dial r arg presets centre', 'a1', { initialA: point, initialQ: polar, initialN: count(24), showCentre: flag }),
  DotProduct: sim('level', 'u v', { show: z.enum(['angle', 'all']), initialU: point, initialV: point, showLevel: flag }),
  VectorAdd3D: sim('goal u v w shape view', 'u v w', {
    show: z.enum(['add', 'all']), initialGoal: z.enum(['AC', 'DB', "AC'", 'M', 'K', 'P', 'MN']), initialCoef: vector, initialShape: z.enum(['box', 'skew']),
  }),
  PlaneLine3D: sim('plane u1 u2 u3 A normal angle view', '', {
    initialPlane: z.enum(['a', 'b', 'c']), initialU: vector, initialHeight: number, showNormal: flag, showAngle: flag,
  }),
  SolidAngles: sim('solid angle a b h triangle', '', {
    initial: z.enum(['pyramid', 'box', 'prism']), initialAngle: z.enum(['edge', 'face', 'diag', 'plane', 'side']),
    initialA: positive, initialB: positive, initialH: positive, showTriangle: flag,
  }),
  ConicExplorer: sim('kind r p a b tangent', 'M O', {
    initial: z.enum(['circle', 'parabola', 'ellipse', 'hyperbola']), initialA: positive, initialB: positive,
    initialP: positive, initialR: positive, initialCentre: point, showTangent: flag,
  }),
  LocusBuilder: sim('kind play c p ratio', 'M A F2', { initial: z.enum(['mid', 'direct', 'fold', 'press']), initialA: point, initialK: number, showSolution: flag }),
  ExpLogGraph: sim('b tangent log presets', 'b P', { show: z.enum(['exp', 'all']), initialB: positive, initialX: number, showLog: flag, showTangent: flag }),
  DerivativeLink: sim('mode f', 'x', { initial: z.enum(['xe', 'gauss', 'lnx', 'x2e', 'xln']), initialMode: z.enum(['read', 'quiz']), initialX: number }),
  AreaIntegral: sim('f n rects', 'a b', { initial: z.enum(['inv', 'exp', 'exp2', 'odd']), initialA: number, initialB: number, initialN: count(80), showRects: flag }),
  TransformLab: sim('f h k a flip abs goal goalOn', 'graph', { initial: z.enum(['exp', 'ln', 'xe']), initialT: transform, initialGoal: z.int().positive(), showGoal: flag }),
  GrowthDecay: sim('rate M0 t presets', 'M0 t', { show: z.enum(['model', 'halflife', 'all']), initialM: number.nonnegative(), initialRate: number.gt(-100), initialT: number }),
  SecantTangent: sim('h a', 'B', { initialX: number, initialH: number }),
  PolyDerivative: sim('f x', 'x', { initial: polynomial, initialX: number }),
  LevelLine: sim('f k', 'k', { initial: z.enum(['cubic', 'quartic']), initialK: number }),
  ExtremumLab: sim('x rule', ['E', 'P', 'החיתוך', 'הפינה', 'צלע הריבוע הראשון', 'קצה האלכסון'], { initial: scenes, initialX: number, showGraph: flag }),
  GraphReader: sim('mode k x', 'k x', {
    initial: z.enum(['hills', 'touch', 'parabola', 'fold', 'quartic']), show: z.enum(['value', 'sign', 'rise', 'level']), initialX: number, initialK: number,
  }),
  FactGraph: sim('set reset', 'p0 p1 p2 p3 p4', { initial: z.enum(['one', 'two', 'three']), initialY: z.array(number).length(5) }),
  SlopeLab: sim('m b next', 'b m', { initialM: number, initialB: number }),
  ParabolaLab: sim('x a b c', 'P', { initialA: number, initialB: number, initialC: number, initialX: number, showPair: flag }),
  GapLab: sim('x', 'x', { initialX: number }),
  PowerLab: sim('x n m', 'x', { kind: z.enum(['even', 'odd', 'all']), initialN: count(8), initialM: count(8), initialX: number }),
  MirrorLab: sim('f x', 'x', { initial: z.enum(['a', 'b', 'c', 'd']), initialX: number }),
  GraphMover: sim('f k h a flip abs reset', 'graph', {
    initial: z.enum(['square', 'bowl', 'cubic', 'zigzag']), initialT: transform, initialGoal: z.int().positive(), showGoal: flag,
    goal: z.strictObject({ t: transform, why: z.string().min(1) }), showExtrema: flag,
  }),
  DistanceLab: sim('x a', 'x', { initialA: number, initialX: number }),
  FoldOrder: sim('order k', 'k', { initial: z.enum(['fold-first', 'move-first']), initialK: number }),
  TriangleLab: sim('mode', 'A B C', {
    show: z.enum(['angles', 'right', 'midsegment', 'area', 'medians', 'heights', 'perp', 'bisectors', 'bisector']), initial: z.tuple([pair, pair, pair]),
  }),
  QuadLab: sim('mode', 'A B C D', { show: z.enum(['parallelogram', 'trapezoid', 'midpoints']), initial: z.tuple([pair, pair, pair, pair]) }),
  SimilarLab: sim('how by k t', 'C', { show: z.enum(['sides', 'tiles']) }),
  LineLab: sim('step', 'A B', { show: z.enum(['points', 'distance', 'midpoint', 'slope', 'line']), initialA: point, initialB: point }),
  TwoLines: sim('step', 'A B P Q', { show: z.enum(['parallel', 'perpendicular', 'meeting']), initialA: point, initialB: point, initialP: point, initialQ: point }),
  ShapeLab: sim('facts', 'A B C D', { initial: z.tuple([point, point, point, point]), initialFacts: z.enum(['slopes', 'lengths', 'diagonals']) }),
  RollLab: sim('roll kind', '', { initialKind: z.enum(['coin', 'die', 'sum', 'secret']) }),
  GroupLens: sim('group ask cells sums', '', {
    initialGroup: z.enum(['all', 'girls', 'boys', 'music', 'none']), initialAsk: z.enum(['girls', 'boys', 'music', 'none']),
    initialCells: z.tuple([z.uint32(), z.uint32(), z.uint32(), z.uint32()]),
  }),
  BoxDraw: sim('back first red blue', '', { initialRed: z.int().positive(), initialBlue: z.int().positive(), initialBack: z.enum(['in', 'out']), initialFirst: z.enum(['red', 'blue']) }),
  TreeFlow: sim('a p q back', '', {
    initialA: number.min(0).max(100), initialP: number.min(0).max(100), initialQ: number.min(0).max(100), initialBack: flag,
    names: z.strictObject({ A: z.string(), notA: z.string(), B: z.string(), notB: z.string(), unit: z.string() }),
  }),
  RootLab: sim('side', 'v', { initial: z.enum(['up', 'down']), initialP: number, initialC: number }),
  DataLine: sim('n marks', 'point', { initial: z.array(number).min(3).max(9), from: number, to: number, show: z.enum(['center', 'spread', 'all']) })
    .refine((p) => (p.from ?? 0) < (p.to ?? 10), 'The axis end must exceed its start'),
  GroupWidth: sim('width raw', '', { initialWidth: z.literal([5, 10, 20, 30]), showValues: flag }),
  CutAxis: sim('start nums', '', { initial: pair, names: z.tuple([z.string(), z.string()]), initialStart: number }),
  RightTriangleLab: sim('angle size', 'B', { initialAngle: number.gt(0).lt(90), initialSize: positive, show: z.enum(['ratio', 'all']) }),
  ArmsArea: sim('angle mirror', 'זרוע', { initialAngle: number.min(0).max(180), a: positive, b: positive, showMirror: flag, max: number.positive().max(180) }),
  SquareAreaLab: sim('mode a b', '', { show: z.enum(['sum', 'diff']) }),
};

export type SimName = keyof typeof SIM_OPTIONS;
export type SimProps<N extends SimName> = z.infer<(typeof SIM_OPTIONS)[N]>;
export const simNames = Object.keys(SIM_OPTIONS) as SimName[];
export const simName = z.enum(simNames);
export const filterNames = ['controls', 'move', 'lines', 'tasks'] as const;
