"""Recomputes every answer of topic g10-roots from the question, and the numbers of the units and guided lessons.
Run: uv run --with sympy --with numpy python scripts/verify/g10-roots.py"""
import numpy as np
import sympy as sp
from sympy import Rational as R, S, sqrt, oo, Interval, Union, Eq
from _exercises import Checker

x, k, a, t = sp.symbols('x k a t', real=True)
C = Checker('g10-roots')
GRID = np.arange(-4000, 8001) / 40 + 1 / 977


def dom(u):
    """Where the expression under the root is not negative."""
    return sp.solveset(u >= 0, x, S.Reals)


def ge(p): return Interval(p, oo)
def le(p): return Interval(-oo, p)


def ints(s, lo=-60, hi=60): return [i for i in range(lo, hi + 1) if s.contains(i) == True]


def roots(lhs, rhs=0):
    """Real solutions of an equation with roots, found by squaring away and then testing in the original."""
    e = sp.sympify(lhs) - rhs
    found = set()
    for c in sp.solve(e, x):
        if c.is_real and abs(sp.N(e.subs(x, c))) < 1e-9: found.add(sp.nsimplify(c))
    # a numeric sweep, so that a solution lost by the solver is noticed
    with np.errstate(all='ignore'): v = np.asarray(sp.lambdify(x, e, 'numpy')(GRID + 0j), complex) * np.ones(len(GRID))
    real = np.isfinite(v) & (abs(v.imag) < 1e-12)
    for i in np.nonzero(real[:-1] & real[1:] & (v.real[:-1] * v.real[1:] < 0))[0]:
        if not any(abs(float(s) - GRID[i]) < 0.06 for s in found): raise AssertionError(f'lost root of {e} near {GRID[i]}')
    return sorted(found)


def best(f, d):
    """(max, min) of f on its domain d; None when there is none."""
    out = []
    for fn in (sp.maximum, sp.minimum):
        try: out.append(sp.nsimplify(sp.simplify(fn(f, x, d))))
        except ValueError: out.append(None)
    return out


# ============ 01-meet-root: exercises ============
f = sqrt(x)
C.num(1101, f.subs(x, 49), f.subs(x, R(1, 4)))
C.choice(1102, 0, [q >= 0 and sqrt(p) == q for p, q in [(4, 16), (16, 4), (25, -5)]] + [False])
C.choice(1103, 0, [all(g(p) == q for p, q in [(1, 1), (4, 2), (9, 3)]) for g in (lambda v: R(v, 3), lambda v: R(45, 1000) * v * v, sqrt)] + [False])
C.num(1104, sp.simplify(sqrt(9 * sp.Symbol('p', positive=True)) / sqrt(sp.Symbol('p', positive=True))))
bigger = [v for v in (R(1, 100), R(1, 4), R(99, 100), 1, R(3, 2), 4) if sqrt(v) > v]
C.choice(1105, 0, [bigger == w for w in ([R(3, 2), 4], [R(1, 100), R(1, 4), R(99, 100), 1, R(3, 2), 4], [], [R(1, 100), R(1, 4), R(99, 100)])])
C.num(1106, len([i for i in range(100) if 3 < sqrt(i) < 4]))
C.num(1107, [v for v in sp.solve(a * sqrt(a) / 2 - 32, a) if v.is_real][0])
C.choice(1121, 0, [sqrt(36) == 6, False, sqrt(36) == 18, sqrt(36) == -6])
C.num(1122, R(3, 2)**2); C.num(1123, sqrt(121) - sqrt(100)); C.num(1124, len([i for i in range(100) if sqrt(i) < 3]))

C.num(1201, dom(x - 7).inf)
C.choice(1202, 0, [8 - 2 * v >= 0 for v in (10, 6, 5, -5)])
C.choice(1203, 0, [dom(15 - 3 * x) == w for w in (ge(5), le(5), ge(0), le(-5))])
C.choice(1204, 0, [dom(x**2 - 7 * x + 10) == w for w in (Interval(2, 5), ge(5), Union(le(2), ge(5)), ge(2))])
C.num(1205, len(ints(dom(12 + 4 * x - x**2))))
C.choice(1206, 0, [dom(u) == S.Reals for u in (x**2 - 4, x**2 + 4, 4 - x**2, x + 4)])
C.choice(1207, 0, [dom((x + 1) * (4 - x)) == w for w in (Interval(-1, 4), Union(le(-1), ge(4)), ge(0), Interval(0, 6))])
C.num(1208, [v for v in range(1, 60) if dom(v - x**2) == Interval(-5, 5)][0], [v for v in range(-9, 10) if v and dom(v * x + 12) == le(4)][0])
C.num(1221, dom(20 - 4 * x).sup)
C.choice(1222, 0, [dom(2 * x + 9) == w for w in (ge(0), ge(R(9, 2)), ge(R(-9, 2)), le(R(-9, 2)))])
C.choice(1223, 0, [dom(x**2 - 16) == w for w in (Interval(-4, 4), ge(4), S.Reals, Union(le(-4), ge(4)))])
C.num(1224, dom(6 * x - x**2).measure)


def start(u, extra, m=1):
    """Starting point of m*sqrt(u) + extra."""
    p = sp.solve(u, x)[0]
    return p, (m * sqrt(u) + extra).subs(x, p)


