"""Recomputes every answer of the topic g10-functions from the givens, and the numbers of its texts.
Run: uv run --with sympy --with numpy python scripts/verify/g10-functions.py"""
import numpy as np
import sympy as sp
from _exercises import Checker

c = Checker("g10-functions")
x = sp.symbols("x", real=True)
R = sp.Rational


# ---------- tools ----------
def broken(pts):
    def f(t):
        for (a, b), (u, v) in zip(pts, pts[1:]):
            if a <= t <= u:
                return b + (v - b) * (t - a) / (u - a)
        return float("nan")
    return f


def wave(pts):
    """Same rule as graphs.ts: parabolas at both ends, 3t^2-2t^3 between extrema."""
    def f(t):
        for i in range(1, len(pts)):
            (a, b), (u, v) = pts[i - 1], pts[i]
            if a <= t <= u:
                s, d = (t - a) / (u - a), v - b
                return v - d * (1 - s) ** 2 if i == 1 else b + d * s * s if i == len(pts) - 1 else b + d * (3 * s * s - 2 * s ** 3)
        return float("nan")
    return f


def grid(lo, hi, k=20):
    """Many points, with the whole and half numbers among them, without rounding noise."""
    return [i / k for i in range(int(round(lo * k)), int(round(hi * k)) + 1)]


def same(true, options, lo, hi, skip=()):
    """For options that are ranges of x: which of them equals the true set on [lo, hi]."""
    pts = [t for t in grid(lo, hi) if t not in skip]
    return [all(bool(o(t)) == bool(true(t)) for t in pts) for o in options]


def pos(f): return lambda t: f(t) > 1e-9
def neg(f): return lambda t: f(t) < -1e-9
def up(f): return lambda t: f(t + 1e-4) > f(t - 1e-4) + 1e-6
def down(f): return lambda t: f(t + 1e-4) < f(t - 1e-4) - 1e-6
def roots(e): return sorted(sp.solveset(e, x, sp.S.Reals))


def crossings(f, k, lo, hi, n=20000):
    """Number of solutions of f = k that are crossings, plus grid points that touch."""
    v = [f(lo + (hi - lo) * i / n) - k for i in range(n + 1)]
    out, last = 0, None
    for w in v:
        if abs(w) < 1e-12:
            if last != 0: out += 1
            last = 0
        else:
            s = 1 if w > 0 else -1
            if last not in (None, 0, s): out += 1
            last = s
    return out


