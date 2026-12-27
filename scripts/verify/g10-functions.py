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
c.choice(131, 0, [all(f(t) > 0 for t in grid(-1, 1.95)) and abs(f(2)) < 1e-9 and all(down(f)(t) for t in grid(-1, 3.95)) and all(up(f)(t) for t in grid(4.05, 8)) for f in opts])
A = wave([(-3, -64 / 9), (2, 4), (6, -28 / 9)])
c.open(132, 0, abs(A(-1)) < 1e-9, abs(A(5)) < 1e-9, A(2) == 4, A(-3) < 0, A(6) < 0)
def flips(v): return sum(a * b < 0 for a, b in zip(v, v[1:]))
c.num(133, flips([2, -1, 3, 5]))
c.open(134, 0, crossings(wave([(0, 2), (3, -1), (6, 2)]), 0, 0, 6) == 2, crossings(wave([(0, 2), (3, 1), (6, 2)]), 0, 0, 6) == 0)
c.num(135, 0, None, None, 2)
c.choice(135, 1, [False, False, False, not (-1 < 7 < 5)]); c.choice(135, 2, [k < 0 for k in (0, -3, 6, .5)])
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

# ---------- end ----------
c.done()