C.choice(1301, 0, [start(x - 4, 3) == w for w in ((4, 3), (-4, 3), (4, -3), (3, 4))])
C.num(1302, *start(x + 5, -2))
C.choice(1303, 0, [False, False, sqrt(-x).subs(x, -4) == 2, -sqrt(-x).subs(x, -4) == 2])
C.choice(1304, 0, [g.subs(x, -3) == 1 and g.subs(x, 1) == 3 for g in (sqrt(x - 3) + 1, sqrt(x + 3) + 1, sqrt(x + 1) + 3, sqrt(x + 3) - 1)])
C.num(1305, sp.solve(a * sqrt(4) + 2 - 8, a)[0])
hits = [v for v in (-9, 0, 2, 3, 4, 9) if roots(3 - sqrt(x + 1), v)]
C.choice(1306, 0, [hits == w for w in ([-9, 0, 2, 3, 4, 9], [3, 4, 9], [0, 2, 3, 4, 9], [-9, 0, 2, 3])])
f = sqrt(x + 4) - 3
C.num(1307, roots(f)[0], f.subs(x, 0), best(-f, ge(-4))[0])
C.choice(1321, 0, [start(x + 6, 1) == w for w in ((6, 1), (-6, 1), (-6, -1), (1, -6))])
C.choice(1322, 0, [start(u, e) == (3, -2) for u, e in ((x - 3, -2), (x + 3, -2), (x - 2, -3), (x - 3, 2))])
C.num(1323, best(7 - 2 * sqrt(x - 5), ge(5))[0])
C.choice(1324, 0, [dom(2 - x) == ge(2), dom(2 - x) == le(-2), dom(2 - x) == le(2), dom(2 - x) == S.EmptySet])

C.num(1401, sqrt(49), sqrt(0))
u = (x - 1) * (x - 5)
C.choice(1402, 0, [False, all(u.subs(x, v) < 0 for v in (R(11, 10), 2, 3, 4, R(49, 10))), False, u.subs(x, 3) >= 0])
C.num(1403, best(sqrt(16 - x**2), dom(16 - x**2))[0], dom(16 - x**2).sup)
C.num(1404, best(sqrt(x**2 - 2 * x + 10), S.Reals)[1])
D4 = dom(x**2 - 4)
C.choice(1405, 0, [False, dom(4 - x**2) == D4, dom(x**2 + 4) == D4, D4 == Union(le(-2), ge(2))])
u = -x**2 + 8 * x - 7; g = sqrt(u)
C.choice(1406, 0, [dom(u) == w for w in (Union(le(1), ge(7)), ge(7), Interval(1, 7), Interval(-7, -1))])
C.num(1406, None, sp.solve(sp.diff(u, x), x)[0], best(g, dom(u))[0], len([v for v in range(-3, 9) if v >= 0 and len(sp.real_roots(u - v**2)) == 2 and len(set(sp.real_roots(u - v**2))) == 2]))
u = x**2 - 10 * x + 16; g = sqrt(u)
C.choice(1407, 0, [dom(u) == w for w in (Union(le(2), ge(8)), Interval(2, 8), ge(8), S.Reals)])
C.num(1407, None, g.subs(x, 0), None, 0)
C.choice(1407, 2, [False, False, False, u.subs(x, 5) < 0]); C.ok('1407 min', g.subs(x, 2) == g.subs(x, 8) == 0 and u.subs(x, 5) == -9)
C.num(1421, best(sqrt(25 - x**2), Interval(-5, 5))[0]); C.num(1422, best(sqrt(x**2 + 36), S.Reals)[1])
C.choice(1423, 0, [False, dom(-x**2 - 1) == S.EmptySet, False, False])
g = sqrt((x - 3)**2 + 4)
C.choice(1424, 0, [g.subs(x, 3) == 4, False, g.subs(x, 3) == 2 and g.subs(x, 4) > 2 and g.subs(x, 2) > 2, False])

# ============ 01-meet-root: units and guided lessons ============
C.ok('u1', 12**2 == 144 and [(n + 1)**2 - n**2 for n in (0, 1, 2, 3, 4)] == [1, 3, 5, 7, 9] and sqrt(R(1, 100)) == R(1, 10) and sqrt(10**6) == 1000)
C.ok('u2 table', [10 - 2 * v for v in (-3, 0, 3, 5, 6)] == [16, 10, 4, 0, -2] and round(float(sqrt(10)), 2) == 3.16)
C.ok('u2 ex', dom(8 + 2 * x - x**2) == Interval(-2, 4) and (8 + 2 * x - x**2).subs(x, 5) == -7 and dom(x**2 - 3 * x) == Union(le(0), ge(3)))
C.ok('u3', [sqrt(v - 2) + 1 for v in (2, 3, 6, 11)] == [1, 2, 3, 4] and (4 - 2 * sqrt(x + 1)).subs(x, 3) == 0 and (3 * sqrt(x - 1) - 2).subs(x, 5) == 4 and (3 * sqrt(x - 1) - 2).subs(x, 1) == -2)
C.ok('u4 table', [6 * v - v * v for v in (-1, 0, 1, 3, 5, 6, 7)] == [-7, 0, 5, 9, 5, 0, -7] and round(float(sqrt(5)), 2) == 2.24)
C.ok('u4 ex', best(sqrt(x**2 - 4 * x + 13), S.Reals)[1] == 3 and round(float(sqrt(13)), 1) == 3.6 and dom(x**2 - 2 * x - 3) == Union(le(-1), ge(3)) and 1 - 2 - 3 == -4)
C.ok('g1', sqrt(25) == 5 and sqrt(100) == 10 and 20**2 == 400 and round(float(sqrt(3)), 2) == 1.73 and 36 - 25 == 11 and 49 - 36 == 13 and 25 - 16 == 9 and sqrt(R(9, 100)) == R(3, 10) and R(3, 100)**2 == R(9, 10000) and R(9, 100)**2 == R(81, 10000))
C.ok('g2', 6 + 10 == 16 and dom(6 - 2 * x) == le(3) and dom(21 - 7 * x) == le(3) and dom(x**2 - 6 * x + 8) == Union(le(2), ge(4)) and (x**2 - 6 * x + 8).subs(x, 3) == -1 and (x**2 - 6 * x + 8).subs(x, -1) == 15)
C.ok('g2 match', [dom(v) for v in (x + 9, 9 - x, 9 - x**2, x**2 + 9)] == [ge(-9), le(9), Interval(-3, 3), S.Reals] and dom(25 - x**2) == Interval(-5, 5))
C.ok('g3', (5 - sqrt(x + 8)).subs(x, -8) == 5 and roots(5 - sqrt(x + 8)) == [17] and (2 * sqrt(x + 2) + 1).subs(x, 7) == 7 and (2 * sqrt(x + 2) + 1).subs(x, -2) == 1 and (2 - sqrt(x - 6)).subs(x, 10) == 0 and R(8, 3) * 3 - 1 == 7)
C.ok('g3 count', [len(roots(sqrt(x - 1) + 2, v)) for v in (1, 2, 4)] == [0, 1, 1])
C.ok('g4', best(sqrt(10 * x - x**2), Interval(0, 10))[0] == 5 and sp.expand((x - 2) * (x - 6)) == x**2 - 8 * x + 12 and 16 - 32 + 12 == -4)
C.ok('idea', best(sqrt(x**2 - 8 * x + 20), S.Reals)[1] == 2 and R(1, 8)**2 == R(1, 64))