# ---------- lesson 1 ----------
G2 = wave([(-5, 2.5), (-2, -2), (2, 2), (5, -2.5)]); G3 = wave([(-4, -4.5), (-1, 0), (2, -3), (6, 7 / 3)]); G4 = wave([(-3, -1), (0, 3), (3, 1), (6, 5)])
FLAT = broken([(-4, 1), (-1, 4), (2, 4), (5, -2)]); DRONE = broken([(0, 0), (5, 50), (15, 50), (25, 0)])
c.num(101, G2(2))
table = {0: 1, 1: 3, 2: 2, 3: 2}
c.choice(102, 0, [all(g[t] == v for t, v in table.items()) for g in ({0: 1, 1: 0, 2: 2, 3: 1}, {0: 1, 1: 3, 2: 2, 3: 1}, {0: 1, 1: 3, 2: 2, 3: 2}, {0: 2, 1: 3, 2: 2, 3: 2})])
c.choice(103, 0, [False, len({t for t in (-1, 1) if t * t == 1}) > 1, False, False])
c.num(104, max(roots(x**2 - 6 * x + 7 - 2)))
c.num(105, (15 + 30 / 5) - 20 / 10); c.close("drone", DRONE(21), 20); c.close("drone", DRONE(2), 20)
c.num("q101", G4(3)); c.choice("q102", 0, [False, False, False, True]); c.choice("q103", 0, [True, False, False, False]); c.num("q104", roots(2 * x - 3 - 7)[0])
c.num(111, roots(2 * x - 6)[0], -6)
c.choice(112, 0, same(pos(G2), [lambda t: 0 < t <= 2, lambda t: -5 <= t < -4 or 0 < t < 4, lambda t: t > 0, lambda t: -2 < t < 2], -5, 5))
c.choice(113, 0, same(neg(G3), [lambda t: -4 <= t < 5, lambda t: -1 < t < 5, lambda t: -4 <= t < -1 or -1 < t < 5, lambda t: -4 <= t < -1 or 5 < t <= 6], -4, 6))
P = lambda t: t * t + t - 6
c.num(114, max(roots(x**2 + x - 6)), None, sum(P(t) < 0 for t in range(-20, 20)))
c.choice(114, 1, same(neg(P), [lambda t: -3 < t < 2, lambda t: t < -3 or t > 2, lambda t: t < 2, lambda t: -6 < t < 0], -8, 8))
F = broken([(-4, 3), (-2, 0), (0, -2), (1, 0), (3, -1), (5, 0), (7, 4)])
c.choice(115, 0, same(pos(F), [lambda t: t < -2 or 1 < t < 5, lambda t: -2 < t < 1 or t > 5, lambda t: t > 5, lambda t: t < -2 or t > 5], -4, 7))
c.num("q111", 4); c.choice("q112", 0, [False, False, True, False])
Q = lambda t: -t * t + 2 * t + 3
c.choice("q113", 0, same(neg(Q), [lambda t: t < -1 or t > 3, lambda t: -1 < t < 3, lambda t: t < 0, lambda t: t > 1], -4, 6))
c.choice("q114", 0, same(pos(lambda t: 12 - 4 * t), [lambda t: t > 3, lambda t: t < 3, lambda t: t < 12, lambda t: t > -3], -15, 15))
V = lambda t: (t - 2) ** 2 - 3
c.num(121, 2); c.ok("121", min(grid(-2, 6), key=V) == 2)
c.choice(121, 1, same(up(V), [lambda t: t > -3, lambda t: t < 2, lambda t: t > 2, lambda t: True], -5, 6))
c.choice(122, 0, same(down(G2), [lambda t: -2 < t < 2, lambda t: -4 < t < 0 or 4 < t < 5, lambda t: -2 < t < 0, lambda t: -5 < t < -2 or 2 < t < 5], -4.95, 4.95))
s = grid(-3.95, 4.95)
c.choice(123, 0, [all(up(FLAT)(t) for t in s if -4 < t < 2), all(down(FLAT)(t) == (2 < t < 5) for t in s if t not in (-1, 2)), all(down(FLAT)(t) == (4 < t < 5) for t in s if t not in (-1, 2)), all(not up(FLAT)(t) and not down(FLAT)(t) for t in s if 1 < t < 4)])
v = [G4(t) for t in grid(-3, 6)]
c.num(124, G4(0), max(v), min(v)); c.ok("124 local", up(G4)(-0.1) and down(G4)(0.1))
g = lambda t: t - 3 if t < 3 else 2 * (t - 3)
h = lambda t: 4 * (t - 3)
c.choice(125, 0, [all(f(t) > 0 for f in (g, h) for t in grid(3.05, 9)), h(1) > 0, h(0) == -3, False])
c.open(126, 0, all(t - 6 < 0 for t in grid(0, 5)))
c.choice("q121", 0, same(up(Q), [lambda t: t < 3, lambda t: t < 1, lambda t: t < 4, lambda t: -1 < t < 3], -4, 6))
c.choice("q122", 0, [9 < 7, 7 < 7, 4 < 7, False]); c.choice("q123", 0, [False, False, False, True])
turns = [t for t in grid(-3.9, 5.9) if (up(G3)(t - .02) and down(G3)(t + .02)) or (down(G3)(t - .02) and up(G3)(t + .02))]
c.num("q124", len(turns)); c.ok("q124", turns == [-1, 2])
opts = [lambda t: .5 * (t - 2) ** 2, lambda t: 2 - .5 * (t - 4) ** 2, lambda t: 1 + .5 * (t - 4) ** 2, lambda t: .5 * (t - 4) ** 2 - 2]
c.choice(131, 0, [all((f(t) > 0) == (t < 2 or t > 6) for t in grid(-1, 7.95) if min(abs(t - 2), abs(t - 6)) > 1e-6) and abs(f(2)) < 1e-9 and all(down(f)(t) for t in grid(-1, 3.95)) and all(up(f)(t) for t in grid(4.05, 8)) for f in opts])
A = wave([(-3, -64 / 9), (2, 4), (6, -28 / 9)])
c.open(132, 0, abs(A(-1)) < 1e-9, abs(A(5)) < 1e-9, A(2) == 4, A(-3) < 0, A(6) < 0)
def flips(v): return sum(a * b < 0 for a, b in zip(v, v[1:]))
c.num(133, flips([2, -1, 3, 5]))
c.open(134, 0, crossings(wave([(0, 2), (3, -1), (6, 2)]), 0, 0, 6) == 2, crossings(wave([(0, 2), (3, 1), (6, 2)]), 0, 0, 6) == 0)
c.num(135, 0, None, None, 2)
c.choice(135, 1, [not (-1 < 2 < 5), False, not (-1 < 7 < 5)]); c.choice(135, 2, [k < 0 for k in (0, -3, 6, .5)])
c.choice(136, 0, same(lambda t: G2(t) > 1e-9 and up(G2)(t), [lambda t: 0 < t < 2, lambda t: -2 < t < 2, lambda t: 0 < t < 4, lambda t: -5 < t < -4], -4.95, 4.95))
c.num(136, None, crossings(G2, 2, -5, 5), min(G2(t) for t in grid(-5, 5))); c.open(136, 3, -G2(-2) == 2, -G2(2) == -2)
c.choice("q131", 0, [False, not 6 > 6, False, False]); c.choice("q132", 0, [True, False, False, False]); c.choice("q133", 0, [False, False, False, True]); c.num("q134", flips([-2, 4, -1, -5]))
# numbers of the texts
RIDE = broken([(0, 0), (20, 4), (30, 4), (50, 0)])
c.ok("ride", [RIDE(10), RIDE(40), RIDE(25)] == [2, 2, 4] and abs(RIDE(2) - .4) < 1e-9)
c.ok("reading", (x**2 - 4 * x + 3).subs(x, 5) == 8 and roots(x**2 - 4 * x) == [0, 4])
H = wave([(-4, -3.75), (-1, 3), (3, -3), (6, 3.75)]); c.ok("hills", all(abs(H(t)) < 1e-9 for t in (-3, 1, 5)) and H(-1) == 3 and H(3) == -3)
c.ok("sign table", [(x**2 - 2 * x - 8).subs(x, t) for t in (-3, 0, 5)] == [7, -8, 7] and roots(x**2 - 2 * x - 8) == [-2, 4])
E = wave([(-4, -1), (-2, -3), (2, 3), (5, -3.75)]); c.ok("full list", abs(E(0)) < 1e-9 and abs(E(4)) < 1e-9 and all(E(t) < 0 for t in grid(-4, -.05)) and E(5) < 0)
D = wave([(2, -4.5), (4, 1.5), (5.2, -3.54)]); c.ok("dashed", abs(D(3)) < 1e-9 and abs(D(5) + 2) < .01)
D = wave([(-4.2426, 4), (0, -4), (3, 0), (5, -2)]); c.ok("solid", D(5) == -2 and D(0) == -4 and D(3) == 0 and abs(D(-3)) < 1e-3)

# ---------- lesson 2 ----------
def L(e): return sp.lambdify(x, e)
def vert(e): h = -sp.Poly(e, x).coeff_monomial(x) / (2 * sp.Poly(e, x).coeff_monomial(x**2)); return h, sp.expand(e).subs(x, h)
def sign(e, options, lo=-15, hi=15, rel=1): f = L(sp.sympify(e)); return same(lambda t: rel * f(t) > 1e-9, options, lo, hi)
def between(a, b): return lambda t: a < t < b
def outside(a, b): return lambda t: t < a or t > b
def lt(a): return lambda t: t < a
def gt(a): return lambda t: t > a
def line2(p, q): m = R(q[1] - p[1], q[0] - p[0]); return m, p[1] - m * p[0]


