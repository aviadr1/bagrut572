import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
/** For every built-in challenge: a state reachable with the controls that solves it. Unsolved at the start, solved there. */
const mods = import.meta.glob('../src/components/sims/*.tsx', { eager: true }) as Record<string, { default: ComponentType<Record<string, unknown>> }>;
const solved = (n: string, props: object) => renderToString(createElement(mods[`../src/components/sims/${n}.tsx`].default, props as Record<string, unknown>)).includes('sim-try-ok');
const E = Math.E;
/** [simulation, start props that select the group, solutions in order] */
const KEY: [string, object, object[]][] = [
  ['GeometricSpiral', {}, [{ initialQ: { r: 1, deg: 72 } }, { initialQ: { r: 2, deg: 60 } }, { initialZ1: { r: 2, deg: 0 }, initialQ: { r: 0.8, deg: 45 } }]],
  ['ComplexSumPath', {}, [{ initialQ: { r: 1, deg: 45 }, initialN: 8 }, { initialQ: { r: 0.5, deg: 0 } }, { initialQ: { r: 0.6, deg: 180 }, initialN: 6 }]],
  ['ComplexMultiply', {}, [{ initialW: { x: 0, y: 1 } }, { initialW: { x: 1, y: -0.5 } }, { initialW: { x: -0.5, y: 0 } }]],
  ['DeMoivre', {}, [{ initialZ: { r: Math.SQRT2, deg: 45 }, initialN: 4 }, { initialZ: { r: 1, deg: 144 }, initialN: 5 }, { initialZ: { r: 1.1, deg: 30 }, initialN: 3 }]],
  ['GaussPlane', {}, [{ initialZ: { x: 3, y: 4 } }, { initialZ: { x: -2, y: -2 } }, { initialZ: { x: 0, y: 1 }, showInv: true }]],
  ['GeometricBars', {}, [{ initialQ: -2 }, { initialQ: -0.5, showSums: true }, { initialQ: 0.75, showSums: true }]],
  ['InfiniteSquares', {}, [{ initialN: 7 }, { initialQ: 0.9, initialN: 22 }]], ['InfiniteSquares', { initialMode: 'row' }, [{ initialQ: 0.75 }]],
  ['DotProduct', {}, [{ initialV: { x: 2, y: 1 } }, { initialV: { x: -1, y: 2 } }, { initialV: { x: -1, y: -3 } }]],
  ['VectorAdd3D', {}, [{ initialCoef: [1, 1, 0.5] }]], ['VectorAdd3D', { initialGoal: 'K' }, [{ initialCoef: [1, 0.5, 0.5] }]], ['VectorAdd3D', { initialGoal: 'P' }, [{ initialCoef: [0.25, 1, 1] }]], ['VectorAdd3D', { initialGoal: 'MN' }, [{ initialCoef: [-0.5, 0.5, 1] }]],
  ['PlaneLine3D', {}, [{ initialU: [1, 0, -1] }, { initialU: [1, 0, -1], initialHeight: 1 }, { initialU: [2, 1, 2] }]],
  ['SolidAngles', {}, [{ initialH: 5 }, { initialA: 12, initialB: 2 }]], ['SolidAngles', { initial: 'box' }, [{ initialA: 7, initialB: 7 }, { initialA: 5, initialB: 7 }]], ['SolidAngles', { initial: 'prism' }, [{ initialH: 10 }, { initialH: 5, initialAngle: 'plane' }]],
  ['ConicExplorer', { initial: 'circle' }, [{ initialCentre: { x: 4, y: 4 } }]], ['ConicExplorer', { initial: 'parabola' }, [{ initialP: 4 }, { initialP: 4 }]], ['ConicExplorer', {}, [{ initialB: 4 }, { initialB: 5 }, { initialA: 3, initialB: 5 }]], ['ConicExplorer', { initial: 'hyperbola' }, [{ initialB: 4 }]],
  ['ExpLogGraph', {}, [{ initialB: E }, { initialB: 0.5 }, { initialX: 2, showLog: true }]],
  ['DerivativeLink', {}, [{ initialX: 1 }, { initialX: 2 }]], ['DerivativeLink', { initial: 'lnx' }, [{ initialX: E }, { initialX: Math.exp(1.5) }]], ['DerivativeLink', { initial: 'xln' }, [{ initialX: Math.exp(-1) }, { initialX: 2 }]],
  ['AreaIntegral', {}, [{ initialB: E }, { initialA: 2 }]], ['AreaIntegral', { initial: 'exp' }, [{ initialA: -3, initialB: 0 }]], ['AreaIntegral', { initial: 'exp2' }, [{ initialB: 1.25 }]], ['AreaIntegral', { initial: 'odd' }, [{ initialA: -1, initialB: 1 }]],
  ['GrowthDecay', {}, [{ initialT: 6.2 }, { initialRate: 7 }, { initialRate: -50 }]],
  ['GeometricBars', { show: 'ratio' }, [{ initialQ: 0.5 }, { initialQ: -1.5 }, { initialQ: 1 }]], ['GeometricBars', { show: 'sum' }, [{ initialQ: 2 }, { initialQ: -1, showSums: true }, { initialQ: 1 }]], ['GaussPlane', { show: 'algebraic' }, [{ initialZ: { x: 0, y: -2 } }, { initialZ: { x: 2, y: 0 } }, { initialZ: { x: -4, y: 3 } }]],
  ['GeometricSpiral', { show: 'spiral' }, [{ initialQ: { r: 1, deg: 30 } }, { initialQ: { r: 0.5, deg: 90 } }, { initialQ: { r: 1.1, deg: 330 } }]], ['GrowthDecay', { show: 'model' }, [{ initialRate: -25 }, { initialM: 60 }, { initialRate: -50, initialT: 2 }]], ['DotProduct', { show: 'angle' }, [{ initialV: { x: -1, y: 2 } }, { initialV: { x: -1, y: -3 } }, { initialV: { x: 2, y: 1 } }]],
  ['VectorAdd3D', { show: 'add' }, [{ initialCoef: [1, 1, 0] }]], ['VectorAdd3D', { show: 'add', initialGoal: 'DB' }, [{ initialCoef: [1, -1, 0] }]], ['VectorAdd3D', { show: 'add', initialGoal: "AC'" }, [{ initialCoef: [1, 1, 1] }]],
  ['RootsOfUnity', {}, [{}, { initialN: 4, initialW: { r: 1, deg: 180 } }, { initialN: 4, initialW: { r: 1, deg: 80 } }]],
  ...([['exp', [{ k: -2 }, { flip: true }, { a: -1, k: 3 }, { k: -2, abs: 'out' }]], ['ln', [{ h: 2 }, { flip: true }, { abs: 'out' }, { abs: 'in' }]], ['xe', [{ a: -1 }, { h: -2 }, { a: 2, abs: 'in' }]]] as const).flatMap(([initial, ts]) => ts.map((t, i): [string, object, object[]] => ['TransformLab', { initial, initialGoal: i + 1 }, [{ initialT: t }]])),
];
describe('built-in challenges', () => {
  for (const [n, start, sols] of KEY) sols.forEach((sol, i) => it(`${n} ${JSON.stringify(start)} challenge ${i + 1}`, () => {
    expect(solved(n, { ...start, tasks: [i + 1] }), 'already solved at the start').toBe(false);
    if (n !== 'RootsOfUnity' || i) expect(solved(n, { ...start, ...sol, tasks: [i + 1] }), 'not solved by the answer').toBe(true); // finding all roots needs dragging: scripts/verify/sims.py
  }));
});