# ============ 02-equations ============
def rt(l, r=0): return roots(l, r)
def squared(u, v): return sorted(sp.real_roots(sp.expand(v**2 - u)))
C.num(2101, *rt(sqrt(x - 2), 6))
C.choice(2102, 0, [rt(sqrt(x + 7), x - 5) == w for w in ([2, 9], [2], [9], [])])
C.num(2103, *rt(2 * sqrt(x + 3) - 1, 9))
C.choice(2104, 0, [len(rt(sqrt(2 * x + 3), x)) == n for n in range(4)])
C.num(2105, sum(rt(sqrt(4 * x - 3), x)))
C.num(2106, *rt(x - sqrt(x - 1), 3))
C.choice(2107, 0, [rt(e, v) == [] for e, v in ((sqrt(x + 2) + 7, 4), (sqrt(x + 2) - 7, 4), (7 - sqrt(x + 2), 4), (sqrt(x + 2), 0))])
A = sp.solve(sqrt(7 + a) - 3, a)[0]; C.num(2108, A, [v for v in squared(x + A, x - 4) if v != 7][0]); C.ok('2108', rt(sqrt(x + A), x - 4) == [7])
C.num(2121, *rt(sqrt(3 * x), 6)); C.num(2122, *rt(5 - sqrt(x + 1), 1))
C.choice(2123, 0, [rt(sqrt(x + 1), x - 5) == w for w in ([3], [8], [3, 8], [])]); C.ok('2123', squared(x + 1, x - 5) == [3, 8])
C.choice(2124, 0, [False, False, sqrt(R(1, 4)) < R(1, 4), 3**2 == (-3)**2])

C.num(2201, *rt(sqrt(3 * x - 5), sqrt(x + 7)))
C.choice(2202, 0, [[v for v in sp.solve(2 * x - 9 - (x - 6), x) if v - 6 >= 0] == w for w in ([], [3], [15], [3, 15])])
same = lambda e, f: all(abs(sp.N((e - f).subs(x, v))) < 1e-9 for v in (1, 2, 5))
C.choice(2203, 0, [same((sqrt(x) + 3)**2, w) for w in (x + 9, x + 3 * sqrt(x) + 9, x + 6 * sqrt(x) + 9, 7 * x + 9)])
C.num(2204, *rt(sqrt(x + 5), sqrt(x) + 1))
C.ok('2205 both', rt(sqrt(3 * x + 4), sqrt(x) + 2) == [0, 4]); C.num(2205, max(rt(sqrt(3 * x + 4), sqrt(x) + 2)))
s = sqrt(x + 9) + sqrt(x); C.num(2209, None, *rt(s, 9)); C.choice(2209, 0, [s.subs(x, 0) == w and sp.limit(s, x, oo) == oo for w in (-oo, 0, 3, 9)]); C.num(2207, *rt(x - 2 * sqrt(x) - 3))
C.num(2208, *rt(1 - 3 / sqrt(x + 2)), *rt((x - 2) / sqrt(x + 2)))
C.num(2221, *rt(sqrt(5 * x - 1), sqrt(2 * x + 8)))
C.choice(2222, 0, [same((sqrt(x) - 4)**2, w) for w in (x - 16, x - 8 * sqrt(x) + 16, x + 16, x - 4 * sqrt(x) + 16)])
C.num(2225, *[v for v in sp.solve(x * (x - 5) - 36, x) if v >= 5]); C.num(2224, *rt(4 - 12 / sqrt(x)))

C.num(2301, min(rt((x - 1) * sqrt(x + 4))))
C.choice(2302, 0, [len([v for v in (-5, 2) if v >= 2]) == n for n in range(4)])
C.num(2303, *rt(sqrt(x), x - 2))
f = sqrt(x + 6) - x; C.num(2304, *rt(f), None)
C.choice(2304, 1, [f.subs(x, -5) > 0 and f.subs(x, 2) > 0 and f.subs(x, 4) < 0 and w for w in (False, False, True, False)])
C.choice(2305, 0, [len(rt(sqrt(x), x / 2 + c)) == 2 for c in (1, R(1, 4), -1)] + [False])
f = sqrt(2 * x + 8); C.num(2306, *rt(f, x), 4 * f.subs(x, 4) / 2, None, 4)
C.choice(2306, 2, [False, False, False, f.subs(x, -4) > -4 and f.subs(x, 3) > 3 and f.subs(x, 5) < 5]); C.ok('2306 more', rt(f, x + 4) == [-4, -2])
K = sp.solve(5 + k - 16, k)[0]; C.num(2307, K, [v for v in squared(x + K, x - 1) if v != 5][0], None)
C.choice(2307, 2, [sqrt(9) == -3, -sqrt(9) == -3, sqrt(9) == -1, False])
C.num(2321, len(rt(x * sqrt(x + 9))))
z = [v for v in (-3, 1, 3) if v >= 1]; C.choice(2322, 0, [(max(z), len(z)) == w for w in ((3, 2), (3, 3), (1, 1), (9, 2))])
C.num(2323, *rt(sqrt(4 * x + 1), x - 1))
f = x - 3 * sqrt(x); C.ok('2324 zero', rt(f) == [0, 9]); C.choice(2324, 0, [f.subs(x, 1) > 0, all(f.subs(x, v) < 0 for v in (R(1, 10), 1, 4, 8)), False, False])