c.choice(201, 0, [sp.expand(e - (2*x - 1)) == 0 for e in (2*x + 1, -2*x - 1, x - 2, 2*x - 1)])
c.num(202, roots(9 - 3*x)[0]); c.choice(202, 1, sign(9 - 3*x, [lt(3), gt(3), lt(9), gt(-3)]))
c.num(203, *line2((-2, 5), (2, -1)))
A, B = 40 + 25*x, 10 + 35*x
c.num(204, roots(A - B)[0], max(roots(A - 190)[0], roots(B - 190)[0])); c.ok("204", roots(B - 190) == [R(36, 7)] and A.subs(x, 3) == 115)
c.choice(205, 0, same(lambda k: k - 4 > 0, [gt(0), gt(4), lt(4), gt(-4)], -10, 10))
c.choice("q201", 0, [False, False, (3*x - 6).subs(x, 0) == -6, False]); c.num("q202", line2((1, 2), (4, 14))[0])
c.choice("q203", 0, sign(2*x + 8, [lt(-4), gt(-4), lt(0), lt(4)], rel=-1)); c.num("q204", roots(90 - 6*x - 30)[0])
c.num(211, R(-3 + 5, 2)); c.num(212, *vert(x**2 + 6*x + 2)); c.num(213, 2 * 2 - (-3))
b = sp.symbols("b"); bb = sp.solve(-b / 2 - 4, b)[0]; e = x**2 + bb*x + 7; c.num(214, bb, vert(e)[1], e.subs(x, 8))
c.num(215, vert(-5*x**2 + 20*x + 1)[1]); c.num("q211", R(-2 + 8, 2)); c.choice("q212", 0, [v == vert(x**2 - 4*x + 9) for v in ((4, 9), (2, 5), (-2, 21), (2, 9))])
c.choice("q213", 0, [sp.Poly(sp.expand(5 - (x - 1)**2), x).LC() < 0, False, False, False]); c.num("q214", -6); c.ok("q214", 3 - 1 == 5 - 3)
c.num(221, vert(sp.expand((x - 1) * (x + 5)))[1])
e = -x**2 + 2*x + 8; c.num(222, max(roots(e)), vert(e)[1]); c.choice(222, 2, same(up(L(e)), [between(-2, 4), gt(1), lt(1), lt(9)], -10, 10, (1,))); c.choice(222, 3, sign(e, [between(-2, 4), gt(1), lt(0), outside(-2, 4)], rel=-1))
e = x**2 - 6*x + 10; c.choice(223, 0, sign(e, [lambda t: True, gt(3), lambda t: False, lambda t: t != 3])); c.ok("223", vert(e) == (3, 1))
a = sp.symbols("a"); aa = sp.solve(a * (-1 + 3) * (-1 - 1) - 8, a)[0]; c.num(224, R(-3 + 1, 2), aa, sp.expand(aa * (x + 3) * (x - 1)).subs(x, 0))
c.choice(225, 0, [sp.expand(e - (-x**2 + 2*x - 3)) == 0 for e in (x**2 + 2*x - 3, -x**2 + 2*x - 3, -x**2 + 2*x + 3, -x**2 - 2*x - 3)])
c.choice("q221", 0, [sp.Poly(e, x).LC() < 0 for e in (x**2 - 7, x**2 - 5*x - 1, -4 + x**2, 4 - x**2)]); c.choice("q222", 0, sign((x - 2) * (x - 6), [lt(4), between(2, 6), outside(2, 6), lt(0)], rel=-1))
c.num("q223", len(roots(-(x - 5)**2 - 2))); c.choice("q224", 0, same(down(L(x**2 + 8*x)), [between(-8, 0), gt(-4), lt(-4), lt(-16)], -20, 10, (-4,)))
f, g = x**2 - 2*x, 2 - x; c.num(231, len(roots(f - g))); c.ok("231", roots(f - g) == [-1, 2] and g.subs(x, -1) == 3); c.choice(231, 1, sign(g - f, [between(-1, 2), outside(-1, 2), lt(2), between(0, 2)]))
f, g = x**2 - 3*x, 2*x - 4; r = max(roots(f - g)); c.num(232, r, g.subs(x, r)); c.choice(232, 2, sign(g - f, [gt(4), between(1, 4), outside(1, 4), gt(2)]))
c.num(233, abs((x**2 + 1 - (x - 3)).subs(x, -2)))
f, g = x**2 - 2*x, 2*x + 5; r = roots(f - g); c.num(234, r[1] - r[0], max(t for t in roots(g - f - 8) if r[0] < t < r[1]), vert(g - f)[1])
c.choice(235, 0, [False, False, not roots(x**2 + 4 - (2*x + 1)), False])
c.num("q231", roots(3*x + 2 - x - 10)[0]); c.choice("q232", 0, [False, False, False, 3 > -1]); c.num("q233", 3 - 1); c.num("q234", len(roots(x**2 - 4*x + 4)))
r = roots(x**2 - 4 - (x + 2)); c.num(241, r[1] - r[0])
f = x**2 - 2*x - 3; r = roots(f); c.num(242, (r[1] - r[0]) * abs(f.subs(x, 0)) / 2, (r[1] - r[0]) * abs(vert(f)[1]) / 2)
f = -x**2 + 6*x - 4; c.num(243, vert(f)[1]); c.choice(243, 1, same(lambda k: 36 + 4 * (-4 - k) > 1e-9, [lt(5), gt(5), lt(3), between(0, 5)], -10, 10))
f, g = -x**2 + 4*x + 5, x + 1; c.num(244, max(roots(f - g)), None, vert(f - g)[0], vert(f - g)[1]); c.choice(244, 1, sign(f - g, [gt(4), between(-1, 5), between(-1, 4), outside(-1, 4)]))
c.choice(244, 4, sign(sp.expand(f * g), [between(-1, 5), gt(5), lt(-1), outside(-1, 5)], rel=-1))
S = x * (24 - 2*x); c.choice(245, 0, [sp.expand(S - e) == 0 for e in (x*(24 - x), x*(12 - x), 2*x*(24 - x), x*(24 - 2*x))]); c.num(245, None, vert(sp.expand(S))[1])
c.choice(245, 2, sign(S - 64, [gt(4), between(4, 8), outside(4, 8), between(0, 12)])); c.open(245, 3, vert(sp.expand(S))[0] == 6, 24 - 12 == 12)
c.num("q241", vert(-x**2 + 10*x)[1]); c.num("q242", len(roots((x - 1)**2 - 3 + 5))); c.choice("q243", 0, same(lambda t: 1 < t < 6 and t > 4, [gt(1), gt(4), between(4, 6), between(1, 4)], -10, 15)); c.num("q244", (4 + 2) * R(8) / 2)
# texts of lesson 2
c.ok("candle", [12 - 2*t for t in (1, 3, 6)] == [10, 6, 0]); c.ok("half", roots(x/2 - 2) == [4]); c.ok("two points", line2((-1, 7), (3, -1)) == (-2, 5) and (2*x - 6).subs(x, -6) == -18)
c.ok("pair", roots(x**2 - 6*x) == [0, 6] and vert(-2*x**2 + 8*x - 3) == (2, 5) and (-2*x**2 + 8*x - 3).subs(x, 1) == 3 == (-2*x**2 + 8*x - 3).subs(x, 3))
c.ok("investigate", roots(x**2 - 2*x - 8) == [-2, 4] and vert(x**2 - 2*x - 8) == (1, -9) and vert(-x**2 + 4*x - 7) == (2, -3) and 16 - 28 == -12)
c.ok("rule", sp.expand(-2 * (x + 1) * (x - 3)) == -2*x**2 + 4*x + 6)
c.ok("scooter", 6 + x/2 != 0 and roots(6 + x/2 - x) == [12] and [6 + 4, 8, 6 + 10, 20] == [10, 8, 16, 20])
f, g = x**2 - 2*x - 1, x + 3; c.ok("gap", roots(f - g) == [-1, 4] and (g - f).subs(x, 2) == 6)
f, g = x**2 - 4*x + 3, x - 1; c.ok("above", roots(f - g) == [1, 4] and f.subs(x, 2) == -1 and max(roots(sp.expand(f - g - 6))) == (5 + sp.sqrt(33)) / 2 and abs(float((5 + sp.sqrt(33)) / 2) - 5.37) < .005)
f, g = x**2 - 4*x - 5, x + 1; c.ok("full", vert(f) == (2, -9) and roots(f) == [-1, 5] and roots(f - g) == [-1, 6] and vert(g - f)[0] == R(5, 2) and roots(f - (2*x - 14)) == [3] and f.subs(x, 3) == -8)

