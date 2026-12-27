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

# ===== 02-linear-and-quadratic
def V(e): h = -sp.Poly(e, x).coeff_monomial(x) / (2 * sp.Poly(e, x).coeff_monomial(x**2)); return h, at(e, h)
# --- 01-linear
assert roots(3*x - 15) == [5] and 3*(-5) - 15 == -30 and at(-2*x + 6, 1) == 4 and at(-2*x + 6, 3) == 0 and at(-2*x + 6, 4) == -2
assert R(4 - 1, 4 + 2) == R(1, 2) and at(5*x - 10, -10) == -60 and roots(5*x - 10) == [2] and at(5*x - 10, 3) == 5 and roots(x - 4) == [4] == roots(4 - x)
# --- 02-vertex
f = x**2/2 - 3*x + R(5, 2)
assert at(f, -1) == 6 == at(f, 7) and V(f) == (3, -2) and at(f, 8) > 6 and R(-2 + 10, 2) == 4
g = x**2 - 10*x + 21
assert V(g) == (5, -4) and roots(g) == [3, 7] and 25 + 50 + 21 == 96
h = -x**2 - 6*x + 1
assert V(h)[0] == -3 and at(h, -2) == 9 == at(h, -4) and V(2*x**2 + 4*x - 1) == (-1, -3)
# --- 03-investigate-parabola
f = x**2 + 2*x - 15
assert roots(f) == [-5, 3] and V(f) == (-1, -16) and at(-2 * (x + 3) * (x - 1), 0) == 6 and at(2 * (x + 3) * (x - 1), 0) == -6
assert roots(-(x - 2)**2 - 3) == [] and at((x - 4)**2, 0) == 16 and roots(-x**2 + 6*x) == [0, 6] and V(-x**2 + 6*x) == (3, 9)
# --- 04-two-graphs
assert roots(50 + 5*x - 20 - 8*x) == [10]
f, g = x**2 - 2*x - 3, 2*x + 2
assert sp.expand(f - g) == x**2 - 4*x - 5 and roots(f - g) == [-1, 5] and at(g, 5) == 12 and at(g, -1) == 0 and roots(g - f - 8) == [1, 3] and V(sp.expand(g - f)) == (2, 9)
assert (at(f, 6), at(g, 6), at(f, 0), at(g, 0), at(g, 1), at(f, 1), at(g, 3), at(f, 3)) == (21, 14, -3, 2, 4, -4, 8, 0) and (-10) * (-4) == 40
assert 9 - (3 - 7) == 13 and roots(x**2 - x - 6) == [-2, 3]
# --- 05-combined
f, g = x**2 - 6*x + 5, 5 - x
assert roots(f) == [1, 5] and V(f) == (3, -4) and roots(f - g) == [0, 5] and V(sp.expand(g - f)) == (R(5, 2), R(25, 4)) and at(g - f, 3) == 6 and at(f, 4) == -3 and 4 * 4 / 2 == 8

# ===== 03-powers-and-parity
def even(e): return sp.expand(at(e, -x) - e) == 0
def odd(e): return sp.expand(at(e, -x) + e) == 0
# --- 01-even-powers
q = R(1, 5)
assert q**2 == R('0.04') and q**6 == R('0.000064') and q**2 / q**6 == 625 and roots(x**6 - x**2) == [-1, 0, 1] and roots(x**4 - 625) == [-5, 5] and 2**6 == 64 and 81 > 9
# --- 02-odd-powers
assert R(-3, 2)**3 == R('-3.375') and roots(x**3 - 4*x) == [-2, 0, 2] and roots((x + 2)**3 + 1) == [-3]
assert [len(roots(e)) for e in (x**5 + 40, x**4 + 40, x**4 - 40, x**5 - 40)] == [1, 0, 2, 1]
v = [R(-2)**3, R(-1, 2)**3, R(-1, 2)**5, R(-1, 2)**4]; assert v == sorted(v) and v[2] == R('-0.03125') and v[3] == R('0.0625')
# --- 03-parity
f = x**3 - x; assert at(f, 4) == 60 and at(f, -4) == -60 and even(x**4 + 5*x**2) and odd(2*x**5 + x) and not even(x**5 + x**2) and not odd(x**5 + x**2) and odd(x**3 - 6*x)
h = x**3 - 6*x + 2; assert at(h, 1) == -3 and at(h, -1) == 7 and at(x**2 - 3*x, 1) == -2 and at(x**2 - 3*x, -1) == 4 and odd(x**3 - 2*x) and even(x**2 - 2)
for a in range(-3, 4): assert at(x**3 + a*x**2 - 2*x, 1) == a - 1 and at(x**3 + a*x**2 - 2*x, -1) == a + 1
# --- 04-use-symmetry
f = wave([(-5, 3), (-3, -1), (0, 3), (3, -1), (5, 3)]); g = [f(i / 100) for i in range(-500, 501)]
assert all(z(f(t) - f(-t)) for t in np.arange(0, 5, .1)) and sum(a * b < 0 for a, b in zip(g, g[1:])) + sum(z(a) for a in g) == 4
g = 5*x**3 - 3*x; assert at(g, 1) == 2 and at(g, -1) == -2