C.ok('02 u1', rt(sqrt(x + 2), x - 4) == [7] and squared(x + 2, x - 4) == [2, 7] and rt(sqrt(x + 6) + x) == [-2] and rt(sqrt(2 * x - 1) + 8, 5) == [] and rt(sqrt(5 * x - 4), x) == [1, 4])
C.ok('02 u2', rt(sqrt(x + 7), sqrt(x) + 1) == [9] and sp.solve(3 * x - 8 - x + 4, x) == [2] and rt(x - 5 * sqrt(x) + 4) == [1, 16] and rt(R(1, 2) - 2 / sqrt(x)) == [16])
C.ok('02 u3', rt(sqrt(x), x / 2) == [0, 4] and rt(sqrt(x), x / 2 + R(1, 2)) == [1] and rt(sqrt(x), x / 2 + R(6, 5)) == [] and rt(sqrt(x + 2) - x) == [2] and rt(sqrt(x + 5), x - 1) == [4] and squared(x + 5, x - 1) == [-1, 4])
C.ok('02 g1', rt(sqrt(x + 10), x - 2) == [6] and squared(x + 10, x - 2) == [-1, 6] and rt(2 * sqrt(x + 5) - 1, 7) == [11] and rt(x - sqrt(x - 4), 6) == [8] and squared(x - 4, x - 6) == [5, 8] and rt(sqrt(7 - 6 * x), x) == [1] and squared(7 - 6 * x, x) == [-7, 1] and rt(3 * sqrt(x), x - 4) == [16])
C.ok('02 g2', rt(sqrt(x + 15), sqrt(x) + 3) == [1] and sp.solve(4 * x - 7 - x + 4, x) == [1] and rt(sqrt(x + 16) + sqrt(x), 8) == [9] and rt(sqrt(4 * x + 1), sqrt(x) + 1) == [0, R(4, 9)] and rt(x - sqrt(x) - 12) == [16])
C.ok('02 g3', rt(sqrt(x), x / 4 + 1) == [4] and [len(rt(sqrt(x), x / 4 + c)) for c in (-1, 0, R(1, 2), 2)] == [1, 2, 2, 0] and rt(sqrt(3 * x + 10), x) == [5] and rt(sqrt(x - 7) - 1) == [8] and rt(sqrt(x - 7) + 1) == [] and rt(sqrt(x + 20) - x) == [5] and (sqrt(x + 20) - x).subs(x, -4) == 8)
C.ok('02 idea', rt(sqrt(x + 3), x - 3) == [6] and squared(x + 3, x - 3) == [1, 6] and rt(sqrt(x + 3), x + 1) == [1] and squared(x + 3, x + 1) == [-2, 1] and rt(sqrt(x + 3), x + 4) == [] and rt(sqrt(x + 3), 3 - x) == [1])

# ============ 03-derivative ============
def d(f, p=None):
    g = sp.diff(f, x)
    return g if p is None else sp.nsimplify(sp.simplify(g.subs(x, p)))
def tan(f, p): return sp.expand(f.subs(x, p) + d(f, p) * (x - p))
def flat(f): return rt(sp.together(d(f)))
def eq(f, *opts, at=(1, 2, 5)): return [all(abs(sp.N((f - o).subs(x, v))) < 1e-9 for v in at) for o in opts]
C.num(3101, d(sqrt(x), 25)); C.num(3102, d(6 * sqrt(x), 9))
g = sqrt(4 * x + 1); C.choice(3103, 0, eq(d(g), 1 / (2 * g), 4 / g, 2 / g, 1 / (2 * sqrt(4))))
C.num(3104, d(sqrt(x**2 + 9), 4)); C.num(3105, *[v for v in (4, 9, 16, 36) if d(sqrt(x), v) == R(1, 6)])
C.choice(3106, 0, [False, d(sqrt(x - 4)).subs(x, 4) == 0, False, sqrt(x - 4).subs(x, 4) == 0 and d(sqrt(x - 4)).subs(x, 4) == sp.zoo])
g = sqrt(10 * x - x**2); C.num(3107, d(g, 2), *flat(g))
C.num(3108, *sp.solve(sp.diff(sqrt(a * x + 9), x).subs(x, 0) - 2, a), *sp.solve(sp.diff(sqrt(12 * x + 9), x) - 1, x))
C.num(3121, d(sqrt(x), 16)); g = sqrt(6 * x - 5); C.choice(3122, 0, eq(d(g), 3 / g, 1 / (2 * g), 6 / g, 1 / (2 * sqrt(6)))); C.num(3123, d(sqrt(x**2 + 16), 3))
C.choice(3124, 0, [Interval.open(7, oo) == w for w in (ge(7), Interval.open(7, oo), S.Reals - sp.FiniteSet(7), S.Reals)])

C.num(3201, d(x**2 - 4 * sqrt(x), 1)); C.num(3202, d(x * sqrt(x), 4))
g = sqrt(x + 3); C.choice(3203, 0, eq(d(x * g), (x + 1) / (2 * g), (3 * x + 6) / (2 * g), (3 * x + 3) / (2 * g), 1 / (2 * g)))
C.num(3204, *flat(x - 6 * sqrt(x) + 2)); C.num(3205, *flat((x - 9) * sqrt(x)))
C.choice(3206, 0, [len([v for v in flat((x + 6) * sqrt(x)) if v >= 0]) == n for n in range(4)]); C.ok('3206', d((x + 6) * sqrt(x), 1) > 0 and d((x + 6) * sqrt(x), 100) > 0)
C.ok('3207', flat(x**2 * sqrt(10 - x)) == [0, 8]); C.num(3207, max(flat(x**2 * sqrt(10 - x))))
C.num(3208, *sp.solve(2 * (-8 + a) - 8, a)); C.ok('3208', flat(x * sqrt(x + 12)) == [-8])
C.num(3221, d(3 * x + 8 * sqrt(x), 4)); C.choice(3222, 0, eq(d(x * sqrt(x)), 1 / (2 * sqrt(x)), sqrt(x), sqrt(x) / 2, 3 * sqrt(x) / 2)); C.num(3223, *flat(2 * sqrt(x) - x))
g = sqrt(x + 1); C.choice(3224, 0, eq(g + x / (2 * g), (2 * x + 1) / (2 * g), (3 * x + 1) / (2 * g), (3 * x + 2) / (2 * g), (x + 2) / (2 * g)))