# ---------- lesson 3 ----------
def even(e): return sp.expand(sp.sympify(e).subs(x, -x) - e) == 0
def odd(e): return sp.expand(sp.sympify(e).subs(x, -x) + e) == 0
def kind(e): return [even(e), odd(e), not even(e) and not odd(e)]
def order(*rows): return [all(a < b for a, b in zip(r, r[1:])) for r in rows]


c.choice(301, 0, [R(-1)**6 != 1, False, not 0**6 > 0, False])
a, b_, k_ = R(7, 10)**2, R(7, 10)**4, R(12, 10)**4; c.choice(302, 0, order([a, b_, k_], [b_, a, k_], [k_, b_, a], [b_, k_, a]))
c.num(303, min(roots(x**4 - 16))); c.choice(303, 1, same(lambda k: len(roots(x**4 - R(k).limit_denominator(100))) == 0, [lt(0), lambda k: k <= 0, gt(0), lambda k: False], -2, 2))
c.choice(304, 0, sign(x**6 - x**4, [lt(1), between(0, 1), between(-1, 1), lambda t: -1 < t < 0 or 0 < t < 1], -3, 3, -1))
c.choice(305, 0, [sp.expand(e - (x**4 - 2)) == 0 for e in (-x**4 - 2, x**4 - 2, x**3 - 2, x**4 + 2)])
v = [R(4, 10)**2, R(4, 10)**4, R(4, 10)**6, R(-4, 10)**8]; c.num("q301", (-3)**4); c.choice("q302", 0, [t == max(v) for t in v])
r = [(t, t**2) for t in roots(x**8 - x**2)]; c.choice("q303", 0, [r == o for o in ([(0, 0)], [(0, 0), (1, 1)], [(-1, 1), (0, 0), (1, 1)], [(-1, -1), (0, 0), (1, 1)])]); c.num("q304", min(roots(x**2 - 49)))
f = L(x**5); c.choice(311, 0, [f(-.1) > 0, f(-2) > f(-1), f(-2) == 32, all(up(f)(t) for t in grid(-3, 3) if abs(t) > .5) and f(-.1) < 0 < f(.1)])
c.num(312, roots(x**3 + 8)[0], roots(2*x**3 + 250)[0], roots((x - 1)**5 - 32)[0]); c.choice(313, 0, [True, L(x**3)(-1) > 0, L(x**3)(.5) == .5, False])
f, g = x**3, 9*x; c.num(314, len(roots(f - g)), None, abs((f - g).subs(x, -2))); c.choice(314, 1, sign(f - g, [gt(3), lambda t: t < -3 or 0 < t < 3, lambda t: -3 < t < 0 or t > 3, between(-3, 3)], -6, 6))
h = R(-1, 2); c.choice(315, 0, order([h**3, h**5, h], [h, h**3, h**5], [h**5, h**3, h], [h, h**5, h**3]))
c.choice("q311", 0, [t < 0 for t in ((-2)**6, (-2)**7, (-7)**2, 0)]); c.num("q312", roots(x**3 + 64)[0]); c.choice("q313", 0, [len(roots(e)) == 1 for e in (x**2 - 5, x**4 + 1, x**6 - 1, x**5 + 7)]); c.choice("q314", 0, [L(x**3)(-.1) < 0 < L(x**3)(.1), False, False, False])
c.choice(321, 0, [odd(e) for e in (x**2 - 2, (x - 1)**2 - 2, x**3/2 + 1, x**3 - 3*x)]); c.ok("321", even(x**2 - 2) and (x**3 - 3*x).subs(x, 1) == -2)
for i, e in enumerate((2*x**4 - x**2 + 7, x**5 - 3*x, x**3 - 3*x + 5)): c.choice(322, i, kind(e))
e = x**2 - 2*x; c.choice(323, 0, [False, False, e.subs(x, 1) == -1 and e.subs(x, -1) == 3, False]); k = sp.symbols("k"); c.num(324, sp.solve(sp.Poly(x**3 + (k + 3)*x**2 - 5*x, x).coeff_monomial(x**2), k)[0])
c.choice(325, 0, kind(x**2 * x**3)); c.choice(325, 1, kind(x**2 + x**3)); c.num("q321", -7); c.num("q322", -5); c.choice("q323", 0, [even(e) for e in (x**3 + 1, x**2 + x, x**6 - 4, x**5)])
e = x**3 - 4*x; c.choice("q324", 0, [e.subs(x, 0) == 0, L(e)(-1) < L(e)(0), e.subs(x, 1) == 1, len(roots(e)) == 1])
c.num(331, 4 + 3, -(-1) + 0)
w = 2 + 2 * 2**.5; O = wave([(-w, -3), (-2, 3), (2, -3), (w, 3)]); c.ok("332 odd", all(abs(O(t) + O(-t)) < 1e-9 for t in grid(-4.8, 4.8)) and abs(O(4)) < 1e-9 and abs(O(0)) < 1e-9)
c.choice(332, 0, [False, False, False, O(-2) == 3 and up(O)(-2.1) and down(O)(-1.9)]); c.choice(332, 1, same(pos(O), [between(-4, 0), lt(-4), between(-2, 0), lambda t: False], -4.8, 0))
c.choice(333, 0, [False, 5 % 2 == 1, False, False])
f = x**4 - 8*x**2 + 7; d = roots(sp.diff(f, x)); c.num(334, f.subs(x, 2), len(d), max(roots(f))); c.ok("334", d == [-2, 0, 2])
c.choice(334, 3, [len(roots(f - 7)) != 3, len(roots(f + 10)) == 4, all(len(roots(f - k)) == 4 for k in (-8, 0, 6)) and len(roots(f - 7)) == 3 and len(roots(f + 9)) == 2 and len(roots(f - 8)) == 2, len(roots(f - 7)) == 4])
f = x**3 - 12*x; c.num(335, 1, sp.solve(8*k - 24 + 16, k)[0], f.subs(x, -2), len(roots(f - 20))); c.ok("335", roots(sp.diff(f, x)) == [-2, 2] and f.subs(x, 2) == -16)
c.choice("q331", 0, [False, True, False, False]); c.choice("q332", 0, [False, False, False, True]); c.num("q333", 2 + 2 + 1); T = lambda t: t**3 - 9*t; c.choice("q334", 0, same(pos(T), [lambda t: -3 < t < 0 or t > 3, outside(-3, 3), gt(3), between(-3, 3)], -6, 6))
# texts of lesson 3
c.ok("half", R(1, 2)**2 == R(1, 4) and R(1, 2)**4 == R(1, 16) and R(1, 2)**6 == R(1, 64) and 2**6 == 64); q3, q13 = R(3, 10), R(13, 10); c.ok("sorted", (-q3)**6 < q3**4 < q3**2 < q13**4)
c.ok("counts", roots(x**4 - 81) == [-3, 3] and roots(x**4) == [0] and not roots(x**4 + 16)); c.ok("x4<x2", all((t**4 < t**2) == (-1 < t < 0 or 0 < t < 1) for t in grid(-3, 3)))
c.ok("x3>x", all((t**3 > t + 1e-12) == (-1 < t < 0 or t > 1) for t in grid(-3, 3)) and roots(x**3 + 27) == [-3]); c.ok("kinds", even(x**4 - 3*x**2 + 2) and odd(x**3 - 4*x) and kind(x**3 - 4*x + 1)[2] and (x**2 + x).subs(x, 2) == 6 and (x**2 + x).subs(x, -2) == 2)
c.ok("param", odd(x**3 - 9*x) and roots(x**3 - 9*x) == [-3, 0, 3])

