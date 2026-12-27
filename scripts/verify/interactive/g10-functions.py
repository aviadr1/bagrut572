"""Independent check of the numbers in src/data/interactive/g10-functions/**. Recomputes from the givens of each step."""
import numpy as np
import sympy as sp

x = sp.symbols('x', real=True)
R = sp.Rational
def roots(e): return sorted(sp.solveset(e, x, sp.S.Reals))
def at(e, v): return sp.sympify(e).subs(x, v)
def line(pts):
    X, Y = zip(*pts); return lambda t: float(np.interp(t, X, Y))
def wave(pts):
    def f(t):
        for i in range(1, len(pts)):
            (a, b), (u, v) = pts[i - 1], pts[i]
            if a <= t <= u:
                s, d = (t - a) / (u - a), v - b
                return v - d * (1 - s) ** 2 if i == 1 else b + d * s * s if i == len(pts) - 1 else b + d * (3 * s * s - 2 * s ** 3)
    return f
def z(v): return abs(v) < 1e-9

# ===== 01-read-a-graph
# --- 01-what-is-a-function
f = line([(0, 2), (3, 8), (5, 8), (9, 0)])
assert f(1) == 4 == f(7) and f(4) == 8 and f(8) == 2 and f(0) == 2 and f(9) == 0 and sum(z(f(t / 2) - 4) for t in range(19)) == 2
g = x**2 - 3*x
assert at(g, 4) == 4 and roots(g - 10) == [-2, 5] and at(g, 2) == -2 and at(g, -5) == 40 and roots(g - 4) == [-1, 4] and 16 + 12 == 28
assert sp.expand((x - 5) * (x + 5)) == x**2 - 25
# --- 02-zeros-and-sign
f = wave([(-6, 2.5), (-3, -2), (1, 2), (4, -2.5)])
assert all(z(f(t)) for t in (-5, -1, 3)) and f(-5.5) > 0 > f(-4) and f(-2) < 0 < f(0) and f(3.5) < 0
g = x**2 - 2*x - 3
assert roots(g) == [-1, 3] and [at(g, v) for v in (0, 1, 4, -2, -3)] == [-3, -4, 5, 5, 12] and 16 + 8 - 3 == 21 and 16 - 3 == 13 and at(6 - 2*x, 4) == -2
# --- 03-up-and-down
f = wave([(-5, -1), (-3, 2), (1, -2), (5, 4)])
assert f(-4.75) < 0 and [f(-3), f(1), f(5)] == [2, -2, 4] and max(f(-5 + i / 100) for i in range(1001)) == 4
assert all(v - 6 < 0 for v in range(0, 6))
# --- 04-draw-from-facts
assert [e.subs(x, 1) for e in (x + 1, 2*x, 5*x - 3)] == [2, 2, 2]
f = wave([(-3, -2), (-1, 2), (3, -2), (5, 2)])
assert z(f(1)) and f(2) < 0 and f(-1) == 2 and f(3) == -2
assert z(line([(-3, -3), (5, 1)])(3))

# ===== end
print('g10-functions guided: ok')