T = tan(sqrt(x), 9); C.num(3301, d(T), T.subs(x, 0))
C.choice(3302, 0, eq(tan(sqrt(2 * x + 1), 4), x / 3 + R(5, 3), x / 6 + R(7, 3), x / 3 + 3, 3 * x - 9))
P = rt(d(sqrt(x + 5)), R(1, 4))[0]; C.num(3303, P, sqrt(P + 5)); C.num(3304, tan(x - 2 * sqrt(x), 4).subs(x, 0))
g = sqrt(x**2 - 6 * x + 25); C.num(3305, g.subs(x, flat(g)[0])); C.num(3306, *[v for v in sp.solve(a**2 - 8 * a, a) if v > 0]); C.ok('3306', d(sqrt(8 * x), 2) == 1)
T = tan(2 * sqrt(x), 9); z = sp.solve(T, x)[0]; C.num(3307, d(T), z, -z * T.subs(x, 0) / 2, [v for v in range(1, 40) if sp.solve(tan(2 * sqrt(x), v), x) == [-16]][0])
f = x * sqrt(x + 9); C.ok('3308 a', d(f, 0) == 3); C.num(3308, 9, *flat(f), None); C.choice(3308, 2, [len(rt(f, 3 * x)) == n for n in (1, 2, 3, 0)])
C.num(3321, d(sqrt(x + 7), 9)); C.choice(3322, 0, eq(tan(sqrt(x), 1), x / 2 + 1, x, x / 2 + R(1, 2), 2 * x - 1)); C.num(3323, *rt(d(sqrt(x)), R(1, 10))); C.num(3324, tan(sqrt(4 * x), 1).subs(x, 0))

C.ok('03 u1', R(21, 10)**2 == R(441, 100) and R(201, 100)**2 == R(40401, 10000) and round(0.1 / 0.41, 3) == 0.244 and round(0.01 / 0.0401, 3) == 0.249 and d(sqrt(x), R(1, 16)) == 2 and d(sqrt(x), R(1, 100)) == 5 and d(sqrt(x), R(1, 10000)) == 50 and d(sqrt(3 * x + 4), 0) == R(3, 4) and d(sqrt(x**2 + 5), 2) == R(2, 3) and R(1005, 100)**2 == R(1010025, 10000))
C.ok('03 u2', flat(x - 10 * sqrt(x)) == [25] and d(x * sqrt(x + 6), 3) == R(7, 2) and flat(x * sqrt(x + 6)) == [-4] and [v for v in flat((x + 3) * sqrt(x)) if v >= 0] == [] and flat(x**2 * sqrt(x + 10)) == [-8, 0] and round(4.41 * 2.1, 3) == 9.261)
C.ok('03 u3', tan(sqrt(x + 3), 6) == x / 6 + 2 and tan(sqrt(x + 3), -2) == x / 2 + 2 and tan(8 * sqrt(x), 4) == 2 * x + 8 and flat(x - 8 * sqrt(x)) == [16] and 16 - 8 * 4 == -16)
C.ok('03 g1', R(31, 10)**2 == R(961, 100) and round(0.1 / 0.61, 3) == 0.164 and d(sqrt(8 * x + 1), 0) == 4 and d(sqrt(8 * x + 1), 1) == R(4, 3) and d(sqrt(x - 1), 5) == R(1, 4) and d(sqrt(x**2 + 7), 3) == R(3, 4) and d(sqrt(2 * x), 2) == 1 / sqrt(4) and d(5 * sqrt(x), 4) == R(5, 4))
C.ok('03 g2', round(9.61 * 3.1, 3) == 29.791 and round(2.791 / 0.61, 2) == 4.58 and d(x * sqrt(x), 9) == R(9, 2) and d(x * sqrt(x + 8), 1) == R(19, 6) and d((x - 4) * sqrt(x), 4) == 2 and flat((x - 6) * sqrt(x)) == [2] and flat(x - 14 * sqrt(x)) == [49] and rt(x - 14 * sqrt(x)) == [0, 196])
C.ok('03 g3', tan(2 * sqrt(x), 4) == x / 2 + 2 and tan(sqrt(3 * x + 1), 5) == 3 * x / 8 + R(17, 8) and rt(d(sqrt(x + 1)), R(1, 6)) == [8] and tan(12 * sqrt(x), 9) == 2 * x + 18 and 18 * 9 / 2 == 81 and d(sqrt(x), R(1, 4)) == 1)
C.ok('03 idea', str(sp.N(sqrt(101), 6)) == '10.0499' and (10 + R(101, 10)) / 2 == R(1005, 100) and round(float(sqrt(26)), 3) == 5.099 and round(float(sqrt(24)), 3) == 4.899 and 11**2 - 100 == 21)

# ============ 04-investigation ============
def ext(f, D):
    """Every extremum with its kind, end points included: [(x, y, 'max' | 'min', 'end' | 'in')], decided by the values on both sides."""
    parts = D.args if isinstance(D, Union) else [D]; out = []
    for I in parts:
        F = sp.lambdify(x, f, 'mpmath'); val = lambda q: float(sp.re(F(sp.N(q, 30)))); e = R(1, 1000)
        for p in ([I.start] if I.start.is_finite else []) + [v for v in flat(f) if I.start < v < I.end] + ([I.end] if I.end.is_finite else []):
            near = [val(p + s * e) - val(p) for s in (-1, 1) if I.contains(p + s * e) == True]
            kind = 'max' if all(n < 0 for n in near) else 'min' if all(n > 0 for n in near) else None
            if kind: out.append((p, sp.nsimplify(sp.simplify(f.subs(x, p))), kind, 'end' if len(near) == 1 else 'in'))
    return out
def up(f, D):
    """True when f grows everywhere on the open set D."""
    vals = [v for v in [R(n, 7) for n in range(-400, 401)] if D.contains(v) == True]
    return bool(vals) and all(sp.N(d(f).subs(x, v)) > 0 for v in vals)