# ---------- lesson 4 ----------
def mv(pts, s=1, p=0, a=1, k=0): return sorted((s * u + p, a * v + k) for u, v in pts)
def cube(e, v): return sp.expand(e).subs(x, v)
def eqs(e, *options): return [sp.expand(e - o) == 0 for o in options]


HUMP = [(-4, -1), (-2, 3), (2, -1), (4, 3)]; Hf = wave(HUMP); STEP = [(-3, -2), (1, 2), (4, -1)]; ZIG = [(-4, -1), (-1, 2), (2, -1), (5, 2)]; Zf = broken(ZIG)
c.choice(401, 0, [o == (-2, 7 - 4) for o in ((-6, 7), (-2, 3), (-2, 11), (2, 3))]); c.choice(402, 0, eqs(x**2 - 3, (x - 3)**2, x**2 + 3, x**2 - 3, (x + 3)**2))
U = (x - 2)**2 - 5; c.choice(403, 0, [o == vert(U + 5) for o in ((2, 0), (7, -5), (2, -10), (7, 0))]); c.choice(403, 1, same(up(L(U + 5)), [gt(7), gt(2), gt(0), lambda t: False], -9, 9, (2,)))
c.num(404, -1 - cube(x**3 - 2*x, 2))
n3 = lambda k: crossings(Hf, -k, -4, 4) == 3
c.num(405, crossings(Hf, 0, -4, 4), -Hf(2)); c.choice(405, 2, same(n3, [lambda k: abs(k) < 1e-9, between(-1, 3), lambda k: -3 <= k <= 1, between(-3, 1)], -4, 4))
c.choice("q401", 0, [True, False, False, False]); c.num("q402", -2 + 9); c.choice("q403", 0, [False, False, False, True]); c.num("q404", 6)
c.choice(411, 0, [(-3) == d for d in (3, None, None, -3)]); c.choice(412, 0, [o == vert((x + 2)**2) for o in ((2, 0), (-2, 0), (0, 2), (0, -2))])
c.choice(413, 0, [cube(e, 2) == 0 and cube(e, 1) == -1 and cube(e, 3) == 1 for e in ((x - 2)**3, (x + 2)**3, x**3 - 2, x**3 - 8)])
W = lambda t, W0=lambda t: 8 * (1 - ((t - 1) / 4)**2): W0(t + 4)
c.choice(414, 0, same(pos(W), [between(1, 9), between(-3, 5), between(-7, 1), between(1, 5)], -15, 15)); c.num(414, None, max(grid(-15, 15), key=W)); c.choice(414, 2, [W(0) > 0, W(0) < 0, W(0) == 0, False])
q_ = sp.symbols("q_"); c.num(415, sp.solve(sp.Poly(sp.expand((x - q_)**2 - 6*(x - q_) + 5), x).coeff_monomial(x), q_)[0]); c.ok("415", sp.expand((x + 3)**2 - 6*(x + 3) + 5) == x**2 - 4)
c.choice("q411", 0, [o == (4 + 3, 1) for o in ((7, 1), (1, 1), (4, -2), (4, 4))]); c.choice("q412", 0, [vert(e) == (-5, 0) for e in (x**2 - 5, (x - 5)**2, (x + 5)**2, x**2 + 5)]); c.num("q413", max(r for r in range(-20, 20) if r - 2 in (-1, 6))); c.choice("q414", 0, [False, True, False, False])
c.choice(421, 0, [o in mv([(-3, 4)], s=-1) for o in ((-3, -4), (3, -4), (4, -3), (3, 4))]); c.choice(422, 0, [mv(STEP, **o) == mv(STEP, s=-1) for o in (dict(a=-1), dict(s=-1), dict(s=-1, a=-1), dict(p=-2))])
U = (x - 5)**2 - 3; c.choice(423, 0, [False, False, vert(-U) == (5, 3), False]); c.choice(423, 1, same(up(L(U.subs(x, -x))), [gt(-5), lt(-5), gt(5), lt(5)], -9, 9, (-5,)))
e = x**3 - 2*x**2 + 7; c.choice(424, 0, eqs(e.subs(x, -x), -x**3 + 2*x**2 - 7, -x**3 - 2*x**2 + 7, x**3 + 2*x**2 + 7, -x**3 + 2*x**2 + 7)); c.choice(424, 1, eqs(-e, -x**3 + 2*x**2 - 7, -x**3 - 2*x**2 + 7, -x**3 + 2*x**2 + 7, -x**3 - 2*x**2 - 7))
e = x**3 - 4*x; c.choice(425, 0, [even(e), not roots(e), cube(e, 1) == cube(e, -1), cube(e, 0) == 0]); c.ok("425", odd(e) and cube(e, 1) == -3)
c.choice("q421", 0, [False, True, False, False]); c.num("q422", 8); c.choice("q423", 0, same(lambda t: -2 <= -t <= 7, [lambda t: -2 <= t <= 7, lambda t: 2 <= t <= 7, lambda t: -7 <= t <= 2, lambda t: -7 <= t <= -2], -9, 9)); c.choice("q424", 0, [True, False, False, False])
c.choice(431, 0, [o == (2, 4 * -3) for o in ((2, -12), (8, -3), (2, 1), (8, -12))]); e = (x**2 - 4) / 2; c.choice(432, 0, [roots(e) == [-1, 1], vert(e) == (0, -8), roots(e) == [-2, 2], vert(e) == (0, -3.5)]); c.num(433, R(-6) / cube(x**2 - 2*x - 1, 3))
U = -R(5, 9) * (x + 4) * (x - 2); c.ok("434", vert(U) == (-1, 5)); c.choice(434, 0, [False, False, False, vert(-2 * U) == (-1, -10)]); c.choice(434, 1, sign(-2 * U, [between(-4, 2), outside(-4, 2), between(-8, 4), between(-2, 4)]))
aa = R(-10, 5 * 1); e = aa * (x + 1) * (x - 3); c.num(435, aa, vert(sp.expand(e))[1], R(2) / vert(sp.expand(e))[1])
c.num("q431", 5); c.num("q432", R(2, 8)); c.choice("q433", 0, [False, True, False, False]); c.choice("q434", 0, [(2 + 4, 0 + 4) == (6, 0), False, (-2, 0) == (6, 0), (3 * 2, 0) == (6, 0)])
t0 = x**3 - x + 1; g = 3 * t0.subs(x, x + 1) - 2; c.choice(441, 0, eqs(g, 3 * t0.subs(x, x + 1) - 2, 3 * t0.subs(x, x - 1) - 2, 3 * (t0.subs(x, x + 1) - 2), 2 * t0.subs(x, x + 3) - 1))
g = broken(mv(ZIG, p=-2, k=-1)); c.choice(442, 0, [o == mv([(-1, 2)], p=-2, k=-1)[0] for o in ((1, 1), (-3, 1), (-3, 3), (1, 3))]); c.choice(442, 1, same(down(g), [between(-1, 2), between(1, 4), between(-3, 0), between(-2, 1)], -5.95, 2.95, (-3, 0))); c.num(442, None, None, Zf(2) - 1); c.close("442", g(0), -2)
c.choice(443, 0, [vert(sp.expand(e)) == (-1, 4) and cube(e, 1) == 0 for e in (-(x - 1)**2 + 4, -(x + 1)**2 - 4, (x + 1)**2 + 4, -(x + 1)**2 + 4)])
A_, K_ = sp.symbols("A_ K_"); s = sp.solve([6*A_ + K_ - 5, -2*A_ + K_ - 1], [A_, K_]); c.num(444, s[K_]); c.ok("444", s[A_] == R(1, 2))
f = x**3 - 3*x; g = sp.expand(-2 * f.subs(x, x - 3) + 1); d = roots(sp.diff(g, x)); c.choice(445, 0, [cube(g, o[0]) == o[1] and o[0] in d and sp.diff(g, x, 2).subs(x, o[0]) < 0 for o in ((2, -3), (4, 5), (4, -3), (-2, 5))])
c.choice(445, 1, same(up(L(g)), [between(2, 4), between(-1, 1), outside(2, 4), between(-4, -2)], -9, 9, (2, 4))); c.num(445, None, None, len(roots(g - 5))); c.ok("445", roots(g - 5) == [1, 4]); c.open(445, 3, *[(len(sp.Poly(g - k, x).real_roots()) == 3 and len(set(sp.Poly(g - k, x).real_roots())) == 3) == (-3 < k < 5) for k in range(-6, 9)])
c.num("q441", 5*3 - 4); c.choice("q442", 0, [o == vert(2*(x - 3)**2 - 7) for o in ((-3, -7), (3, -14), (3, -7), (3, 7))]); e = -((x - 4 - 1)**2 + 2); c.choice("q443", 0, [False, vert(sp.expand(e)) == (5, -2), False, False]); c.num("q444", 4 * (1 + 2))
# texts of lesson 4
T_ = broken([(0, 3), (4, -1), (9, 4)]); c.ok("thermometer", T_(3) == 0 == T_(5) and min(T_(t) + 2 for t in grid(0, 9)) == 1 and T_(0) + 2 == 5 and T_(9) + 2 == 6)
f = x**3 - 3*x; c.ok("cubic", roots(sp.diff(f, x)) == [-1, 1] and cube(f, -1) == 2 and cube(f, 1) == -2 and len(roots(f + 2)) == 2 and len(set(sp.Poly(f + 1, x).real_roots())) == 3 and len(set(sp.Poly(f + 3, x).real_roots())) == 1)
c.ok("no zeros", vert(x**2 - 4*x + 1) == (2, -3)); TR = broken([(0, 0), (2, 100), (3, 100), (5, 300)]); c.ok("train", TR(5 - 2) == 100 and TR(5 - 2) == broken([(2, 0), (4, 100), (5, 100), (7, 300)])(5))
c.ok("shift", vert((x + 4)**2) == (-4, 0) and 4**2 == 16); e = x**2 - 6*x + 5; c.ok("mirrors", vert(e) == (3, -4) and vert(-e) == (3, 4) and sp.expand(e.subs(x, -x)) == x**2 + 6*x + 5 and vert(x**2 + 6*x + 5) == (-3, -4))
c.ok("zigzag flip", mv(ZIG, s=-1) == [(-5, 2), (-2, -1), (1, 2), (4, -1)] and up(Zf)(3)); FA = broken([(0, -2), (2, 0), (5, 3), (7, 1)]); c.ok("stalls", [3 * FA(t) for t in (0, 2, 5, 7)] == [-6, 0, 9, 3])
c.ok("coefficient", R(-6, 4) == R(-3, 2) and vert(sp.expand(2 * (x - 1) * (x - 5))) == (3, -8)); c.ok("order", 5*2 + 1 == 11 and (5 + 1)*2 == 12)
c.ok("goal", mv(ZIG, p=2, a=-1, k=1)[1:3] == [(1, -1), (4, 2)]); g = mv(ZIG, p=1, a=-2, k=3); c.ok("full", g == [(-3, 5), (0, -1), (3, 5), (6, -1)] and crossings(broken(g), 1, -3, 6) == 3 and [broken(g)(t) for t in (-1, 1, 5)] == [1, 1, 1])
e = 2*(x - 2)**2 - 3; c.ok("graph to rule", vert(sp.expand(e)) == (2, -3) and cube(e, 4) == 5 == cube(e, 0))