# ===== 04-transformations
def many(e): return len(set(sp.Poly(sp.expand(e), x).real_roots()))
# --- 01-vertical-shift
f = x**2 - 2*x - 2; w = (x**3 - 12*x) / 8
assert V(f) == (1, -3) and at(f, 3) == 1 and at(f, 3) - 2 == -1 and V(f - 2) == (1, -5) and at(f - 2, 0) == -4
assert roots(sp.diff(w, x)) == [-2, 2] and at(w, -2) == 2 and at(w, 2) == -2 and [many(w + R(k, 2)) == 2 for k in range(-6, 7)] == [abs(k) == 4 for k in range(-6, 7)]
assert V(x**2 + 6*x + 4) == (-3, -5) and sp.expand(x**2 + 6*x + 9 - (x + 3)**2) == 0
# --- 02-horizontal-shift
assert roots(x - 6) == [6] and roots(x + 1) == [-1] and V(sp.expand((x + 4)**2 - 3)) == (-4, -3) and [t for t in range(-20, 20) if 2 < t - 3 < 7] == [t for t in range(-20, 20) if 5 < t < 10]
assert sp.expand(((x + 3) - 3)**2 - 2) == x**2 - 2 and 0 - 2 == -2
# --- 03-reflections
P = [(-3, 1), (-1, -1), (2, 3), (4, 2)]; f = line(P)
assert max(P, key=lambda q: q[1]) == (2, 3) and f(-(-2)) == 3 and f(-1) < f(0) < f(2) and f(-(-2)) > f(-(0)) > f(-(1)) and V(sp.expand((-x)**2 - 8*(-x) + 3))[0] == -4
# --- 04-stretch
f = (x**3 - 12*x) / 16
assert at(f, -2) == 1 and at(f, 2) == -1 and roots(sp.diff(f, x)) == [-2, 2] and -3 * at(f, -2) == -3 and R(4, -10) == R(-2, 5) and V(sp.expand(-2*x*(x - 6))) == (3, 18)
# --- 05-combined
assert 3*2 - 4 == 2 and 3*(2 - 4) == -6 and -2*3 + 5 == -1
P = [(-3, -1), (-1, 1), (1, -1), (3, 1)]; g = [(u + 2, 3*v + 1) for u, v in P]; assert g[1:3] == [(1, 4), (3, -2)]
sol = [(a / 2, k / 2) for a in range(-6, 7) for k in range(-8, 9) if a / 2 + k / 2 == -4 and -a / 2 + k / 2 == 0]; assert sol == [(-2, -2)]
f = line(P); v = [4 * f(t / 1000 - 5) + 3 - 5 for t in range(2001, 8000, 2)]; assert sum(a * b < 0 for a, b in zip(v, v[1:])) == 3 and (4 - 1, -3*1 + 2) == (3, -1)

# ===== 05-absolute-value
def nabs(e, k): return 0 if k < 0 else len({t for u in (k, -k) for t in sp.Poly(sp.expand(e - u), x).real_roots()})
# --- 01-absolute-x
assert [p for p in range(-6, 7) if abs(-5 - p) == 2 == abs(-1 - p)] == [-3] and [[t for t in range(-9, 10) if abs(t - p) == d] for p, d in ((4, 1), (-4, 1), (4, 0), (4, -1))] == [[3, 5], [-5, -3], [4], []]
assert [t for t in range(-30, 30) if abs(t - 10) < 4] == list(range(7, 14)) and [abs(t - 4) for t in (-2, 10)] == [6, 6]
# --- 02-absolute-of-function
f = (x**2 - 4*x - 5) / 3
assert roots(f) == [-1, 5] and V(sp.expand(f)) == (2, -3) and at(f, 8) == 9 and abs(-3 - 3) == 6
assert min(R(k, 2) for k in range(0, 11) if at(f, 2) + R(k, 2) >= 0) == 3
# --- 03-count-solutions
f = (x**2 - 2*x - 8) / 3; u = x**2 - 10*x + 16
assert roots(f) == [-2, 4] and V(sp.expand(f)) == (1, -3) and [R(k, 2) for k in range(-2, 13) if nabs(f, R(k, 2)) == 3] == [3] and [nabs(f, k) for k in (-1, 0, 1, 5)] == [0, 2, 4, 2]
assert V(u) == (5, -9) and nabs(u, 9) == 3 and nabs(u, 16) == 2 and roots(u - 16) == [0, 10] and all(nabs(x**2 + 3, k) != 3 for k in range(-4, 12))
# --- 04-combined
f = x**2 - 3
assert (abs(-6) - 1, abs(-6 - 1)) == (5, 7) and [abs(-3) - 2, abs(-3 - 2), abs(-3 + 2)] == [1, 5, 1] and [k / 2 for k in range(-6, 7) if abs(-3 + k / 2) == 5] == [-2] and nabs(f, 3) == 3 and roots(f - 3) == [-sp.sqrt(6), sp.sqrt(6)]

# ===== end
print('g10-functions guided: ok')