def count(f, D, c):
    """Number of solutions of f(x) = c on an interval: between neighbouring extrema f is monotonic, so each piece is crossed once or not at all."""
    ends = [D.start if D.start.is_finite else S(-10**6)] + [v for v in flat(f) if D.start < v < D.end] + [D.end if D.end.is_finite else S(10**6)]
    h = [sp.simplify(f.subs(x, p) - c) for p in ends]
    return sum(bool(v == 0) for v in h) + sum(bool(sp.N(a * b) < 0) for a, b in zip(h, h[1:]))
OP = Interval.open
f = sqrt(2 * x + 6) - 1; E = ext(f, dom(2 * x + 6)); C.num(4101, E[0][0], None); C.choice(4101, 1, [E == [(-3, -1, 'min', 'end')], False, False])
f = sqrt(9 - x**2); E = ext(f, dom(9 - x**2)); C.num(4102, max(e[1] for e in E), len(E))
u = x**2 - 7 * x + 10; f = sqrt(u); C.choice(4103, 0, [dom(u) == w for w in (Interval(2, 5), ge(5), Union(le(2), ge(5)), Union(le(-5), ge(-2)))])
C.choice(4103, 1, [False, up(f, OP(5, oo)) and not up(f, OP(-oo, 2)), False, False])
C.choice(4104, 0, [abs(sp.N((g - g.subs(x, -x)).subs(x, 1))) < 1e-9 for g in (sqrt(x + 4), sqrt(x**2 + 4 * x + 0), x * sqrt(x**2 + 4), sqrt(x**2 + 4))])
u = 12 + 4 * x - x**2; f = sqrt(u); C.num(4105, dom(u).sup, max(e[1] for e in ext(f, dom(u))), None); C.choice(4105, 2, [False, up(-f, OP(-2, 2)), dom(u) == Interval(-2, 6) and up(-f, OP(2, 6)), False])
u = x**2 - 2 * x - 8; E = ext(sqrt(u), dom(u)); C.num(4106, len(E)); C.ok('4106', E == [(-2, 0, 'min', 'end'), (4, 0, 'min', 'end')] and u.subs(x, 1) == -9)
f = 5 - sqrt(x + 4); C.num(4107, ext(f, ge(-4))[0][1], None); C.choice(4107, 1, [rt(f) == [21] and f.subs(x, 30) < 0 and f.subs(x, 20) > 0, False, False, False])
C.num(4108, [v for v in range(1, 20) if best(sqrt(v * x - x**2), Interval(0, v))[0] == 3][0])
C.num(4121, best(sqrt(x - 8) + 2, ge(8))[1]); C.num(4122, len(ext(sqrt(4 * x - x**2), Interval(0, 4))))
f = sqrt(x**2 - 9); C.choice(4123, 0, [False, False, up(-f, OP(3, oo)), up(-f, OP(-oo, -3)) and dom(x**2 - 9) == Union(le(-3), ge(3))])
C.choice(4124, 0, [False, (x**2 - 6 * x + 8).subs(x, 3) < 0, False, False])

f = x + sqrt(x + 5); C.ok('4201', ext(f, ge(-5)) == [(-5, -5, 'min', 'end')]); C.num(4201, f.subs(x, -5))
f = x - 12 * sqrt(x); C.ok('4202', ext(f, ge(0)) == [(0, 0, 'max', 'end'), (36, -36, 'min', 'in')]); C.num(4202, 36, f.subs(x, 36))
f = x - 2 * sqrt(x + 2); C.ok('4203', flat(f) == [-1]); C.choice(4203, 0, [(-2 < p < -1 or p > -1) and (q > -1) and p < -1 for p, q in ((-3, 2), (R(-3, 2), 2), (-5, 0), (-2, 0))])
f = 2 * sqrt(x + 5) - x; E = ext(f, ge(-5)); C.num(4204, E[1][0], E[1][1], None); C.choice(4204, 2, [E[0] == (-5, 5, 'min', 'end'), False, False])
f = 4 * sqrt(x) - x; C.choice(4205, 0, [abs(float((g - f).subs(x, 3))) < 1e-9 for g in (x - 4 * sqrt(x), sqrt(x), 4 * sqrt(x) - x, x * (16 - x) / 16)]); C.ok('4205', ext(f, ge(0)) == [(0, 0, 'min', 'end'), (4, 4, 'max', 'in')] and rt(f) == [0, 16])
f = x - 2 * sqrt(x); two = [c for c in (-2, -1, R(-1, 2), 0, 1) if count(f, ge(0), c) == 2]; C.choice(4206, 0, [two == [c for c in (-2, -1, R(-1, 2), 0, 1) if w(c)] for w in (lambda c: c > -1, lambda c: -1 < c <= 0, lambda c: -1 <= c <= 0, lambda c: -1 < c < 0)])
f = x - sqrt(2 * x + 3); C.num(4207, flat(f)[0], *rt(f)); C.ok('4207', ext(f, ge(R(-3, 2)))[1][2] == 'min' and f.subs(x, -1) == -2)
f = x - 6 * sqrt(x); C.ok('4208', flat(f) == [9]); C.num(4208, f.subs(x, 9))
C.num(4221, *flat(x - 16 * sqrt(x))); C.choice(4222, 0, [False, ext(x - 16 * sqrt(x), ge(0))[0] == (0, 0, 'max', 'end'), False]); C.num(4223, best(6 * sqrt(x) - x, ge(0))[0]); C.num(4224, count(6 * sqrt(x) - x, ge(0), 5))