# ---------- lesson 5 ----------
def fsol(g, k):
    """Number of solutions of |g| = k: the distinct real roots of g = k and of g = -k."""
    return 0 if k < 0 else len({r for t in (k, -k) for r in sp.Poly(sp.expand(g - t), x).real_roots()})
def fold(e): return L(sp.Abs(e))


c.num(501, abs(-7) - abs(3)); c.choice(502, 0, [s == [t for t in range(-9, 10) if abs(t) == 4] for s in ([4], [-4], [-4, 4], [])])
ab = lambda p, k=0: (lambda t: abs(t - p) + k); c.choice(503, 0, [all(ab(2)(t) == o(t) for t in grid(-5, 5)) for o in (ab(2), ab(-2), ab(0, -2), ab(0, 2))])
c.num(504, -3, max(t for t in range(-30, 30) if abs(t + 3) == 8)); c.choice(504, 2, same(lambda t: abs(t + 3) < 8, [lt(5), between(-11, 5), outside(-11, 5), between(-5, 11)], -20, 20))
W5 = lambda t: 488 <= t <= 512; c.choice(505, 0, [all(o(t) == W5(t) for t in range(-600, 700)) for o in (lambda t: abs(t - 12) <= 500, lambda t: abs(t + 500) <= 12, lambda t: abs(t) <= 512, lambda t: abs(t - 500) <= 12)])
c.num("q501", len([t for t in range(-9, 9) if abs(t) == -5])); c.num("q502", abs(2 - 6)); c.choice("q503", 0, [ab(-1, 3)(o[0]) == o[1] == min(ab(-1, 3)(t) for t in grid(-9, 9)) for o in ((1, 3), (-1, 3), (-1, -3), (3, -1))]); c.choice("q504", 0, same(lambda t: abs(t - 1) > 4, [between(-3, 5), gt(5), outside(-3, 5), outside(-4, 4)], -10, 10))
c.choice(511, 0, [o == [(3, 2), (5, 4)] for o in ([(3, 2), (5, -4)], [(3, 2), (5, 4)], [(-3, 2), (-5, 4)], [(3, -2), (5, 4)])]); c.choice(512, 0, [all(abs(t + 1) == o(t) for t in grid(-5, 5)) for o in (lambda t: -t - 1, lambda t: -t + 1, ab(1), ab(-1))])
e = x**2 - 8*x + 12; h, v = vert(e); c.choice(513, 0, [o == (h, abs(v)) and v < 0 for o in ((4, 4), (4, -4), (-4, 4), (6, 0))]); c.num(513, None, len(roots(e))); c.choice(513, 2, same(down(fold(e)), [lt(4), between(2, 6), lambda t: t < 2 or 4 < t < 6, lambda t: 2 < t < 4 or t > 6], -6, 14, (2, 4, 6)))
c.choice(514, 0, [False, abs(1 - 1) != abs(-1 - 1)]); c.choice(514, 1, [True, False]); c.choice(514, 2, [all(abs(g(t)) == abs(g(-t)) for g in (L(x**2 - 3), L(x**3 - x)) for t in grid(-3, 3)), False])
c.choice(515, 0, [sp.Poly(sp.expand(e), x).LC() > 0 and roots(e) == [-1, 5] and vert(e) == (2, -18) for e in ((x + 1)*(x - 5), 2*(x + 1)*(x - 5), -2*(x + 1)*(x - 5), 2*(x - 1)*(x + 5))])
c.choice("q511", 0, [True, False, False, False]); c.num("q512", abs(1 - 10)); c.choice("q513", 0, [False, False, False, True]); c.choice("q514", 0, [all(L(e)(t) >= 0 for t in grid(-9, 9)) for e in (x**3, x - 5, x**2 + 2, x**2 - 2)])
c.num(521, fsol(x**2 - 4*x, 2)); c.num(522, max(t for t in range(-20, 20) if abs(2*t - 4) == 6), 0)
e = x**2 - 2*x - 8; c.choice(523, 0, [all((fsol(e, k) == 2) == o(k) for k in [R(i, 2) for i in range(-4, 26)]) for o in (gt(9), between(0, 9), lambda k: k == 0 or k > 9, lambda k: k in (0, 9))])
c_ = sp.symbols("c_"); cc = sp.solve(9 - 18 + c_ + 7, c_)[0]; e = x**2 - 6*x + cc; c.num(524, vert(e)[1], cc, round(float(max(sp.solve(e - 7, x))), 2)); c.ok("524", fsol(e, 7) == 3)
c.num(525, fsol(x**3 - 3*x, 1)); c.num("q521", 5); c.ok("q521", fsol(x**2 - 5, 5) == 3); c.num("q522", fsol(x**2 - 9, -2)); c.choice("q523", 0, [False, True, False, False]); c.num("q524", fsol(x**2 - 1, 1))
c.choice(531, 0, [True, False, False, False]); f = L(x**2 - 4); t7 = 7**.5; c.num(532, min(abs(f(t)) - 3 for t in grid(-9, 9)), round(min(abs(f(t) - 3) for t in (t7, -t7)), 9), abs(f(0) - 3) - (abs(f(0)) - 3))
f = L(x**2 - 4*x); c.choice(533, 0, same(lambda t: f(t) < -1e-9 and up(lambda u: abs(f(u)))(t), [between(2, 4), between(0, 2), between(0, 4), gt(4)], -5, 9, (0, 2, 4)))
e = -x**2 + 4*x + 5; c.choice(534, 0, [o == vert(e) for o in ((2, -9), (-2, 9), (5, 0), (2, 9))]); c.num(534, None, abs(e.subs(x, 6))); c.choice(534, 2, same(up(fold(e)), [lt(2), between(-1, 5), lambda t: -1 < t < 2 or t > 5, lambda t: t < -1 or 2 < t < 5], -8, 12, (-1, 2, 5)))
c.choice(534, 3, [all((fsol(e, k) == 4) == o(k) for k in [R(i, 2) for i in range(-4, 26)]) for o in (between(0, 9), lambda k: 0 <= k <= 9, gt(9), between(0, 5))])
H5 = lambda t: abs((t - 3)**2 - 1) + 2; c.choice(535, 0, [H5(o[0]) == o[1] and H5(o[0]) > H5(o[0] + .1) and H5(o[0]) > H5(o[0] - .1) for o in ((0, 3), (3, 3), (3, 1), (-3, 3))]); c.num(535, None, 0 if min(H5(t) for t in grid(-9, 12)) == 2 else 9, 3); c.ok("535", fsol((x - 3)**2 - 1, 1) == 3); c.open(535, 3, H5(3) == 3, abs(-1 + 2) == 1)
c.num("q531", abs(-5 + 1)); c.choice("q532", 0, [False, False, False, True]); f = L(x**2 - 6*x); c.num("q533", min(abs(f(t)) - 2 for t in grid(-9, 12))); c.num("q534", max(roots((x - 1)**2 - 9)))
# texts of lesson 5
c.ok("distance", [t for t in range(-9, 9) if abs(t + 1) == 5] == [-6, 4] and all((abs(t - 2) < 3) == (-1 < t < 5) for t in grid(-9, 9)))
e = x**2 - 4; c.ok("bowl", [fsol(e, k) for k in (-1, 0, 2, 4, 6)] == [0, 2, 4, 3, 2] and fsol(e, 3) == 4); e = -x**2 + 2*x + 3; c.ok("upside down", roots(e) == [-1, 3] and vert(e) == (1, 4) and abs(e.subs(x, 5)) == 12)
e = x**2 - 6*x + 5; c.ok("three", roots(e) == [1, 5] and vert(e) == (3, -4) and fsol(e, 4) == 3 and all((fsol(e, k) == 4) == (0 < k < 4) for k in [R(i, 2) for i in range(-3, 14)])); c.ok("no fold", [fsol(x**2 + 1, k) for k in (0, R(1, 2), 1, 2)] == [0, 0, 1, 2])
c.ok("two orders", (abs(-3) - 4, abs(-3 - 4)) == (-1, 7)); e = x**2 - 2*x - 3; g = lambda t: abs(t*t - 2*t - 3) - 2; c.ok("full", vert(e) == (1, -4) and [g(t) for t in (-1, 1, 3)] == [-2, 2, -2] and fsol(e, 2) == 4 and fsol(e, 4) == 3 and same(up(g), [lambda t: -1 < t < 1 or t > 3], -5, 7, (-1, 1, 3)) == [True])