f = (x + 2) * sqrt(x + 8); C.choice(4301, 0, [all(f.subs(x, v) < 0 for v in (R(-79, 10), -6, -4, R(-21, 10))), False, False, False])
f = x * sqrt(x + 12); E = ext(f, ge(-12)); C.num(4302, E[1][0], E[1][1], None); C.choice(4302, 2, [False, E[0] == (-12, 0, 'max', 'end'), False]); C.ok('4302', E[1][2] == 'min')
f = (12 - x) * sqrt(x); E = ext(f, ge(0)); C.ok('4303', E == [(0, 0, 'min', 'end'), (4, 16, 'max', 'in')]); C.num(4303, E[1][0], E[1][1])
f = x**2 * sqrt(x + 5); E = ext(f, ge(-5)); C.ok('4304', E == [(-5, 0, 'min', 'end'), (-4, 16, 'max', 'in'), (0, 0, 'min', 'in')] and f.subs(x, 4) == 48); C.num(4304, len(E), E[1][1], None)
C.choice(4304, 2, [False, False, up(f, OP(-4, 0)), up(f, Union(OP(-5, -4), OP(0, oo)))])
f = x * sqrt(x + 3); C.choice(4305, 0, [False] + [all(abs(sp.N((g + f).subs(x, v))) < 1e-9 for v in (-2, 1, 2)) for g in (-x * sqrt(x + 3), R(3, 2) * sqrt(x), x * sqrt(3 - x))])
f = x * sqrt(12 - x); C.num(4306, best(f, le(12))[0], None); ks = (-1, 0, 5, 16, 17); two = [c for c in ks if count(f, le(12), c) == 2]; C.choice(4306, 1, [two == [c for c in ks if w(c)] for w in (lambda c: c < 16, lambda c: 0 < c < 16, lambda c: 0 <= c < 16, lambda c: 0 <= c <= 16)])
f = (x - 3) * sqrt(x + 3); C.num(4307, *flat(f), None); C.choice(4307, 1, [False, rt(f) == [-3, 3] and all(f.subs(x, v) < 0 for v in (-2, 0, 2)), False, False]); C.ok('4307', ext(f, ge(-3))[1][2] == 'min')
f = (x - 12) * sqrt(x); C.ok('4308', flat(f) == [4]); C.num(4308, f.subs(x, 4))
C.num(4321, *flat(x * sqrt(x + 15))); C.num(4322, len(ext(x * sqrt(x + 15), ge(-15)))); C.choice(4323, 0, [ext((x - 9) * sqrt(x), ge(0))[0] == (0, 0, 'max', 'end'), False, False]); C.num(4324, best((3 - x) * sqrt(x), ge(0))[0])

f = x - 4 * sqrt(x); C.num(4401, *flat(f.subs(x, x - 3)), (f + 5).subs(x, 0)); C.ok('4401', ext(f, ge(0)) == [(0, 0, 'max', 'end'), (4, -4, 'min', 'in')])
g = d(4 * sqrt(x) - x); C.choice(4402, 0, [abs(sp.N((g - w).subs(x, 2))) < 1e-9 for w in (1 - 2 / sqrt(x), 2 - x / 2, 1 / sqrt(x), 2 / sqrt(x) - 1)])
E = ext(2 * sqrt(x + 4) - x, ge(-4)); C.choice(4403, 0, [E[1][0] == -3 and E[1][2] == 'max', False, False, False]); C.choice(4403, 1, [False, False, E[0][2:] == ('min', 'end'), False]); C.ok('4403', all(abs(sp.N((d(2 * sqrt(x + 4) - x) - (1 / sqrt(x + 4) - 1)).subs(x, v))) < 1e-9 for v in (-2, 0, 3)))
C.num(4404, dom(10 * x - x**2).sup, best(sqrt(10 * x - x**2), Interval(0, 10))[0]); C.ok('4405', flat(6 * sqrt(x) - x) == [9]); C.num(4405, 6, max(rt(6 * sqrt(x) - x)))
f = x * sqrt(3 - x); E = ext(f, le(3)); C.ok('4406', E == [(2, 2, 'max', 'in'), (3, 0, 'min', 'end')]); C.num(4406, 3, E[0][1], None, None, best(1 - f, le(3))[1]); C.choice(4406, 2, [False, False, False, E[1] == (3, 0, 'min', 'end')])
ks = (-1, 0, 1, 2, 3); two = [c for c in ks if count(f, le(3), c) == 2]; C.choice(4406, 3, [two == [c for c in ks if w(c)] for w in (lambda c: 0 <= c < 2, lambda c: 0 < c < 2, lambda c: c < 2, lambda c: 0 <= c <= 2)])
A = sp.solve(7 - a - 1, a)[0]; u = 7 + A * x - x**2; f = sqrt(u); C.num(4407, A, dom(u).sup, None, best(f, dom(u))[0] * dom(u).measure / 2, len(rt(f, x - 3))); C.choice(4407, 2, [False, False, up(f, OP(-1, 3)) and up(-f, OP(3, 7)), False])
f = x - 4 * sqrt(x) + 3; m = best(f, ge(0))[1]; C.num(4408, max(rt(f)), m, -m, None); C.choice(4408, 3, [[c for c in (-3, -1, 0, 4) if count(f, ge(0), c) == 0] == [c for c in (-3, -1, 0, 4) if w(c)] for w in (lambda c: c < 0, lambda c: c < -1, lambda c: c <= -1, lambda c: c > 3)])
C.num(4421, 9 - 4); C.choice(4422, 0, [False, False, False, d(sqrt(x - 2) + x).subs(x, 2) == sp.zoo]); C.num(4423, [v for v in range(1, 20) if flat(sqrt(v * x - x**2)) == [4]][0]); C.num(4424, 5 - best(2 * sqrt(x) - x, ge(0))[0])

u = 8 + 2 * x - x**2; C.ok('04 u1', ext(sqrt(u), dom(u)) == [(-2, 0, 'min', 'end'), (1, 3, 'max', 'in'), (4, 0, 'min', 'end')] and dom(x**2 - 6 * x + 5) == Union(le(1), ge(5)) and (x**2 - 6 * x + 5).subs(x, 3) == -4 and ext(sqrt(x + 3) - 2, ge(-3)) == [(-3, -2, 'min', 'end')] and best(sqrt(16 - x**2), Interval(-4, 4))[0] == 4)
f = x - 4 * sqrt(x); g = 2 * sqrt(x + 3) - x; C.ok('04 u2', [f.subs(x, v) for v in (0, 1, 4, 9, 16, 25)] == [0, -3, -4, -3, 0, 5] and d(f, 9) == R(1, 3) and ext(g, ge(-3)) == [(-3, 3, 'min', 'end'), (-2, 4, 'max', 'in')] and rt(g) == [6] and d(g, R(-11, 4)) == 1 and d(g, 1) == R(-1, 2) and ext(x + sqrt(x + 1), ge(-1)) == [(-1, -1, 'min', 'end')] and [count(f, ge(0), c) for c in (-5, -4, -1, 0, 1)] == [0, 1, 2, 2, 1])
C.ok('04 u3', [e[0] for e in ext(x * sqrt(x + 6), ge(-6))] == [-6, -4] and [(e[0], e[2]) for e in ext(x**2 * sqrt(x + 10), ge(-10))] == [(-10, 'min'), (-8, 'max'), (0, 'min')] and [5 * v * (v + 8) for v in (-9, -1, 1)] == [45, -35, 45] and [(e[0], e[2]) for e in ext(x * sqrt(6 - x), le(6))] == [(4, 'max'), (6, 'min')] and ext((x + 3) * sqrt(x), ge(0)) == [(0, 0, 'min', 'end')])
C.ok('04 u4', ext(6 * sqrt(x) - x, ge(0)) == [(0, 0, 'min', 'end'), (9, 9, 'max', 'in')] and ext((27 - x) * sqrt(x), ge(0)) == [(0, 0, 'min', 'end'), (9, 54, 'max', 'in')] and rt(1 - 2 / sqrt(x - 1)) == [5])
u = 16 - 6 * x - x**2; C.ok('04 g1', dom(u) == Interval(-8, 2) and best(sqrt(u), dom(u))[0] == 5 and [len(ext(sqrt(v), D)) for v, D in ((x - 6, ge(6)), (36 - x**2, Interval(-6, 6)), (x**2 - 36, Union(le(-6), ge(6))), (x**2 + 36, S.Reals))] == [1, 3, 2, 1] and sqrt(x**2 - 5 * x + 4).subs(x, 5) == 2 and best(3 + sqrt(2 * x - 10), ge(5))[1] == 3)
f = x - 2 * sqrt(x - 3); C.ok('04 g2', f.subs(x, R(13, 4)) == R(9, 4) and ext(f, ge(3)) == [(3, 3, 'max', 'end'), (4, 2, 'min', 'in')] and rt(f, 3) == [3, 7] and f.subs(x, 12) == 6 and d(f, R(13, 4)) == -1 and d(f, 7) == R(1, 2) and best(x - 14 * sqrt(x), ge(0))[1] == -49)
C.ok('04 g3', ext(x * sqrt(x + 3), ge(-3)) == [(-3, 0, 'max', 'end'), (-2, -2, 'min', 'in')] and best((48 - x) * sqrt(x), ge(0))[0] == 128 and [(e[0], e[2]) for e in ext(x**2 * sqrt(x + 15), ge(-15))] == [(-15, 'min'), (-12, 'max'), (0, 'min')])
f = 2 * sqrt(x) - x / 2; C.ok('04 g4', ext(f, ge(0)) == [(0, 0, 'min', 'end'), (4, 2, 'max', 'in')] and d(f, R(1, 100)) == R(19, 2) and d(f, R(1, 10000)) == R(199, 2) and flat(x - 2 * sqrt(x)) == [1] and flat(x + 2 * sqrt(x)) == [] and flat(x * sqrt(x + 9)) == [-6] and rt(3 / sqrt(x - 2) - 1) == [11])
C.ok('04 idea', ext(x - 4 * sqrt(x) + 4, Interval(0, 9)) == [(0, 4, 'max', 'end'), (4, 0, 'min', 'in'), (9, 1, 'max', 'end')] and ext(x - 6 * sqrt(x) + 9, Interval(0, 16)) == [(0, 9, 'max', 'end'), (9, 0, 'min', 'in'), (16, 1, 'max', 'end')] and dom(x**2 - 8 * x + 12) == Union(le(2), ge(6)))

# ============ the stories: a falling stone takes sqrt(h/5) seconds, a car is at t^2 after t seconds ============
fall = lambda h: sqrt(R(h) / 5)
C.ok('story stone', [fall(h) for h in (5, 20, 45, 80)] == [1, 2, 3, 4] and abs(float(fall(6)) - 1.095) < 1e-3 and abs(float(fall(81)) - 4.025) < 1e-3 and [10 * fall(h) for h in (5, 80)] == [10, 40])
C.ok('story elevator', rt(sqrt(x / 5) - (x - 10) / 5) == [20] and fall(5) == 1 and R(5 - 10, 5) == -1)
C.ok('story buildings', rt(sqrt(x + 7) - sqrt(x) - 1) == [9] and [fall(5 * v) for v in (9, 16)] == [3, 4] and 80 - 45 == 35)
C.ok('story car', rt(sqrt(x) - x / 2) == [0, 4] and rt(sqrt(x) - (x + 1) / 2) == [1] and flat(x - 4 * sqrt(x)) == [4] and best(6 * sqrt(x) - x, ge(0))[0] == 9)
C.ok('story tunnel', best(sqrt(6 * x - x**2), Interval(0, 6))[0] == 3 and dom(8 + 2 * x - x**2) == Interval(-2, 4))
C.ok('story rope', flat(x * sqrt(36 - 12 * x)) == [2] and (12 - 2 * 2 * 2) == 4 and sqrt(R(36) - 24) * 2 == 2 * sqrt(12))

# ============ triage and summary page ============
C.ok('triage', best(sqrt(x**2 - 4 * x + 13), S.Reals)[1] == 3 and rt(x + sqrt(x - 2), 8) == [6] and rt(x - 7 * sqrt(x) + 10) == [4, 25] and rt(d(sqrt(x + 5)), R(1, 4)) == [-1] and dom(6 * x - x**2) == Interval(0, 6) and flat(x - 2 * sqrt(x - 1)) == [2] and best(4 * sqrt(x) - x, ge(0))[0] == 4)

C.done()