# ---------- end ----------
# ---------- the numbers told in the lesson openings and the unit cases ----------
tide = lambda h: 2*np.sin(np.pi*h/6)
c.ok("openings 1-2", np.allclose([tide(h) for h in (0, 3, 6, 9, 12)], [0, 2, 0, -2, 0]) and tide(9) < tide(10) < 0 and [80 - 5*s*s for s in range(5)] == [80, 75, 60, 35, 0] and 50*4 == 200)
bus = [10, -10, 4, -4]
c.ok("opening 5", sum(bus) == 0 and R(sum(map(abs, bus)), 4) == 7)
night = {0: 12, 2: 9, 4: 7, 6: 8, 8: 13}
c.ok("opening 4", [night[h] + 2 for h in (0, 2, 4, 6, 8)] == [14, 11, 9, 10, 15] and [night[h - 2] for h in (2, 4, 6, 8)] == [12, 9, 7, 8])
c.ok("unit cases", R(1 + 7, 2) == 4 and 16*2**4 == 256 and 16*R(1, 2)**2 == 4 and 16*R(1, 2)**4 == 1 and R(1, 10)**3*1000 == 1 and (2*5 + 1, 2*(5 + 1)) == (11, 12) and set(sp.solve(x**2 - 4 - 3, x)) | set(sp.solve(x**2 - 4 + 3, x)) == {sp.sqrt(7), -sp.sqrt(7), 1, -1} and (abs(-3) - 4, abs(-3 - 4)) == (-1, 7))

c.done()
